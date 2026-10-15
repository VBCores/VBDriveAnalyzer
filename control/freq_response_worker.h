#ifndef CONTROL_FREQ_RESPONSE_WORKER_H
#define CONTROL_FREQ_RESPONSE_WORKER_H

#include "control/freq_response.h"
#include "control/trajectory.h"

#include <QMutex>
#include <QObject>
#include <QThread>

#include <atomic>
#include <vector>

class DriveLink;

/// A step of a FreqRespPlan: the sweep and the index into its frequencies.
struct FreqRespPosition
{
    int sweep = 0;
    int index = 0;
};

/// Runs the sweeps of a FreqRespPlan on its own thread, one after another: half a
/// second of zero set-point with the gains of the sweep, then for every frequency a
/// quarter of a second of zero, twelve periods of the sine and another quarter of a
/// second of zero, one MIT command and one recorded row per millisecond, the way
/// freq_response.py loops. Only the steps are recorded.
///
/// Timing follows TrajRespWorker: a steady-clock deadline, missed slots dropped rather
/// than caught up, the reference taken at the measured instant. Each step records the
/// full State stream beside its rows and aligns it to them when the step ends
/// (test_recording::fillState()). The step is then analysed on this thread, which
/// takes a few milliseconds while the drive holds a zero reference with the gains of
/// the test, and the next step starts from that zero.
///
/// A plan that stops below the bandwidth moves on to the next sweep as soon as a ratio
/// drops below the -3 dB level, and one that does not keep samples drops the
/// recording of a step once it has been analysed.
///
/// The plan ends by itself after its last step and completed() is emitted; the
/// owner then calls stop() to join the thread and takeSteps() to collect the data. The
/// owner must stop the worker before the link closes.
///
/// A worker can start part way into the plan, which is how a run paused to let the
/// drive cool down goes on: next() tells where the stopped one got to.
///
/// No step begins while the stator is warmer than the cooling threshold: the worker
/// stops before the step - before the settling pause, for the first step of a sweep -
/// and reports coolingNeeded(), and the owner pauses for cooling and goes on with that
/// step, so that every step is recorded at a similar temperature.
class FreqRespWorker : public QObject
{
    Q_OBJECT

public:
    static constexpr int kRateHz = 1000;

    /// No parent: it moves itself to its thread. The run begins with step `from`. A
    /// step does not begin above `coolDownC` degrees Celsius; NaN never holds one.
    FreqRespWorker(quint8 nodeId, DriveLink *link, const FreqRespPlan &plan,
                   FreqRespPosition from = {}, double coolDownC = TestSample::kNaN);
    ~FreqRespWorker() override;

    void start();
    /// Blocks until the thread has finished, so no command can follow it.
    void stop();

    /// The latest polled status readings, held on the 1 kHz grid until the next ones
    /// arrive. Callable from any thread. NaN leaves a value unknown.
    void setStatus(double temperatureC, double busVoltage);

    /// Every step recorded so far, in the order they ran, a step cut short by stop()
    /// last and marked partial.
    /// Only valid once stop() has returned.
    std::vector<FreqRespStep> takeSteps();
    /// The step that was running when the worker stopped, or the one due next; a sweep
    /// past the last one once the plan is done. Only valid once stop() has returned.
    FreqRespPosition next() const { return m_next; }

signals:
    /// Every command sent since the previous report, about 100 times a second.
    void setpointsProduced(const TrajectoryBatch &outputs);
    /// Step `index` (from 0) of sweep `sweep` at `frequency` has begun.
    void stepStarted(int sweep, int index, double frequency);
    /// Step `index` of sweep `sweep` has been recorded and analysed.
    void stepFinished(int sweep, int index, const FreqRespPoint &point);
    /// The run stopped before step next(): the stator must cool down first.
    void coolingNeeded();
    /// The last step of the plan has finished.
    void completed();

private slots:
    void run();

private:
    /// Records one step and returns its point; `finished` is false when stop() cut it
    /// short.
    FreqRespPoint runStep(const FreqRespSpec &spec, int sweep, int index, double frequency,
                          bool *finished);
    /// Holds a zero reference with the gains of `spec` for FreqRespSpec::kSettleS,
    /// unrecorded; false when stop() cut it short.
    bool settle(const FreqRespSpec &spec);
    void sendHold(const FreqRespSpec &spec);
    /// Whether the stator is cool enough for the next step; emits coolingNeeded() when
    /// it is not.
    bool readyForStep();

    quint8 m_nodeId;
    DriveLink *m_link;
    FreqRespPlan m_plan;
    FreqRespPosition m_from;
    double m_coolDownC;

    QThread m_thread;
    std::atomic_bool m_stopRequested{false};

    mutable QMutex m_statusMutex;
    double m_temperature = TestSample::kNaN;
    double m_busVoltage = TestSample::kNaN;

    /// Written by the worker thread only; read once it has been joined.
    std::vector<FreqRespStep> m_steps;
    FreqRespPosition m_next;
};

#endif // CONTROL_FREQ_RESPONSE_WORKER_H
