#ifndef CONTROL_LIVE_TEST_SESSION_H
#define CONTROL_LIVE_TEST_SESSION_H

#include "app_types.h"
#include "control/trajectory.h"
#include "core/register_value.h"

#include <QObject>

#include <memory>

class BenchLink;
class DriveLink;
class SafetyMonitor;
class TrajectoryWorker;

/// One run of the Live Test panel, from Run to Stop.
///
/// Owns the order in which the drive is switched on and off, which is the part that
/// must never go wrong: is_on = true is written and confirmed before the first MIT
/// command, and every way out - the Stop button, a safety limit, a fault, the link
/// closing, the window closing - goes through the same stopMotion(): the command
/// thread is stopped, a command with zero torque and zero gains is sent, the brake is
/// released and is_on = false is written. With SafetySettings::use_is_on off, is_on is
/// never written: the run starts at once from a zero command and ends with one.
///
/// The brake current of the panel is applied only while the drive is Running and is
/// taken off on every way out. Losing the testbench board while the brake holds a
/// current aborts the run: the brake can then be neither changed nor released.
///
/// A SafetyMonitor watches the polled status registers while the drive may be moving
/// and aborts the run on an over-temperature, a drive fault or a testbench board that
/// reports an error. No watchdog on the
/// set-point is kept: Live Test is a service mode and the specification asks for none.
class LiveTestSession : public QObject
{
    Q_OBJECT

public:
    enum class State {
        Idle,     ///< nothing sent to the drive
        Starting, ///< is_on = true written, waiting for the drive to accept it
        Running,  ///< MIT commands at 1 kHz
        Stopping, ///< motion stopped, waiting for is_on = false to be accepted
    };

    LiveTestSession(DriveLink *link, BenchLink *bench, QObject *parent = nullptr);
    ~LiveTestSession() override;

    State state() const { return m_state; }
    /// Anything other than Idle: the drive may be powered.
    bool isActive() const { return m_state != State::Idle; }
    bool isRunning() const { return m_state == State::Running; }
    quint8 nodeId() const { return m_nodeId; }

    void setSafetyLimits(const SafetySettings &limits);

    /// Enables the drive and, once it has accepted, starts sending `params`.
    void start(quint8 nodeId, const TrajectoryParams &params);
    /// Applies new targets, shape or gains to the running drive at once.
    void updateParams(const TrajectoryParams &params);
    /// The brake regulator current, 0...10 A. Reaches the brake at once while Running,
    /// otherwise as soon as the drive is.
    void setBrakeCurrent(double amps);
    /// The user's Stop.
    void stop();
    /// A stop the user did not ask for; `reason` is reported through aborted().
    void abort(const QString &reason);
    /// Immediate stop for when the link is about to close: the command thread is
    /// stopped, the zero command and is_on = false are sent without waiting for an
    /// answer, and the session is Idle on return.
    void shutdown();

signals:
    void stateChanged(LiveTestSession::State state);
    void setpointsProduced(const TrajectoryBatch &outputs);
    /// The drive refused to be enabled; nothing was sent.
    void startFailed(const QString &reason);
    /// The session was stopped by a safety check.
    void aborted(const QString &reason);
    /// Something worth a line in the status bar.
    void statusMessage(const QString &message);

private:
    void onWriteBatchFinished(quint8 nodeId, int batchId, bool ok, const QString &error);

    void setState(State state);
    void startMotion();
    /// Stops the command thread and takes the set-point off the drive. Writing
    /// is_on = false is left to the caller, because it is asynchronous.
    void stopMotion();
    void writeIsOn(bool on);
    /// Takes the current off the brake regulator.
    void releaseBrake();
    void onBenchAvailabilityChanged(bool brake);

    DriveLink *m_link;
    BenchLink *m_bench;
    SafetyMonitor *m_safety;
    std::unique_ptr<TrajectoryWorker> m_worker;
    TrajectoryParams m_params;
    double m_brakeCurrent = 0.0;
    State m_state = State::Idle;
    quint8 m_nodeId = 0;

    int m_enableBatch = -1;
    int m_disableBatch = -1;
    /// SafetySettings::use_is_on, and whether this run wrote is_on = true.
    bool m_useIsOn = false;
    bool m_enableRequested = false;
    /// Stop was pressed while the drive was still being enabled.
    bool m_stopRequested = false;
};

Q_DECLARE_METATYPE(LiveTestSession::State)

#endif // CONTROL_LIVE_TEST_SESSION_H
