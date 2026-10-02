#include "control/freq_response_session.h"

#include "control/freq_response_worker.h"
#include "control/safety_monitor.h"
#include "core/drive_registers.h"
#include "core/units.h"
#include "transport/drive_link.h"

namespace {
/// Pause between the zero command and is_on = false (or the second zero command), as
/// in the prototype (REQ-TEST-11).
constexpr int kSettleMs = 500;
} // namespace

FreqRespSession::FreqRespSession(DriveLink *link, QObject *parent)
    : QObject(parent)
    , m_link(link)
    , m_safety(new SafetyMonitor(link, nullptr, this))
{
    connect(m_safety, &SafetyMonitor::tripped, this, &FreqRespSession::abort);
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
    m_enableBatch = m_disableBatch = -1;
    m_enableRequested = false;
    m_motionStarted = false;
    m_cancelRequested = false;
    m_cancelReason.clear();
    m_temperature = TestSample::kNaN;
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
    if (name == QLatin1String(registers::kTempStator))
        m_temperature = units::kelvinToCelsius(value.toDouble());
    else if (name == QLatin1String(registers::kBusVoltage))
        m_busVoltage = value.toDouble();
    else
        return;
    if (m_worker)
        m_worker->setStatus(m_temperature, m_busVoltage);
}

void FreqRespSession::startMotion()
{
    m_worker = std::make_unique<FreqRespWorker>(m_run.nodeId, m_link, m_run.plan);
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
    if (m_worker) {
        // Joins the thread, so no command can follow the zero one below.
        m_worker->stop();
        m_run.steps = m_worker->takeSteps();
        m_worker.reset();
    }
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
    if (m_enableRequested && m_link->isOpen()) {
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
    if (m_worker) {
        m_worker->stop();
        m_run.steps = m_worker->takeSteps();
        m_worker.reset();
    }
    if (m_link->isOpen()) {
        // Sent at once rather than queued: the queue is dropped when the link closes.
        if (m_motionStarted)
            m_link->sendMitCommand(m_run.nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
        releaseBrake();
        if (m_enableRequested) {
            m_link->writeRegisterNow(m_run.nodeId, QString::fromLatin1(registers::kIsOn),
                                     RegisterValue::fromBool(false));
        }
    }
    if (m_state != State::Finishing) {
        m_run.interrupted = m_motionStarted;
        if (m_run.failure.isEmpty() && !m_cancelRequested)
            m_run.failure = tr("The connection to the actuator was closed.");
    }
    m_enableBatch = m_disableBatch = -1;
    done();
}

// --- drive answers ------------------------------------------------------------------

void FreqRespSession::onWriteBatchFinished(quint8 nodeId, int batchId, bool ok,
                                           const QString &error)
{
    if (nodeId != m_run.nodeId || batchId < 0)
        return;

    if (batchId == m_enableBatch) {
        m_enableBatch = -1;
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
