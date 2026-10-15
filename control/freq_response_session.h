#ifndef CONTROL_FREQ_RESPONSE_SESSION_H
#define CONTROL_FREQ_RESPONSE_SESSION_H

#include "app_types.h"
#include "control/freq_response.h"
#include "control/freq_response_worker.h"
#include "control/trajectory.h"
#include "core/register_value.h"

#include <QDateTime>
#include <QMetaType>
#include <QObject>
#include <QString>
#include <QTimer>

#include <memory>
#include <vector>

class DriveLink;
class SafetyMonitor;

/// Everything a finished - or interrupted - plan hands over for analysis and saving.
struct FreqRespRun
{
    FreqRespPlan plan;
    /// The steps recorded, in the order they ran, each with its sweep; a step cut
    /// short comes last and is marked partial.
    std::vector<FreqRespStep> steps;
    quint8 nodeId = 0;
    QDateTime started;
    /// Stopped before the last step was done, by the user or by a fault.
    bool interrupted = false;
    /// Why the sweep was stopped when the user did not ask for it; empty otherwise.
    QString failure;
    /// Set when is_on = false was not confirmed.
    QString disableError;
};

/// One run of a FreqRespPlan - the sweep of Frequency Response, or the sweeps of
/// Bandwidth - from Run Test to the drive being switched off again.
///
/// The order is the one TrajRespSession follows, without its register step: this test
/// runs with the current-loop settings the drive has. Nothing moves before is_on = true
/// has been confirmed, and every way out - the last frequency done, Stop Test, a safety
/// limit, the link closing - goes through one finishing sequence (REQ-TEST-11): the
/// command thread is joined, a zero command is sent, the drive gets half a second, the
/// brake is released and is_on = false is written. With SafetySettings::use_is_on off,
/// an all-zero MIT command takes the place of each is_on write.
///
/// A stator temperature over its limit does not end the run but pauses it: the sine
/// stops, the drive gets a zero command (and is_on = false), and once the stator is
/// back to SafetyMonitor::kCoolDownFraction of its limit the run goes on with the step
/// it was in, recorded again from its start. A step does not begin either while the
/// stator is above that threshold: the run pauses the same way and goes on with that
/// step. The microcontroller limit still ends the run.
class FreqRespSession : public QObject
{
    Q_OBJECT

public:
    enum class State {
        Idle,
        Preparing, ///< enabling the drive
        Running,   ///< the sweep
        Cooling,   ///< paused until the drive has cooled down, then is_on = true
        Finishing, ///< zero command, is_on = false
    };


    explicit FreqRespSession(DriveLink *link, QObject *parent = nullptr);
    ~FreqRespSession() override;

    State state() const { return m_state; }
    bool isActive() const { return m_state != State::Idle; }
    /// Running, or paused for cooling in the middle of the run.
    bool isRunPhase() const { return m_state == State::Running || m_state == State::Cooling; }
    quint8 nodeId() const { return m_run.nodeId; }

    void setSafetyLimits(const SafetySettings &limits);

    void start(quint8 nodeId, const FreqRespPlan &plan);
    /// The user's Stop Test.
    void stop();
    /// A stop the user did not ask for; `reason` ends up in FreqRespRun::failure.
    void abort(const QString &reason);
    /// Immediate stop for when the link is about to close: the thread is joined, and
    /// the zero command and is_on = false are sent without waiting for answers. The
    /// session is Idle on return.
    void shutdown();

signals:
    void stateChanged(FreqRespSession::State state);
    /// A line for the status label while the drive is being prepared or released.
    void statusText(const QString &text);
    /// Step `index` (from 0) of the `total` of sweep `sweep` at `frequency` has begun.
    void stepChanged(int sweep, int index, int total, double frequency);
    /// Step `index` of sweep `sweep` has been measured.
    void stepFinished(int sweep, int index, const FreqRespPoint &point);
    void setpointsProduced(const TrajectoryBatch &outputs);
    /// The sweep never got to move the drive; `reason` is empty when the user
    /// cancelled it.
    void startFailed(const QString &reason);
    /// The sweep ended, completely or not. The drive has been released.
    void finished(const FreqRespRun &run);

private:
    void setState(State state);
    void onRegisterRead(quint8 nodeId, const QString &name, const RegisterValue &value, bool ok,
                        const QString &error);
    void onWriteBatchFinished(quint8 nodeId, int batchId, bool ok, const QString &error);

    void startMotion();
    /// The stator temperature a cooling pause waits for, degrees Celsius
    /// (SafetyMonitor::coolDownTemperature()).
    double coolDownTemperature() const;
    /// Stops the sine and lets the drive cool down. Called at a stator
    /// over-temperature, and by the worker before a step while the stator is warm.
    void pauseForCooling();
    /// While cooling: the status line, and the resume once the drive is cool.
    void checkCooling();
    /// Begins the finishing sequence. `completed` is true only when every step was
    /// done; `failure` is empty for a normal end or the user's Stop.
    void finish(bool completed, const QString &failure);
    void releaseMotion();
    /// Joins the worker, if there is one, adds its steps to the run - without one cut
    /// short when `dropPartial` - and notes where to resume.
    void takeWorkerSteps(bool dropPartial = false);
    /// After the settling pause: the brake, then is_on = false, or the zero command
    /// once more when is_on was not written.
    void disable();
    void done();
    /// Takes the current off the brake regulator.
    void releaseBrake();

    DriveLink *m_link;
    SafetyMonitor *m_safety;
    std::unique_ptr<FreqRespWorker> m_worker;
    State m_state = State::Idle;

    FreqRespRun m_run;
    int m_enableBatch = -1;
    int m_disableBatch = -1;
    int m_coolBatch = -1; ///< is_on = false at the start of a cooling pause
    bool m_enableRequested = false;
    /// SafetySettings::use_is_on.
    bool m_useIsOn = false;
    bool m_motionStarted = false;
    /// is_on = false was written for the cooling pause and is_on = true not yet.
    bool m_offForCooling = false;
    /// The step the next worker starts with.
    FreqRespPosition m_resumeAt;
    /// Stop was asked for while is_on = true was in flight.
    bool m_cancelRequested = false;
    QString m_cancelReason;
    QTimer m_settleTimer; ///< the half second between the zero command and is_on = false

    /// Latest status readings of the drive, degrees Celsius and volts.
    double m_temperature = TestSample::kNaN;
    double m_busVoltage = TestSample::kNaN;
};

Q_DECLARE_METATYPE(FreqRespSession::State)
Q_DECLARE_METATYPE(FreqRespRun)

#endif // CONTROL_FREQ_RESPONSE_SESSION_H
