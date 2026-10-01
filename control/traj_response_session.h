#ifndef CONTROL_TRAJ_RESPONSE_SESSION_H
#define CONTROL_TRAJ_RESPONSE_SESSION_H

#include "app_types.h"
#include "control/traj_response.h"
#include "control/trajectory.h"
#include "core/register_value.h"

#include <QDateTime>
#include <QElapsedTimer>
#include <QHash>
#include <QMetaType>
#include <QObject>
#include <QPair>
#include <QString>
#include <QTimer>
#include <QVector>

#include <memory>

class BenchLink;
class DriveLink;
class SafetyMonitor;
class TrajRespWorker;

/// Everything a finished - or interrupted - run hands over for analysis and saving.
struct TrajRespRun
{
    TrajRespSpec spec;
    TrajRespRegisters registers; ///< what the run was asked to apply
    TrajRespSamples samples;
    quint8 nodeId = 0;
    QDateTime started;
    /// kt as it was in the drive before the run replaced it.
    double ktRegister = TrajRespSample::kNaN;
    /// Stopped before the end of the recording, by the user or by a fault.
    bool interrupted = false;
    /// Why the run was stopped when the user did not ask for it; empty otherwise.
    QString failure;
    /// Set when the original registers could not be written back; it lists the
    /// values they had before the run, so they can be put back by hand.
    QString restoreError;
    /// Set when is_on = false was not confirmed.
    QString disableError;
    /// Set when torque_dyno has gaps: the torque sensor stopped sending during the run.
    QString benchWarning;
};

/// One Trajectory Response run, from Run Test to the drive being switched off again.
///
/// Built on the order LiveTestSession established: nothing moves before is_on = true
/// has been confirmed, and every way out - the end of the recording, Stop Test, a
/// safety limit, the link closing - goes through one finishing sequence (REQ-TEST-11):
/// the command thread is joined, a zero command is sent, the drive gets half a second,
/// the brake is released, the registers the run changed are written back and is_on =
/// false is written.
///
/// Before enabling the drive the run reads kt, kp, ki and kd, keeps them for the
/// restore and writes the values from the panel that differ. Should the drive drop
/// its heartbeat right after that write, it is waited for rather than given up on,
/// the same way the Live Test register panel handles it.
class TrajRespSession : public QObject
{
    Q_OBJECT

public:
    enum class State {
        Idle,
        Preparing, ///< reading and writing registers, enabling the drive
        Running,   ///< the 1 kHz recording
        Finishing, ///< zero command, register restore, is_on = false
    };

    /// How long a drive that went quiet after the register write is waited for.
    static constexpr int kRestartWaitMs = 15000;

    TrajRespSession(DriveLink *link, BenchLink *bench, QObject *parent = nullptr);
    ~TrajRespSession() override;

    State state() const { return m_state; }
    bool isActive() const { return m_state != State::Idle; }
    quint8 nodeId() const { return m_run.nodeId; }

    void setSafetyLimits(const SafetySettings &limits);

    /// The drive went quiet right after the run wrote its registers and is expected
    /// back after a restart; the link must not be closed for it.
    bool expectsRestart() const;

    void start(quint8 nodeId, const TrajRespSpec &spec, const TrajRespRegisters &registers);
    /// The user's Stop Test.
    void stop();
    /// A stop the user did not ask for; `reason` ends up in TrajRespRun::failure.
    void abort(const QString &reason);
    /// Immediate stop for when the link is about to close: the thread is joined, and
    /// the zero command, the register restore and is_on = false are sent without
    /// waiting for answers. The session is Idle on return.
    void shutdown();

signals:
    void stateChanged(TrajRespSession::State state);
    /// A line for the status label while the drive is being prepared or released.
    void statusText(const QString &text);
    void progressChanged(int completedPeriods, int totalPeriods);
    void setpointsProduced(const TrajectoryBatch &outputs);
    /// The run never got to move the drive; `reason` is empty when the user
    /// cancelled it.
    void startFailed(const QString &reason);
    /// The recording ended, completely or not. The drive has been released.
    void finished(const TrajRespRun &run);

private:
    /// Which register read is in flight during Preparing.
    enum class Step {
        None,
        ReadOriginals,   ///< the values to restore at the end
        VerifyRegisters, ///< after a restart, that the written values survived it
    };

    void setState(State state);
    void onRegisterRead(quint8 nodeId, const QString &name, const RegisterValue &value, bool ok,
                        const QString &error);
    void onWriteBatchFinished(quint8 nodeId, int batchId, bool ok, const QString &error);
    void onDeviceLost(quint8 nodeId);
    void onDeviceReappeared(quint8 nodeId);

    /// The values the panel asks for, by register name.
    QHash<QString, double> targetValues() const;
    void readRegisters(Step step);
    void writeChangedRegisters();
    void enable();
    void startMotion();
    /// A preparation step failed. Within the grace period after the register write
    /// the drive may be restarting, so the failure is held until that is known.
    void prepareFailed(const QString &reason);
    void onHoldExpired();
    void onRestartWaitExpired();

    /// Begins the finishing sequence. `completed` is true only when the recording
    /// reached its end; `failure` is empty for a normal end or the user's Stop.
    void finish(bool completed, const QString &failure);
    void releaseMotion();
    /// Joins the command thread and takes its recording over into m_run.
    void collectSamples();
    void restoreRegisters();
    void disable();
    /// After is_on = false: a restore the drive refused while enabled is tried once
    /// more, then the run is over.
    void afterDisable();
    /// `error`, followed by the values the changed registers had before the run.
    QString restoreFailure(const QString &error) const;
    void done();
    /// Takes the current off the brake regulator.
    void releaseBrake();

    DriveLink *m_link;
    BenchLink *m_bench;
    SafetyMonitor *m_safety;
    std::unique_ptr<TrajRespWorker> m_worker;
    /// The torque sensor was sending when the recording started.
    bool m_sensorAtStart = false;
    State m_state = State::Idle;
    Step m_step = Step::None;

    TrajRespRun m_run;
    /// Registers read at the start, kept for the restore.
    QHash<QString, RegisterValue> m_originals;
    /// Registers read in the current step, until all of them have answered.
    QHash<QString, RegisterValue> m_readValues;
    int m_readsPending = 0;
    QString m_readError;
    /// Names the run actually changed; only these are written back.
    QVector<QPair<QString, RegisterValue>> m_restore;

    int m_configBatch = -1;
    int m_enableBatch = -1;
    int m_restoreBatch = -1;
    int m_disableBatch = -1;
    bool m_enableRequested = false;
    bool m_motionStarted = false;
    /// The first restore failed and is tried again once the drive is disabled.
    bool m_restoreRetryPending = false;
    bool m_restoreRetried = false;
    bool m_restoreConfirmed = false;
    QString m_restoreFirstError;

    /// Stop was asked for while a preparation step was in flight.
    bool m_cancelRequested = false;
    QString m_cancelReason;

    /// Runs from the register write for as long as a restart would take to show.
    QElapsedTimer m_sinceConfigWrite;
    bool m_haveConfigWrite = false;
    QTimer m_holdTimer;
    QString m_heldError;
    bool m_waitingForRestart = false;
    QTimer m_restartTimer;
    QTimer m_settleTimer; ///< the half second between the zero command and the restore

    /// Latest status readings of the drive, degrees Celsius and volts.
    double m_temperature = TrajRespSample::kNaN;
    double m_busVoltage = TrajRespSample::kNaN;
};

Q_DECLARE_METATYPE(TrajRespSession::State)
Q_DECLARE_METATYPE(TrajRespRun)

#endif // CONTROL_TRAJ_RESPONSE_SESSION_H
