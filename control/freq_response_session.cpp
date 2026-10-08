#include "control/freq_response_session.h"

#include "control/freq_response_worker.h"
#include "control/safety_monitor.h"
#include "core/drive_registers.h"
#include "core/units.h"
#include "transport/drive_link.h"

#include <cmath>

namespace {
/// Pause between the zero command and is_on = false (or the second zero command), as
/// in the prototype (REQ-TEST-11).
constexpr int kSettleMs = 500;

/// Whether a temperature, degrees Celsius, is cool enough to go on; one not read yet
/// does not hold the run.
bool cooledDown(double celsius, double limitC)
{
    return !(celsius > FreqRespSession::kCoolDownFraction * limitC);
}
} // namespace

FreqRespSession::FreqRespSession(DriveLink *link, QObject *parent)
    : QObject(parent)
    , m_link(link)
    , m_safety(new SafetyMonitor(link, nullptr, this))
{
    connect(m_safety, &SafetyMonitor::tripped, this, &FreqRespSession::abort);
    connect(m_safety, &SafetyMonitor::overheated, this, &FreqRespSession::pauseForCooling);
    connect(m_link, &DriveLink::registerRead, this, &FreqRespSession::onRegisterRead);
    connect(m_link, &DriveLink::writeBatchFinished, this, &FreqRespSession::onWriteBatchFinished);
    // Direct, and emitted while the bus is still open: the command thread has to be
    // gone before the bridge is torn down underneath it.
    connect(m_link, &DriveLink::aboutToClose, this, &FreqRespSession::shutdown,
            Qt::DirectConnection);

    m_settleTimer.setSingleShot(true);
    connect(&m_settleTimer, &QTimer::timeout, this, &FreqRespSession::disable);
}

FreqRespSession::~FreqRespSession()
{
    // Only the thread is stopped here: the link may already be gone during shutdown.
    // MainWindow stops a running session properly before the window closes.
    if (m_worker)
        m_worker->stop();
}

void FreqRespSession::setSafetyLimits(const SafetySettings &limits)
{
    m_safety->setLimits(limits);
    m_safety->setPauseOnOverheat(true);
    m_useIsOn = limits.use_is_on;
}

void FreqRespSession::setState(State state)
{
    if (m_state == state)
        return;
    m_state = state;
    emit stateChanged(state);
}

// --- start --------------------------------------------------------------------------

void FreqRespSession::start(quint8 nodeId, const FreqRespPlan &plan)
{
    if (isActive() || !m_link->isOpen() || plan.totalSteps() == 0)
        return;

    m_run = FreqRespRun{};
    m_run.plan = plan;
    m_run.nodeId = nodeId;
    m_run.started = QDateTime::currentDateTime();
    m_enableBatch = m_disableBatch = m_coolBatch = -1;
    m_enableRequested = false;
    m_motionStarted = false;
    m_offForCooling = false;
    m_resumeAt = {};
    m_cancelRequested = false;
    m_cancelReason.clear();
    m_temperature = TestSample::kNaN;
    m_mcuTemperature = TestSample::kNaN;
    m_busVoltage = TestSample::kNaN;

    setState(State::Preparing);
    m_safety->arm(nodeId);
    // Without is_on the drive must be on already; the sweep starts at once, from a
    // zero MIT command.
    if (!m_useIsOn) {
        m_link->sendMitCommand(nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
        startMotion();
        return;
    }
    // A MIT command does not switch a disabled drive on, so is_on comes first and its
    // acceptance is what starts the sweep.
    m_enableRequested = true;
    emit statusText(tr("Enabling the actuator..."));
    m_enableBatch = m_link->writeRegisters(
            nodeId, {{QString::fromLatin1(registers::kIsOn), RegisterValue::fromBool(true)}});
}

void FreqRespSession::onRegisterRead(quint8 nodeId, const QString &name,
                                     const RegisterValue &value, bool ok, const QString &error)
{
    Q_UNUSED(error)
    if (nodeId != m_run.nodeId || !ok || !isActive())
        return;
    // The 50 Hz status is held on the recording's 1 kHz grid (REQ-RATE-03). It is
    // followed from the start, so the first rows of the recording already have it.
    if (name == QLatin1String(registers::kTempStator)) {
        m_temperature = units::kelvinToCelsius(value.toDouble());
    } else if (name == QLatin1String(registers::kTempMcu)) {
        m_mcuTemperature = units::kelvinToCelsius(value.toDouble());
        if (m_state == State::Cooling)
            checkCooling();
        return;
    } else if (name == QLatin1String(registers::kBusVoltage)) {
        m_busVoltage = value.toDouble();
    } else {
        return;
    }
    if (m_worker)
        m_worker->setStatus(m_temperature, m_busVoltage);
    if (m_state == State::Cooling)
        checkCooling();
}

void FreqRespSession::startMotion()
{
    m_worker = std::make_unique<FreqRespWorker>(m_run.nodeId, m_link, m_run.plan, m_resumeAt);
    m_worker->setStatus(m_temperature, m_busVoltage);
    // Queued signals from a worker already stopped may still arrive; the state checks
    // below drop them.
    connect(m_worker.get(), &FreqRespWorker::setpointsProduced, this,
            [this](const TrajectoryBatch &outputs) {
                if (m_state == State::Running)
                    emit setpointsProduced(outputs);
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &FreqRespWorker::stepStarted, this,
            [this](int sweep, int index, double frequency) {
                if (m_state != State::Running || sweep < 0
                    || sweep >= static_cast<int>(m_run.plan.sweeps.size())) {
                    return;
                }
                const auto total = static_cast<int>(
                        m_run.plan.sweeps[static_cast<size_t>(sweep)].frequencies.size());
                emit stepChanged(sweep, index, total, frequency);
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &FreqRespWorker::stepFinished, this,
            [this](int sweep, int index, const FreqRespPoint &point) {
                if (m_state == State::Running)
                    emit stepFinished(sweep, index, point);
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &FreqRespWorker::completed, this,
            [this] {
                if (m_state == State::Running)
                    finish(true, QString());
            },
            Qt::QueuedConnection);

    m_motionStarted = true;
    setState(State::Running);
    m_worker->start();
}

// --- cooling ------------------------------------------------------------------------

void FreqRespSession::pauseForCooling()
{
    // Only a running sweep is paused: while the drive is being enabled the next
    // reading, 20 ms later, finds it running, and a pause already under way or the
    // finishing sequence have stopped the sine anyway.
    if (m_state != State::Running)
        return;
    // The step the pause cut short is recorded again from its start.
    takeWorkerSteps(true);
    if (m_resumeAt.sweep >= static_cast<int>(m_run.plan.sweeps.size())) {
        // The last step had just finished.
        finish(true, QString());
        return;
    }

    m_link->sendMitCommand(m_run.nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
    if (m_useIsOn) {
        m_offForCooling = true;
        m_coolBatch = m_link->writeRegisters(
                m_run.nodeId,
                {{QString::fromLatin1(registers::kIsOn), RegisterValue::fromBool(false)}});
    }
    setState(State::Cooling);
    checkCooling();
}

void FreqRespSession::checkCooling()
{
    const SafetySettings &limits = m_safety->limits();
    if (!cooledDown(m_temperature, limits.max_stator_temp_c)
        || !cooledDown(m_mcuTemperature, limits.max_mcu_temp_c)) {
        const auto reading = [](double celsius, double limitC) {
            return tr("%1 → %2 °C")
                    .arg(std::isfinite(celsius) ? QString::number(celsius, 'f', 1)
                                                : QStringLiteral("—"))
                    .arg(kCoolDownFraction * limitC, 0, 'f', 1);
        };
        emit statusText(tr("Cooling down: stator %1, microcontroller %2")
                                .arg(reading(m_temperature, limits.max_stator_temp_c),
                                     reading(m_mcuTemperature, limits.max_mcu_temp_c)));
        return;
    }
    // Waiting for is_on = false to be answered, or is_on = true already on its way.
    if (m_coolBatch >= 0 || m_enableBatch >= 0)
        return;

    if (m_offForCooling) {
        emit statusText(tr("Enabling the actuator..."));
        m_enableBatch = m_link->writeRegisters(
                m_run.nodeId,
                {{QString::fromLatin1(registers::kIsOn), RegisterValue::fromBool(true)}});
        return;
    }
    m_link->sendMitCommand(m_run.nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
    startMotion();
}

// --- stop ---------------------------------------------------------------------------

void FreqRespSession::stop()
{
    abort(QString());
}

void FreqRespSession::abort(const QString &reason)
{
    switch (m_state) {
    case State::Idle:
    case State::Finishing:
        return;
    case State::Preparing:
        // The answer to is_on = true finishes the cancel.
        m_cancelRequested = true;
        m_cancelReason = reason;
        return;
    case State::Running:
        finish(false, reason);
        return;
    case State::Cooling:
        if (m_enableBatch >= 0) {
            // The answer to is_on = true finishes the stop.
            m_cancelRequested = true;
            m_cancelReason = reason;
            return;
        }
        finish(false, reason);
        return;
    }
}

void FreqRespSession::finish(bool completed, const QString &failure)
{
    m_safety->disarm();
    m_run.interrupted = m_motionStarted && !completed;
    m_run.failure = failure;
    setState(State::Finishing);
    releaseMotion();
}

void FreqRespSession::releaseMotion()
{
    takeWorkerSteps();
    if (m_motionStarted && m_link->isOpen()) {
        emit statusText(tr("Releasing the actuator..."));
        m_link->sendMitCommand(m_run.nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
        m_settleTimer.start(kSettleMs);
        return;
    }
    disable();
}

void FreqRespSession::disable()
{
    if (m_state != State::Finishing)
        return;
    releaseBrake();
    // A drive switched off for a cooling pause is not switched off again.
    if (m_enableRequested && !m_offForCooling && m_link->isOpen()) {
        m_disableBatch = m_link->writeRegisters(
                m_run.nodeId,
                {{QString::fromLatin1(registers::kIsOn), RegisterValue::fromBool(false)}});
        return;
    }
    // Nothing switches off a drive the run never disabled but the zero command, so it
    // is sent once more after the settling time.
    if (m_motionStarted && m_link->isOpen())
        m_link->sendMitCommand(m_run.nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
    done();
}

void FreqRespSession::done()
{
    setState(State::Idle);
    if (m_motionStarted)
        emit finished(m_run);
    else
        emit startFailed(m_run.failure);
}

void FreqRespSession::releaseBrake()
{
    // The testbench board is not connected yet, so no brake current is ever applied
    // and there is nothing to take off. Every way out of a run passes through here,
    // which is where zeroing the brake belongs.
}

void FreqRespSession::shutdown()
{
    if (!isActive())
        return;
    m_settleTimer.stop();
    m_safety->disarm();
    takeWorkerSteps();
    if (m_link->isOpen()) {
        // Sent at once rather than queued: the queue is dropped when the link closes.
        if (m_motionStarted)
            m_link->sendMitCommand(m_run.nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
        releaseBrake();
        if (m_enableRequested && !m_offForCooling) {
            m_link->writeRegisterNow(m_run.nodeId, QString::fromLatin1(registers::kIsOn),
                                     RegisterValue::fromBool(false));
        }
    }
    if (m_state != State::Finishing) {
        m_run.interrupted = m_motionStarted;
        if (m_run.failure.isEmpty() && !m_cancelRequested)
            m_run.failure = tr("The connection to the actuator was closed.");
    }
    m_enableBatch = m_disableBatch = m_coolBatch = -1;
    done();
}

void FreqRespSession::takeWorkerSteps(bool dropPartial)
{
    if (!m_worker)
        return;
    // Joins the thread, so no command can follow the zero one sent next.
    m_worker->stop();
    std::vector<FreqRespStep> steps = m_worker->takeSteps();
    m_resumeAt = m_worker->next();
    m_worker.reset();
    if (dropPartial && !steps.empty() && steps.back().partial)
        steps.pop_back();
    // The steps of the runs before a cooling pause are already there.
    m_run.steps.insert(m_run.steps.end(), std::make_move_iterator(steps.begin()),
                       std::make_move_iterator(steps.end()));
}

// --- drive answers ------------------------------------------------------------------

void FreqRespSession::onWriteBatchFinished(quint8 nodeId, int batchId, bool ok,
                                           const QString &error)
{
    if (nodeId != m_run.nodeId || batchId < 0)
        return;

    if (batchId == m_coolBatch) {
        // A failure is let go: the drive already holds a zero command, and the firmware
        // may restart on is_on = false.
        m_coolBatch = -1;
        if (m_state == State::Cooling)
            checkCooling();
        return;
    }

    if (batchId == m_enableBatch) {
        m_enableBatch = -1;
        if (ok)
            m_offForCooling = false;
        if (m_cancelRequested) {
            finish(false, m_cancelReason);
            return;
        }
        if (!ok) {
            finish(false, tr("The actuator could not be enabled (is_on): %1\n\nIf the actuator "
                             "is not calibrated, calibrate it in VBDriveWizard first.")
                                  .arg(error));
            return;
        }
        startMotion();
        return;
    }

    if (batchId == m_disableBatch) {
        m_disableBatch = -1;
        if (!ok)
            m_run.disableError = tr("Could not disable the actuator (is_on): %1").arg(error);
        done();
    }
}
