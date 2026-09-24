#include "control/live_test_session.h"

#include "control/trajectory_worker.h"
#include "core/drive_registers.h"
#include "core/units.h"
#include "transport/drive_link.h"

#include <cmath>

LiveTestSession::LiveTestSession(DriveLink *link, QObject *parent)
    : QObject(parent)
    , m_link(link)
{
    connect(m_link, &DriveLink::registerRead, this, &LiveTestSession::onRegisterRead);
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

void LiveTestSession::setState(State state)
{
    if (m_state == state)
        return;
    m_state = state;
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
    setState(State::Starting);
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
}

void LiveTestSession::updateParams(const TrajectoryParams &params)
{
    m_params = params;
    if (m_worker)
        m_worker->updateParams(params);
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
        writeIsOn(false);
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
    // The testbench board is not connected yet (stage 10), so no brake voltage is
    // ever applied and there is nothing to take off. Every way out of a run already
    // passes through here, which is where zeroing the brake belongs.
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
    m_link->writeRegisterNow(m_nodeId, QString::fromLatin1(registers::kIsOn),
                             RegisterValue::fromBool(false));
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

void LiveTestSession::onRegisterRead(quint8 nodeId, const QString &name,
                                     const RegisterValue &value, bool ok, const QString &error)
{
    Q_UNUSED(error)
    if (!ok || nodeId != m_nodeId || (m_state != State::Running && m_state != State::Starting))
        return;

    if (name == QLatin1String(registers::kIsFault)) {
        if (value.toBool())
            abort(tr("The actuator reports a fault (is_fault = 1)."));
        return;
    }

    const auto checkTemperature = [&](const QString &what, double limitC) {
        const double kelvin = value.toDouble();
        if (!std::isfinite(kelvin))
            return;
        const double celsius = units::kelvinToCelsius(kelvin);
        if (celsius > limitC) {
            abort(tr("%1 temperature %2 °C exceeded the limit of %3 °C set in Preferences.")
                          .arg(what)
                          .arg(celsius, 0, 'f', 1)
                          .arg(limitC, 0, 'f', 1));
        }
    };
    if (name == QLatin1String(registers::kTempStator))
        checkTemperature(tr("Stator"), m_limits.max_stator_temp_c);
    else if (name == QLatin1String(registers::kTempMcu))
        checkTemperature(tr("Microcontroller"), m_limits.max_mcu_temp_c);
}
