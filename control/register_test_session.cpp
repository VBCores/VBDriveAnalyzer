#include "control/register_test_session.h"

#include "control/safety_monitor.h"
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

/// Whether the stator, degrees Celsius, is cool enough to go on; a temperature not
/// read yet does not hold the run.
bool cooledDown(double celsius, double limitC)
{
    return !(celsius > RegisterTestSession::kCoolDownFraction * limitC);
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

RegisterTestSession::RegisterTestSession(DriveLink *link, BenchLink *bench, QObject *parent)
    : QObject(parent)
    , m_link(link)
    , m_bench(bench)
    , m_safety(new SafetyMonitor(link, bench, this))
{
    connect(m_safety, &SafetyMonitor::tripped, this, &RegisterTestSession::abort);
    connect(m_safety, &SafetyMonitor::overheated, this, &RegisterTestSession::pauseForCooling);
    connect(m_link, &DriveLink::registerRead, this, &RegisterTestSession::onRegisterRead);
    connect(m_link, &DriveLink::writeBatchFinished, this,
            &RegisterTestSession::onWriteBatchFinished);
    connect(m_link, &DriveLink::deviceLost, this, &RegisterTestSession::onDeviceLost);
    connect(m_link, &DriveLink::deviceReappeared, this, &RegisterTestSession::onDeviceReappeared);
    // Direct, and emitted while the bus is still open: the command thread has to be
    // gone before the bridge is torn down underneath it.
    connect(m_link, &DriveLink::aboutToClose, this, &RegisterTestSession::shutdown,
            Qt::DirectConnection);

    m_holdTimer.setSingleShot(true);
    connect(&m_holdTimer, &QTimer::timeout, this, &RegisterTestSession::onHoldExpired);
    m_restartTimer.setSingleShot(true);
    connect(&m_restartTimer, &QTimer::timeout, this, &RegisterTestSession::onRestartWaitExpired);
    m_settleTimer.setSingleShot(true);
    connect(&m_settleTimer, &QTimer::timeout, this, &RegisterTestSession::restoreRegisters);
}

RegisterTestSession::~RegisterTestSession() = default;

void RegisterTestSession::setSafetyLimits(const SafetySettings &limits)
{
    m_safety->setLimits(limits);
    m_safety->setPauseOnOverheat(pausesForCooling());
    m_useIsOn = limits.use_is_on;
}

void RegisterTestSession::setState(State state)
{
    if (m_state == state)
        return;
    m_state = state;
    emit stateChanged(state);
}

bool RegisterTestSession::expectsRestart() const
{
    if (m_state != State::Preparing)
        return false;
    return m_waitingForRestart || m_configBatch >= 0
            || (m_haveConfigWrite && m_sinceConfigWrite.elapsed() < kWriteGraceMs);
}

QStringList RegisterTestSession::targetNames() const
{
    QStringList names;
    for (const RegisterTarget &target : m_targets)
        names << target.first;
    return names;
}

double RegisterTestSession::originalValue(const char *name) const
{
    const auto it = m_originals.constFind(QString::fromLatin1(name));
    return it != m_originals.constEnd() ? it->toDouble() : kNaN;
}

// --- start --------------------------------------------------------------------------

void RegisterTestSession::startSession(quint8 nodeId, const QVector<RegisterTarget> &targets)
{
    if (isActive() || !m_link->isOpen())
        return;

    m_nodeId = nodeId;
    m_started = QDateTime::currentDateTime();
    m_interrupted = false;
    m_failure.clear();
    m_restoreError.clear();
    m_disableError.clear();
    m_motionStarted = false;
    m_temperature = kNaN;
    m_busVoltage = kNaN;
    m_busCurrent = kNaN;

    m_runUsesIsOn = m_useIsOn;
    m_targets = targets;
    m_originals.clear();
    m_restore.clear();
    m_configBatch = m_enableBatch = m_restoreBatch = m_disableBatch = m_coolBatch = -1;
    m_enableRequested = false;
    m_offForCooling = false;
    m_restoreRetryPending = false;
    m_restoreRetried = false;
    m_restoreConfirmed = false;
    m_restoreFirstError.clear();
    m_cancelRequested = false;
    m_cancelReason.clear();
    m_haveConfigWrite = false;
    m_waitingForRestart = false;
    m_heldError.clear();

    setState(State::Preparing);
    // Watched from the first step: a drive that is already overheating is not
    // worth reconfiguring.
    m_safety->arm(nodeId);
    // Nothing to read would mean waiting for answers that never come.
    if (m_targets.isEmpty()) {
        enable();
        return;
    }
    emit statusText(tr("Reading the actuator registers..."));
    readRegisters(Step::ReadOriginals);
}

void RegisterTestSession::readRegisters(Step step)
{
    m_step = step;
    m_readValues.clear();
    m_readError.clear();
    const QStringList names = targetNames();
    m_readsPending = names.size();
    m_link->readRegisters(m_nodeId, names);
}

void RegisterTestSession::onRegisterRead(quint8 nodeId, const QString &name,
                                         const RegisterValue &value, bool ok,
                                         const QString &error)
{
    if (nodeId != m_nodeId)
        return;

    // The 50 Hz status is held on the recording's 1 kHz grid (REQ-RATE-03). It is
    // followed from the start, so the first rows of the recording already have it.
    if (ok && isActive()) {
        if (name == QLatin1String(registers::kTempStator))
            m_temperature = units::kelvinToCelsius(value.toDouble());
        else if (name == QLatin1String(registers::kBusVoltage))
            m_busVoltage = value.toDouble();
        else if (name == QLatin1String(registers::kBusCurrent))
            m_busCurrent = value.toDouble();
        statusUpdated();
    }
    if (m_state == State::Cooling) {
        if (ok && name == QLatin1String(registers::kTempStator))
            checkCooling();
        return;
    }
    if (m_state == State::Running)
        return;

    if (m_state != State::Preparing
        || (m_step != Step::ReadOriginals && m_step != Step::VerifyRegisters)
        || !targetNames().contains(name) || m_readValues.contains(name)) {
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
        writeChangedRegisters();
        return;
    }

    // Back from a restart: the values must be the ones written, or the run would
    // measure a drive configured differently from what it records.
    QStringList differing;
    for (const auto &[target, wanted] : std::as_const(m_targets)) {
        if (!sameValue(m_readValues.value(target).toDouble(), wanted))
            differing << target;
    }
    if (!differing.isEmpty()) {
        finish(false, tr("The actuator came back from its restart without the written values "
                         "of %1.")
                              .arg(differing.join(QStringLiteral(", "))));
        return;
    }
    enable();
}

void RegisterTestSession::writeChangedRegisters()
{
    RegisterWrites writes;
    for (const auto &[name, target] : std::as_const(m_targets)) {
        const RegisterValue original = m_originals.value(name);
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
    m_configBatch = m_link->writeRegisters(m_nodeId, writes);
}

void RegisterTestSession::enable()
{
    // A run that leaves is_on alone starts at once, from a zero MIT command; the zero
    // command of the finishing sequence is all that stops the drive afterwards.
    if (!switchesDrive()) {
        m_link->sendMitCommand(m_nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
        startMotion();
        return;
    }
    // A MIT command does not switch a disabled drive on, so is_on comes first and its
    // acceptance is what starts the recording.
    m_enableRequested = true;
    emit statusText(tr("Enabling the actuator..."));
    m_enableBatch = m_link->writeRegisters(
            m_nodeId, {{QString::fromLatin1(registers::kIsOn), RegisterValue::fromBool(true)}});
}

void RegisterTestSession::setRunning()
{
    m_motionStarted = true;
    setState(State::Running);
}

void RegisterTestSession::prepareFailed(const QString &reason)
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

void RegisterTestSession::onHoldExpired()
{
    if (m_state == State::Preparing && !m_waitingForRestart)
        finish(false, m_heldError);
}

void RegisterTestSession::onDeviceLost(quint8 nodeId)
{
    if (nodeId != m_nodeId || m_state != State::Preparing || !expectsRestart())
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

void RegisterTestSession::onDeviceReappeared(quint8 nodeId)
{
    if (nodeId != m_nodeId || !m_waitingForRestart)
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

void RegisterTestSession::onRestartWaitExpired()
{
    if (!m_waitingForRestart)
        return;
    m_waitingForRestart = false;
    finish(false, tr("The actuator did not come back within %1 s after the register write.")
                          .arg(kRestartWaitMs / 1000));
}

// --- cooling ------------------------------------------------------------------------

void RegisterTestSession::pauseForCooling()
{
    // Only a running recording is paused: while the drive is being prepared the next
    // reading, 20 ms later, finds it running, and a pause already under way or the
    // finishing sequence have stopped the motion anyway.
    if (m_state != State::Running)
        return;
    if (!pauseMotion()) {
        // The recording had just reached its end.
        finish(true, QString());
        return;
    }

    m_link->sendMitCommand(m_nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
    if (switchesDrive()) {
        m_offForCooling = true;
        m_coolBatch = m_link->writeRegisters(
                m_nodeId, {{QString::fromLatin1(registers::kIsOn), RegisterValue::fromBool(false)}});
    }
    setState(State::Cooling);
    checkCooling();
}

void RegisterTestSession::checkCooling()
{
    const double limitC = m_safety->limits().max_stator_temp_c;
    if (!cooledDown(m_temperature, limitC)) {
        emit statusText(tr("Cooling down: stator %1 → %2 °C")
                                .arg(m_temperature, 0, 'f', 1)
                                .arg(kCoolDownFraction * limitC, 0, 'f', 1));
        return;
    }
    // Waiting for is_on = false to be answered, or is_on = true already on its way.
    if (m_coolBatch >= 0 || m_enableBatch >= 0)
        return;

    if (m_offForCooling) {
        emit statusText(tr("Enabling the actuator..."));
        m_enableBatch = m_link->writeRegisters(
                m_nodeId, {{QString::fromLatin1(registers::kIsOn), RegisterValue::fromBool(true)}});
        return;
    }
    m_link->sendMitCommand(m_nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
    startMotion();
}

// --- stop ---------------------------------------------------------------------------

void RegisterTestSession::stop()
{
    abort(QString());
}

void RegisterTestSession::abort(const QString &reason)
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

void RegisterTestSession::finish(bool completed, const QString &failure)
{
    m_step = Step::None;
    m_holdTimer.stop();
    m_restartTimer.stop();
    m_waitingForRestart = false;
    m_safety->disarm();
    m_interrupted = m_motionStarted && !completed;
    m_failure = failure;
    setState(State::Finishing);
    releaseMotion();
}

void RegisterTestSession::releaseMotion()
{
    // Joins the thread, so no command can follow the zero one sent below.
    collectSamples();
    if (m_motionStarted && m_link->isOpen()) {
        emit statusText(tr("Releasing the actuator..."));
        m_link->sendMitCommand(m_nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
        m_settleTimer.start(kSettleMs);
        return;
    }
    restoreRegisters();
}

void RegisterTestSession::restoreRegisters()
{
    if (m_state != State::Finishing)
        return;
    // Nothing switches off a drive the run never disabled but the zero command, so it
    // is sent once more after the settling time.
    if (!switchesDrive() && m_motionStarted && m_link->isOpen())
        m_link->sendMitCommand(m_nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
    releaseBrake();
    if (!m_restore.isEmpty() && m_link->isOpen()) {
        emit statusText(tr("Restoring the registers..."));
        m_restoreBatch = m_link->writeRegisters(m_nodeId, m_restore);
        return;
    }
    disable();
}

void RegisterTestSession::disable()
{
    // A drive switched off for a cooling pause is not switched off again.
    if (m_enableRequested && !m_offForCooling && m_link->isOpen()) {
        m_disableBatch = m_link->writeRegisters(
                m_nodeId, {{QString::fromLatin1(registers::kIsOn), RegisterValue::fromBool(false)}});
        return;
    }
    afterDisable();
}

void RegisterTestSession::afterDisable()
{
    if (m_restoreRetryPending) {
        m_restoreRetryPending = false;
        if (m_link->isOpen()) {
            // A drive in fault may refuse writes while it is enabled.
            m_restoreRetried = true;
            emit statusText(tr("Restoring the registers again..."));
            m_restoreBatch = m_link->writeRegisters(m_nodeId, m_restore);
            return;
        }
        m_restoreError = restoreFailure(m_restoreFirstError);
    }
    done();
}

QString RegisterTestSession::restoreFailure(const QString &error) const
{
    QStringList values;
    for (const auto &[name, value] : m_restore)
        values << QStringLiteral("%1 = %2").arg(name, value.toDisplayString());
    return tr("%1\n\nValues before the test: %2.")
            .arg(error, values.join(QStringLiteral(", ")));
}

void RegisterTestSession::done()
{
    setState(State::Idle);
    if (m_motionStarted)
        emitFinished();
    else
        emit startFailed(m_failure);
}

void RegisterTestSession::releaseBrake()
{
    // Every way out of a test zeroes the brake (REQ-TEST-11), whether or not the test
    // loaded it, and every way out passes through here.
    m_bench->releaseBrake();
}

void RegisterTestSession::shutdown()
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
            m_link->sendMitCommand(m_nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
        releaseBrake();
        for (const auto &[name, value] : std::as_const(m_restore))
            m_link->writeRegisterNow(m_nodeId, name, value);
        if (m_enableRequested && !m_offForCooling) {
            m_link->writeRegisterNow(m_nodeId, QString::fromLatin1(registers::kIsOn),
                                     RegisterValue::fromBool(false));
        }
    }
    if (m_state != State::Finishing) {
        m_interrupted = m_motionStarted;
        if (m_failure.isEmpty() && !m_cancelRequested)
            m_failure = tr("The connection to the actuator was closed.");
    }
    if (!m_restore.isEmpty() && !m_restoreConfirmed) {
        m_restoreError = restoreFailure(tr("The original registers were sent but not confirmed."));
    }
    m_configBatch = m_enableBatch = m_restoreBatch = m_disableBatch = m_coolBatch = -1;
    m_step = Step::None;
    done();
}

// --- drive answers ------------------------------------------------------------------

void RegisterTestSession::onWriteBatchFinished(quint8 nodeId, int batchId, bool ok,
                                               const QString &error)
{
    if (nodeId != m_nodeId || batchId < 0)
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
            const QString reason =
                    tr("The actuator could not be enabled (is_on): %1\n\nIf the actuator "
                       "is not calibrated, calibrate it in VBDriveWizard first.")
                            .arg(error);
            // After a cooling pause there is no register write a restart could explain.
            if (m_state == State::Cooling)
                finish(false, reason);
            else
                prepareFailed(reason);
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
                m_restoreError = restoreFailure(error);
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
            m_disableError = tr("Could not disable the actuator (is_on): %1").arg(error);
        afterDisable();
    }
}
