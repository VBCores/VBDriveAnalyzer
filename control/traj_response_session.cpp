#include "control/traj_response_session.h"

#include "control/safety_monitor.h"
#include "control/traj_response_worker.h"
#include "core/drive_registers.h"
#include "core/units.h"
#include "transport/bench_link.h"
#include "transport/drive_link.h"

#include <cmath>

namespace {

/// After a register write, a drive that stops sending heartbeats within this window
/// is taken to be restarting. It covers the heartbeat timeout plus a margin, the same
/// window MainWindow gives the Live Test register panel.
constexpr int kWriteGraceMs = DriveLink::kHeartbeatTimeoutMs + 3000;
/// Pause between the zero command and the rest of the finishing sequence, as in the
/// prototype (REQ-TEST-11).
constexpr int kSettleMs = 500;

/// The registers a run reads, writes and restores.
QStringList runRegisters()
{
    return {QString::fromLatin1(registers::kTorqueConstant),
            QString::fromLatin1(registers::kCurrentKp), QString::fromLatin1(registers::kCurrentKi),
            QString::fromLatin1(registers::kCurrentKd)};
}

/// Registers are real32 on the wire, so a value typed with more digits than a float
/// holds comes back slightly different and must not count as a change.
bool sameValue(double a, double b)
{
    if (std::isnan(a) || std::isnan(b))
        return std::isnan(a) && std::isnan(b);
    return std::abs(a - b) <= 1e-6 * std::max(1.0, std::abs(a));
}

} // namespace

TrajRespSession::TrajRespSession(DriveLink *link, BenchLink *bench, QObject *parent)
    : QObject(parent)
    , m_link(link)
    , m_bench(bench)
    , m_safety(new SafetyMonitor(link, bench, this))
{
    connect(m_safety, &SafetyMonitor::tripped, this, &TrajRespSession::abort);
    connect(m_link, &DriveLink::registerRead, this, &TrajRespSession::onRegisterRead);
    connect(m_link, &DriveLink::writeBatchFinished, this, &TrajRespSession::onWriteBatchFinished);
    connect(m_link, &DriveLink::deviceLost, this, &TrajRespSession::onDeviceLost);
    connect(m_link, &DriveLink::deviceReappeared, this, &TrajRespSession::onDeviceReappeared);
    // Direct, and emitted while the bus is still open: the command thread has to be
    // gone before the bridge is torn down underneath it.
    connect(m_link, &DriveLink::aboutToClose, this, &TrajRespSession::shutdown,
            Qt::DirectConnection);

    m_holdTimer.setSingleShot(true);
    connect(&m_holdTimer, &QTimer::timeout, this, &TrajRespSession::onHoldExpired);
    m_restartTimer.setSingleShot(true);
    connect(&m_restartTimer, &QTimer::timeout, this, &TrajRespSession::onRestartWaitExpired);
    m_settleTimer.setSingleShot(true);
    connect(&m_settleTimer, &QTimer::timeout, this, &TrajRespSession::restoreRegisters);
}

TrajRespSession::~TrajRespSession()
{
    // Only the thread is stopped here: the link may already be gone during shutdown.
    // MainWindow stops a running session properly before the window closes.
    if (m_worker)
        m_worker->stop();
}

void TrajRespSession::setSafetyLimits(const SafetySettings &limits)
{
    m_safety->setLimits(limits);
}

void TrajRespSession::setState(State state)
{
    if (m_state == state)
        return;
    m_state = state;
    emit stateChanged(state);
}

bool TrajRespSession::expectsRestart() const
{
    if (m_state != State::Preparing)
        return false;
    return m_waitingForRestart || m_configBatch >= 0
            || (m_haveConfigWrite && m_sinceConfigWrite.elapsed() < kWriteGraceMs);
}

QHash<QString, double> TrajRespSession::targetValues() const
{
    return {{QString::fromLatin1(registers::kTorqueConstant), m_run.registers.kt},
            {QString::fromLatin1(registers::kCurrentKp), m_run.registers.iKp},
            {QString::fromLatin1(registers::kCurrentKi), m_run.registers.iKi},
            {QString::fromLatin1(registers::kCurrentKd), m_run.registers.iKd}};
}

// --- start --------------------------------------------------------------------------

void TrajRespSession::start(quint8 nodeId, const TrajRespSpec &spec,
                            const TrajRespRegisters &registers)
{
    if (isActive() || !m_link->isOpen())
        return;

    m_run = TrajRespRun{};
    m_run.spec = spec;
    m_run.registers = registers;
    m_run.nodeId = nodeId;
    m_run.started = QDateTime::currentDateTime();
    m_originals.clear();
    m_restore.clear();
    m_configBatch = m_enableBatch = m_restoreBatch = m_disableBatch = -1;
    m_enableRequested = false;
    m_motionStarted = false;
    m_restoreRetryPending = false;
    m_restoreRetried = false;
    m_restoreConfirmed = false;
    m_restoreFirstError.clear();
    m_cancelRequested = false;
    m_cancelReason.clear();
    m_haveConfigWrite = false;
    m_waitingForRestart = false;
    m_heldError.clear();
    m_temperature = TrajRespSample::kNaN;
    m_busVoltage = TrajRespSample::kNaN;

    setState(State::Preparing);
    // Watched from the first step: a drive that is already overheating is not
    // worth reconfiguring.
    m_safety->arm(nodeId);
    emit statusText(tr("Reading the actuator registers..."));
    readRegisters(Step::ReadOriginals);
}

void TrajRespSession::readRegisters(Step step)
{
    m_step = step;
    m_readValues.clear();
    m_readError.clear();
    const QStringList names = runRegisters();
    m_readsPending = names.size();
    m_link->readRegisters(m_run.nodeId, names);
}

void TrajRespSession::onRegisterRead(quint8 nodeId, const QString &name,
                                     const RegisterValue &value, bool ok, const QString &error)
{
    if (nodeId != m_run.nodeId)
        return;

    // The 50 Hz status is held on the recording's 1 kHz grid (REQ-RATE-03). It is
    // followed from the start, so the first rows of the recording already have it.
    if (ok && isActive()) {
        if (name == QLatin1String(registers::kTempStator))
            m_temperature = units::kelvinToCelsius(value.toDouble());
        else if (name == QLatin1String(registers::kBusVoltage))
            m_busVoltage = value.toDouble();
        if (m_worker)
            m_worker->setStatus(m_temperature, m_busVoltage);
    }
    if (m_state == State::Running)
        return;

    if (m_state != State::Preparing
        || (m_step != Step::ReadOriginals && m_step != Step::VerifyRegisters)
        || !runRegisters().contains(name) || m_readValues.contains(name)) {
        return;
    }
    // Someone else reading the same register gets the same answer, so each name is
    // counted once, by its first answer.
    m_readValues.insert(name, ok ? value : RegisterValue{});
    if (!ok && m_readError.isEmpty())
        m_readError = tr("Could not read '%1': %2").arg(name, error);
    if (--m_readsPending > 0)
        return;

    const Step step = m_step;
    m_step = Step::None;
    if (m_cancelRequested) {
        finish(false, m_cancelReason);
        return;
    }
    if (!m_readError.isEmpty()) {
        prepareFailed(m_readError);
        return;
    }

    if (step == Step::ReadOriginals) {
        m_originals = m_readValues;
        m_run.ktRegister =
                m_originals.value(QString::fromLatin1(registers::kTorqueConstant)).toDouble();
        writeChangedRegisters();
        return;
    }

    // Back from a restart: the values must be the ones written, or the run would
    // measure a drive configured differently from what it records.
    const QHash<QString, double> targets = targetValues();
    QStringList differing;
    for (auto it = targets.constBegin(); it != targets.constEnd(); ++it) {
        if (!sameValue(m_readValues.value(it.key()).toDouble(), it.value()))
            differing << it.key();
    }
    if (!differing.isEmpty()) {
        finish(false, tr("The actuator came back from its restart without the written values "
                         "of %1.")
                              .arg(differing.join(QStringLiteral(", "))));
        return;
    }
    enable();
}

void TrajRespSession::writeChangedRegisters()
{
    RegisterWrites writes;
    const QHash<QString, double> targets = targetValues();
    for (const QString &name : runRegisters()) {
        const RegisterValue original = m_originals.value(name);
        const double target = targets.value(name);
        if (sameValue(original.toDouble(), target))
            continue;
        writes.append({name, RegisterValue::fromReal32(target)});
        m_restore.append({name, original});
    }
    if (writes.isEmpty()) {
        enable();
        return;
    }
    QStringList names;
    for (const RegisterWrite &write : std::as_const(writes))
        names << write.first;
    emit statusText(tr("Writing %1...").arg(names.join(QStringLiteral(", "))));
    m_configBatch = m_link->writeRegisters(m_run.nodeId, writes);
}

void TrajRespSession::enable()
{
    // A MIT command does not switch a disabled drive on, so is_on comes first and its
    // acceptance is what starts the recording.
    m_enableRequested = true;
    emit statusText(tr("Enabling the actuator..."));
    m_enableBatch = m_link->writeRegisters(
            m_run.nodeId, {{QString::fromLatin1(registers::kIsOn), RegisterValue::fromBool(true)}});
}

void TrajRespSession::startMotion()
{
    m_worker = std::make_unique<TrajRespWorker>(m_run.nodeId, m_link, m_bench, m_run.spec);
    m_sensorAtStart = m_bench->sensorAvailable();
    m_worker->setStatus(m_temperature, m_busVoltage);
    // Queued signals from a worker already stopped may still arrive; the state checks
    // below drop them.
    connect(m_worker.get(), &TrajRespWorker::setpointsProduced, this,
            [this](const TrajectoryBatch &outputs) {
                if (m_state == State::Running)
                    emit setpointsProduced(outputs);
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &TrajRespWorker::progress, this,
            [this](int done) {
                if (m_state == State::Running)
                    emit progressChanged(done, m_run.spec.nPeriods);
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &TrajRespWorker::completed, this,
            [this] {
                if (m_state == State::Running)
                    finish(true, QString());
            },
            Qt::QueuedConnection);

    m_motionStarted = true;
    setState(State::Running);
    emit progressChanged(0, m_run.spec.nPeriods);
    m_worker->start();
}

void TrajRespSession::prepareFailed(const QString &reason)
{
    if (m_cancelRequested) {
        finish(false, m_cancelReason);
        return;
    }
    if (m_waitingForRestart)
        return;  // the restart explains it; the reappearance decides
    if (m_haveConfigWrite && m_sinceConfigWrite.elapsed() < kWriteGraceMs) {
        // The drive may be restarting to apply the write; its heartbeat will tell.
        m_heldError = reason;
        emit statusText(tr("Waiting for the actuator..."));
        m_holdTimer.start(qMax(0, kWriteGraceMs - static_cast<int>(m_sinceConfigWrite.elapsed())));
        return;
    }
    finish(false, reason);
}

void TrajRespSession::onHoldExpired()
{
    if (m_state == State::Preparing && !m_waitingForRestart)
        finish(false, m_heldError);
}

void TrajRespSession::onDeviceLost(quint8 nodeId)
{
    if (nodeId != m_run.nodeId || m_state != State::Preparing || !expectsRestart())
        return;
    // Whatever was in flight is lost with the drive; the answers are not waited for.
    m_configBatch = -1;
    m_enableBatch = -1;
    m_step = Step::None;
    m_holdTimer.stop();
    m_waitingForRestart = true;
    m_restartTimer.start(kRestartWaitMs);
    emit statusText(tr("The actuator went quiet after the register write; waiting for it to "
                       "restart..."));
}

void TrajRespSession::onDeviceReappeared(quint8 nodeId)
{
    if (nodeId != m_run.nodeId || !m_waitingForRestart)
        return;
    m_waitingForRestart = false;
    m_restartTimer.stop();
    if (m_cancelRequested) {
        finish(false, m_cancelReason);
        return;
    }
    emit statusText(tr("The actuator is back; checking the registers..."));
    readRegisters(Step::VerifyRegisters);
}

void TrajRespSession::onRestartWaitExpired()
{
    if (!m_waitingForRestart)
        return;
    m_waitingForRestart = false;
    finish(false, tr("The actuator did not come back within %1 s after the register write.")
                          .arg(kRestartWaitMs / 1000));
}

// --- stop ---------------------------------------------------------------------------

void TrajRespSession::stop()
{
    abort(QString());
}

void TrajRespSession::abort(const QString &reason)
{
    switch (m_state) {
    case State::Idle:
    case State::Finishing:
        return;
    case State::Preparing:
        m_cancelRequested = true;
        m_cancelReason = reason;
        // Nothing is in flight while the session only waits; the in-flight step's
        // answer finishes the cancel otherwise.
        if (m_waitingForRestart || m_holdTimer.isActive())
            finish(false, reason);
        return;
    case State::Running:
        finish(false, reason);
        return;
    }
}

void TrajRespSession::finish(bool completed, const QString &failure)
{
    m_step = Step::None;
    m_holdTimer.stop();
    m_restartTimer.stop();
    m_waitingForRestart = false;
    m_safety->disarm();
    m_run.interrupted = m_motionStarted && !completed;
    m_run.failure = failure;
    setState(State::Finishing);
    releaseMotion();
}

void TrajRespSession::collectSamples()
{
    if (!m_worker)
        return;
    // Joins the thread, so no command can follow a zero one sent after this.
    m_worker->stop();
    m_run.samples = m_worker->takeSamples();
    const bool benchComplete = m_worker->benchComplete();
    m_worker.reset();

    // The run goes on without the DYN-200: its torque is a reading beside the test,
    // not something the test steers by. A sensor that was missing from the start was
    // agreed to before Run Test, so only one lost on the way is reported.
    if (!benchComplete && m_sensorAtStart && !m_run.samples.empty()) {
        m_run.benchWarning = tr("The torque sensor stopped sending during the test, so "
                                "torque_dyno has gaps.");
    }
}

void TrajRespSession::releaseMotion()
{
    collectSamples();
    if (m_motionStarted && m_link->isOpen()) {
        emit statusText(tr("Releasing the actuator..."));
        m_link->sendMitCommand(m_run.nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
        m_settleTimer.start(kSettleMs);
        return;
    }
    restoreRegisters();
}

void TrajRespSession::restoreRegisters()
{
    if (m_state != State::Finishing)
        return;
    releaseBrake();
    if (!m_restore.isEmpty() && m_link->isOpen()) {
        emit statusText(tr("Restoring the registers..."));
        m_restoreBatch = m_link->writeRegisters(m_run.nodeId, m_restore);
        return;
    }
    disable();
}

void TrajRespSession::disable()
{
    if (m_enableRequested && m_link->isOpen()) {
        m_disableBatch = m_link->writeRegisters(
                m_run.nodeId,
                {{QString::fromLatin1(registers::kIsOn), RegisterValue::fromBool(false)}});
        return;
    }
    afterDisable();
}

void TrajRespSession::afterDisable()
{
    if (m_restoreRetryPending) {
        m_restoreRetryPending = false;
        if (m_link->isOpen()) {
            // A drive in fault may refuse writes while it is enabled.
            m_restoreRetried = true;
            emit statusText(tr("Restoring the registers again..."));
            m_restoreBatch = m_link->writeRegisters(m_run.nodeId, m_restore);
            return;
        }
        m_run.restoreError = restoreFailure(m_restoreFirstError);
    }
    done();
}

QString TrajRespSession::restoreFailure(const QString &error) const
{
    QStringList values;
    for (const auto &[name, value] : m_restore)
        values << QStringLiteral("%1 = %2").arg(name, value.toDisplayString());
    return tr("%1\n\nValues before the test: %2.")
            .arg(error, values.join(QStringLiteral(", ")));
}

void TrajRespSession::done()
{
    setState(State::Idle);
    if (m_motionStarted)
        emit finished(m_run);
    else
        emit startFailed(m_run.failure);
}

void TrajRespSession::releaseBrake()
{
    // Trajectory Response never loads the brake, but every way out of a test zeroes
    // it all the same (REQ-TEST-11), and every way out passes through here.
    m_bench->releaseBrake();
}

void TrajRespSession::shutdown()
{
    if (!isActive())
        return;
    m_holdTimer.stop();
    m_restartTimer.stop();
    m_settleTimer.stop();
    m_waitingForRestart = false;
    m_safety->disarm();
    collectSamples();
    if (m_link->isOpen()) {
        // Sent at once rather than queued: the queue is dropped when the link closes.
        // The bridge is open until after this signal, so the requests reach the bus;
        // their answers never will.
        if (m_motionStarted)
            m_link->sendMitCommand(m_run.nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
        releaseBrake();
        for (const auto &[name, value] : std::as_const(m_restore))
            m_link->writeRegisterNow(m_run.nodeId, name, value);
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
    if (!m_restore.isEmpty() && !m_restoreConfirmed) {
        m_run.restoreError =
                restoreFailure(tr("The original registers were sent but not confirmed."));
    }
    m_configBatch = m_enableBatch = m_restoreBatch = m_disableBatch = -1;
    m_step = Step::None;
    done();
}

// --- drive answers ------------------------------------------------------------------

void TrajRespSession::onWriteBatchFinished(quint8 nodeId, int batchId, bool ok,
                                           const QString &error)
{
    if (nodeId != m_run.nodeId || batchId < 0)
        return;

    if (batchId == m_configBatch) {
        m_configBatch = -1;
        m_haveConfigWrite = true;
        m_sinceConfigWrite.start();
        if (m_cancelRequested) {
            finish(false, m_cancelReason);
            return;
        }
        if (!ok) {
            // Some of the batch may have been applied; the restore writes back every
            // register the run meant to change.
            finish(false, tr("Could not write the registers: %1").arg(error));
            return;
        }
        enable();
        return;
    }

    if (batchId == m_enableBatch) {
        m_enableBatch = -1;
        if (m_cancelRequested) {
            finish(false, m_cancelReason);
            return;
        }
        if (!ok) {
            prepareFailed(tr("The actuator could not be enabled (is_on): %1\n\nIf the actuator "
                             "is not calibrated, calibrate it in VBDriveWizard first.")
                                  .arg(error));
            return;
        }
        startMotion();
        return;
    }

    if (batchId == m_restoreBatch) {
        m_restoreBatch = -1;
        m_restoreConfirmed = ok;
        if (m_restoreRetried) {
            if (!ok)
                m_run.restoreError = restoreFailure(error);
            done();
            return;
        }
        if (!ok) {
            m_restoreRetryPending = true;
            m_restoreFirstError = error;
        }
        disable();
        return;
    }

    if (batchId == m_disableBatch) {
        m_disableBatch = -1;
        if (!ok)
            m_run.disableError = tr("Could not disable the actuator (is_on): %1").arg(error);
        afterDisable();
    }
}
