#include "control/live_test_session.h"

#include "control/safety_monitor.h"
#include "control/trajectory_worker.h"
#include "core/drive_registers.h"
#include "transport/bench_link.h"
#include "transport/drive_link.h"

LiveTestSession::LiveTestSession(DriveLink *link, BenchLink *bench, QObject *parent)
    : QObject(parent)
    , m_link(link)
    , m_bench(bench)
    , m_safety(new SafetyMonitor(link, bench, this))
{
    connect(m_bench, &BenchLink::availabilityChanged, this,
            [this](bool brake, bool) { onBenchAvailabilityChanged(brake); });
    connect(m_safety, &SafetyMonitor::tripped, this, &LiveTestSession::abort);
    connect(m_link, &DriveLink::writeBatchFinished, this,
            &LiveTestSession::onWriteBatchFinished);
    // Direct, and emitted while the bus is still open: the command thread has to be
    // gone before the bridge is torn down underneath it.
    connect(m_link, &DriveLink::aboutToClose, this, &LiveTestSession::shutdown,
            Qt::DirectConnection);
}

LiveTestSession::~LiveTestSession()
{
    // Only the thread is stopped here: the link may already be gone during shutdown.
    // MainWindow stops a running session properly before the window closes.
    if (m_worker)
        m_worker->stop();
}

void LiveTestSession::setSafetyLimits(const SafetySettings &limits)
{
    m_safety->setLimits(limits);
    m_useIsOn = limits.use_is_on;
}

void LiveTestSession::setState(State state)
{
    if (m_state == state)
        return;
    m_state = state;
    // Watched from the moment is_on is asked for until the motion has been stopped.
    if (state == State::Starting)
        m_safety->arm(m_nodeId);
    else if (state != State::Running)
        m_safety->disarm();
    emit stateChanged(state);
}

// --- start --------------------------------------------------------------------------

void LiveTestSession::start(quint8 nodeId, const TrajectoryParams &params)
{
    if (isActive() || !m_link->isOpen())
        return;
    m_nodeId = nodeId;
    m_params = params;
    m_stopRequested = false;
    m_disableBatch = -1;
    m_enableRequested = m_useIsOn;
    setState(State::Starting);
    // Without is_on the drive must be on already; the run starts at once, from a zero
    // command.
    if (!m_enableRequested) {
        m_link->sendMitCommand(nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
        startMotion();
        return;
    }
    // A MIT command does not switch a disabled drive on, so is_on comes first and its
    // acceptance is what starts the motion; see onWriteBatchFinished().
    m_enableBatch = m_link->writeRegisters(
            nodeId, {{QString::fromLatin1(registers::kIsOn), RegisterValue::fromBool(true)}});
}

void LiveTestSession::startMotion()
{
    m_worker = std::make_unique<TrajectoryWorker>(m_nodeId, m_link);
    connect(m_worker.get(), &TrajectoryWorker::setpointsProduced, this,
            &LiveTestSession::setpointsProduced, Qt::QueuedConnection);
    m_worker->start(m_params);
    setState(State::Running);
    if (m_brakeCurrent > 0.0)
        m_bench->setBrakeCurrent(m_brakeCurrent);
}

void LiveTestSession::updateParams(const TrajectoryParams &params)
{
    m_params = params;
    if (m_worker)
        m_worker->updateParams(params);
}

void LiveTestSession::setBrakeCurrent(double amps)
{
    m_brakeCurrent = qBound(0.0, amps, BenchLink::kMaxBrakeCurrent);
    if (m_state == State::Running)
        m_bench->setBrakeCurrent(m_brakeCurrent);
}

void LiveTestSession::onBenchAvailabilityChanged(bool brake)
{
    if (brake || m_state != State::Running || m_bench->brakeCurrent() <= 0.0)
        return;
    abort(tr("The connection to the testbench board was lost while current was applied to "
             "the brake, so the brake state is unknown."));
}

// --- stop ---------------------------------------------------------------------------

void LiveTestSession::stop()
{
    switch (m_state) {
    case State::Idle:
    case State::Stopping:
        return;
    case State::Starting:
        // The enable is already on the wire; its answer finishes the stop.
        m_stopRequested = true;
        return;
    case State::Running:
        stopMotion();
        if (m_enableRequested)
            writeIsOn(false);
        else
            setState(State::Idle);
        return;
    }
}

void LiveTestSession::abort(const QString &reason)
{
    if (!isActive())
        return;
    const bool wasStarting = m_state == State::Starting;
    stop();
    if (wasStarting) {
        // Nothing moves yet, but is_on may be accepted any moment; switching it
        // off again right away is the safe order.
        writeIsOn(false);
    }
    emit aborted(reason);
}

void LiveTestSession::stopMotion()
{
    if (m_worker) {
        // Joins the thread, so no command can follow the zero one below.
        m_worker->stop();
        m_worker.reset();
    }
    if (m_link->isOpen()) {
        // Zero torque and zero gains take the set-point off entirely; position and
        // velocity mean nothing without gains.
        m_link->sendMitCommand(m_nodeId, 0.0f, 0.0f, 0.0f, 0.0f, 0.0f);
    }
    releaseBrake();
}

void LiveTestSession::releaseBrake()
{
    // Every way out of a run passes through here. 0 V is sent even when nothing was
    // applied: it costs a frame and leaves no doubt.
    m_bench->releaseBrake();
}

void LiveTestSession::writeIsOn(bool on)
{
    if (!m_link->isOpen()) {
        setState(State::Idle);
        return;
    }
    setState(State::Stopping);
    m_disableBatch = m_link->writeRegisters(
            m_nodeId, {{QString::fromLatin1(registers::kIsOn), RegisterValue::fromBool(on)}});
}

void LiveTestSession::shutdown()
{
    if (!isActive())
        return;
    stopMotion();
    // Sent at once rather than queued: the queue is dropped when the link closes, and
    // reads may still be in flight ahead of it. The bridge is open until after this
    // signal, so the request reaches the bus; its answer never will.
    if (m_enableRequested) {
        m_link->writeRegisterNow(m_nodeId, QString::fromLatin1(registers::kIsOn),
                                 RegisterValue::fromBool(false));
    }
    m_enableBatch = -1;
    m_disableBatch = -1;
    setState(State::Idle);
}

// --- drive answers ------------------------------------------------------------------

void LiveTestSession::onWriteBatchFinished(quint8 nodeId, int batchId, bool ok,
                                           const QString &error)
{
    if (nodeId != m_nodeId)
        return;

    if (batchId == m_enableBatch) {
        m_enableBatch = -1;
        if (m_state != State::Starting)
            return;  // aborted meanwhile; is_on = false is already queued behind it
        if (!ok) {
            setState(State::Idle);
            emit startFailed(
                    tr("The actuator could not be enabled (is_on): %1\n\nIf the actuator is "
                       "not calibrated, calibrate it in VBDriveWizard first.")
                            .arg(error));
            return;
        }
        if (m_stopRequested) {
            writeIsOn(false);
            return;
        }
        startMotion();
        return;
    }

    if (batchId == m_disableBatch) {
        m_disableBatch = -1;
        setState(State::Idle);
        if (!ok)
            emit statusMessage(tr("Could not disable the actuator (is_on): %1").arg(error));
    }
}
