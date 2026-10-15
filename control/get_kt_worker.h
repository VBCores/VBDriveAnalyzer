#ifndef CONTROL_GET_KT_WORKER_H
#define CONTROL_GET_KT_WORKER_H

#include "control/get_kt.h"
#include "control/test_recording.h"
#include "control/trajectory.h"

#include <QMutex>
#include <QObject>
#include <QThread>

#include <atomic>

class BenchLink;
class DriveLink;

/// Runs one Get k_t recording on its own thread: every millisecond it sends the MIT
/// command for that instant and records it, the way TrajRespWorker does. All the steps
/// are one continuous recording; it is cut into steps when the run is analysed and
/// saved. The state of each row is filled in at the end from every State sample the
/// drive sent (test_recording::fillState()), and its torque_dyno from every DYN-200
/// reading (test_recording::fillBench()).
///
/// The recording ends by itself after the last step and completed() is emitted; the
/// owner then calls stop() to join the thread and takeSamples() to collect the data.
/// The owner must stop the worker before the link closes.
///
/// A worker can start with a later step, which is how a run paused to let the drive
/// cool down goes on: its rows keep the time axis of the whole run, as if it had never
/// stopped, so the recordings of both workers join into one.
///
/// No step begins while the stator is warmer than the cooling threshold: the worker
/// stops before the step's first command and reports coolingNeeded(), and the owner
/// pauses for cooling and goes on with that step, so that every step is recorded at
/// a similar temperature.
class GetKtWorker : public QObject
{
    Q_OBJECT

public:
    static constexpr int kRateHz = 1000;

    /// No parent, for the same reason as TrajectoryWorker: it moves itself to its
    /// thread.
    /// The recording begins with step `firstStep`. A step does not begin above
    /// `coolDownC` degrees Celsius; NaN never holds one.
    GetKtWorker(quint8 nodeId, DriveLink *link, BenchLink *bench, const GetKtSpec &spec,
                int firstStep = 0, double coolDownC = TestSample::kNaN);
    ~GetKtWorker() override;

    void start();
    /// Blocks until the thread has finished, so no command can follow it.
    void stop();

    /// The latest polled status readings, held on the 1 kHz grid until the next ones
    /// arrive. Callable from any thread. NaN leaves a value unknown.
    void setStatus(double temperatureC, double busVoltage, double busCurrent);

    /// Everything recorded so far. Only valid once stop() has returned.
    TestSamples takeSamples();
    /// The step that was running when the worker stopped; stepCount() once the
    /// recording reached its end. Only valid once stop() has returned.
    int nextStep() const { return m_nextStep; }

signals:
    /// Every command sent since the previous report, about 100 times a second.
    void setpointsProduced(const TrajectoryBatch &outputs);
    /// Step `index` (from 0) has begun.
    void stepStarted(int index);
    /// The recording stopped before step nextStep(): the stator must cool down first.
    void coolingNeeded();
    /// The recording reached its end on its own.
    void completed();

private slots:
    void run();

private:
    quint8 m_nodeId;
    DriveLink *m_link;
    BenchLink *m_bench;
    GetKtSpec m_spec;
    int m_firstStep;
    double m_coolDownC;

    QThread m_thread;
    std::atomic_bool m_stopRequested{false};

    mutable QMutex m_statusMutex;
    double m_temperature = TestSample::kNaN;
    double m_busVoltage = TestSample::kNaN;
    double m_busCurrent = TestSample::kNaN;

    /// Written by the worker thread only; read once it has been joined.
    TestSamples m_samples;
    int m_nextStep;
};

#endif // CONTROL_GET_KT_WORKER_H
