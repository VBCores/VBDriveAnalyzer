#ifndef CONTROL_REGISTER_TEST_SESSION_H
#define CONTROL_REGISTER_TEST_SESSION_H

#include "app_types.h"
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

#include <limits>

class BenchLink;
class DriveLink;
class SafetyMonitor;

/// One automated test that replaces some drive registers for its duration, from Run
/// Test to the drive being switched off again. Trajectory Response, Get k_t and the
/// stages of Performance are built on it; a stage that changes no register goes
/// straight to enabling the drive.
///
/// Built on the order LiveTestSession established: nothing moves before is_on = true
/// has been confirmed, and every way out - the end of the recording, Stop Test, a
/// safety limit, the link closing - goes through one finishing sequence (REQ-TEST-11):
/// the command thread is joined, a zero command is sent, the drive gets half a second,
/// the brake is released, the registers the run changed are written back and is_on =
/// false is written. With SafetySettings::use_is_on off, an all-zero MIT command takes
/// the place of each is_on write.
///
/// Before enabling the drive the run reads the registers it was given, keeps them for
/// the restore and writes the values that differ. Should the drive drop its heartbeat
/// right after that write, it is waited for rather than given up on, the same way the
/// Live Test register panel handles it.
///
/// A subclass owns the command thread: it starts it in startMotion(), joins it in
/// collectSamples() and hands its run over in emitFinished().
///
/// A subclass that pausesForCooling() is not stopped by a stator over its limit but
/// paused: the thread is joined (pauseMotion()), the drive gets a zero command (and
/// is_on = false), and once the stator is back to SafetyMonitor::kCoolDownFraction of
/// its limit startMotion() goes on with the step that was cut short. The microcontroller limit
/// still ends the run.
class RegisterTestSession : public QObject
{
    Q_OBJECT

public:
    enum class State {
        Idle,
        Preparing, ///< reading and writing registers, enabling the drive
        Running,   ///< the 1 kHz recording
        Cooling,   ///< paused until the stator has cooled down, then is_on = true
        Finishing, ///< zero command, register restore, is_on = false
    };


    /// A register and the value the run needs in it.
    using RegisterTarget = QPair<QString, double>;

    /// How long a drive that went quiet after the register write is waited for.
    static constexpr int kRestartWaitMs = 15000;

    RegisterTestSession(DriveLink *link, BenchLink *bench, QObject *parent = nullptr);
    ~RegisterTestSession() override;

    State state() const { return m_state; }
    bool isActive() const { return m_state != State::Idle; }
    /// Running, or paused for cooling in the middle of the run.
    bool isRunPhase() const { return m_state == State::Running || m_state == State::Cooling; }
    quint8 nodeId() const { return m_nodeId; }

    void setSafetyLimits(const SafetySettings &limits);

    /// The drive went quiet right after the run wrote its registers and is expected
    /// back after a restart; the link must not be closed for it.
    bool expectsRestart() const;

    /// The user's Stop Test.
    void stop();
    /// A stop the user did not ask for; `reason` ends up as the run's failure.
    void abort(const QString &reason);
    /// Immediate stop for when the link is about to close: the thread is joined, and
    /// the zero command, the register restore and is_on = false are sent without
    /// waiting for answers. The session is Idle on return.
    void shutdown();

signals:
    void stateChanged(RegisterTestSession::State state);
    /// A line for the status label while the drive is being prepared or released.
    void statusText(const QString &text);
    /// The run never got to move the drive; `reason` is empty when the user
    /// cancelled it.
    void startFailed(const QString &reason);

protected:
    static constexpr double kNaN = std::numeric_limits<double>::quiet_NaN();

    /// Resets the session and begins with reading `targets`.
    void startSession(quint8 nodeId, const QVector<RegisterTarget> &targets);

    /// Creates and starts the command thread. It calls setRunning() right before the
    /// thread starts.
    virtual void startMotion() = 0;
    /// Joins the command thread and takes its recording over. Called once the motion
    /// is over, and also when nothing was started.
    virtual void collectSamples() = 0;
    /// Emits the subclass's finished() with the run that has just ended.
    virtual void emitFinished() = 0;
    /// The polled status readings below have changed.
    virtual void statusUpdated() {}
    /// Whether the run writes is_on = true before it starts and is_on = false at the
    /// end; SafetySettings::use_is_on as it was when the run started. A run that does
    /// not relies on the drive being on already, starts with a zero MIT command and is
    /// stopped by the zero command alone.
    virtual bool switchesDrive() const { return m_runUsesIsOn; }
    /// Whether a stator over its limit pauses the run rather than ending it.
    virtual bool pausesForCooling() const { return false; }
    /// Joins the command thread for a cooling pause and keeps what it recorded before
    /// the step it cut short, so that the next startMotion() runs that step again.
    /// False when the recording had already reached its end. Only called when
    /// pausesForCooling().
    virtual bool pauseMotion() { return false; }

    void setRunning();
    /// Begins the finishing sequence. `completed` is true only when the recording
    /// reached its end; `failure` is empty for a normal end or the user's Stop.
    void finish(bool completed, const QString &failure);
    /// What a register held before the run, or NaN when it was not read.
    double originalValue(const char *name) const;
    /// The stator temperature a cooling pause waits for, degrees Celsius
    /// (SafetyMonitor::coolDownTemperature()).
    double coolDownTemperature() const;
    /// Stops the motion and lets the drive cool down. Called at a stator
    /// over-temperature, and by a subclass that wants the stator cool before it goes on.
    void pauseForCooling();

    DriveLink *m_link;
    BenchLink *m_bench;

    // What the run ended with, for emitFinished().
    quint8 m_nodeId = 0;
    QDateTime m_started;
    /// Stopped before the end of the recording, by the user or by a fault.
    bool m_interrupted = false;
    /// Why the run was stopped when the user did not ask for it; empty otherwise.
    QString m_failure;
    /// Set when the original registers could not be written back; it lists the
    /// values they had before the run, so they can be put back by hand.
    QString m_restoreError;
    /// Set when is_on = false was not confirmed.
    QString m_disableError;
    bool m_motionStarted = false;

    /// Latest status readings of the drive: degrees Celsius, volts and amperes.
    double m_temperature = kNaN;
    double m_busVoltage = kNaN;
    double m_busCurrent = kNaN;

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
    /// While cooling: the status line, and the resume once the stator is cool.
    void checkCooling();

    QStringList targetNames() const;
    void readRegisters(Step step);
    void writeChangedRegisters();
    void enable();
    /// A preparation step failed. Within the grace period after the register write
    /// the drive may be restarting, so the failure is held until that is known.
    void prepareFailed(const QString &reason);
    void onHoldExpired();
    void onRestartWaitExpired();

    void releaseMotion();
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

    SafetyMonitor *m_safety;
    State m_state = State::Idle;
    Step m_step = Step::None;

    QVector<RegisterTarget> m_targets;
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
    int m_coolBatch = -1; ///< is_on = false at the start of a cooling pause
    bool m_enableRequested = false;
    /// is_on = false was written for the cooling pause and is_on = true not yet.
    bool m_offForCooling = false;
    /// SafetySettings::use_is_on, and its value for the run in progress.
    bool m_useIsOn = false;
    bool m_runUsesIsOn = false;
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
};

Q_DECLARE_METATYPE(RegisterTestSession::State)

#endif // CONTROL_REGISTER_TEST_SESSION_H
