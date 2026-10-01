#ifndef CONTROL_PERFORMANCE_WORKER_H
#define CONTROL_PERFORMANCE_WORKER_H

#include "control/performance.h"
#include "control/test_recording.h"
#include "control/trajectory.h"

#include <QMutex>
#include <QObject>
#include <QThread>

#include <atomic>

class BenchLink;
class DriveLink;

/// Runs the recording of one Performance stage on its own thread, the way GetKtWorker
/// runs Get k_t: every millisecond it sends the MIT command for that instant and
/// records it. All the steps are one continuous recording, cut into steps when the
/// test is analysed and saved. The drive state of each row is filled in at the end from
/// every State sample (test_recording::fillState()), and its torque_dyno from every
/// DYN-200 reading (test_recording::fillBench()).
///
/// During a stall the shaft must not turn. The first State position of the recording,
/// taken in the pause before any current, is where it is locked; the first position
/// further from it than the tolerance is reported with shaftMoved(), and the owner
/// aborts. Position rather than velocity: backlash and the twist of the coupling give
/// short velocity peaks at every current step, but only a bounded displacement.
///
/// The recording ends by itself after the last step and completed() is emitted; the
/// owner then calls stop() to join the thread and takeSamples() to collect the data.
/// The owner must stop the worker before the link closes.
class PerformanceWorker : public QObject
{
    Q_OBJECT

public:
    static constexpr int kRateHz = 1000;

    /// No parent, for the same reason as TrajectoryWorker: it moves itself to its
    /// thread.
    PerformanceWorker(quint8 nodeId, DriveLink *link, BenchLink *bench,
                      const PerfStageSpec &spec);
    ~PerformanceWorker() override;

    void start();
    /// Blocks until the thread has finished, so no command can follow it.
    void stop();

    /// The latest 50 Hz status readings, held on the 1 kHz grid until the next ones
    /// arrive. Callable from any thread. NaN leaves a value unknown.
    void setStatus(double temperatureC, double busVoltage);

    /// Everything recorded so far. Only valid once stop() has returned.
    TestSamples takeSamples();

signals:
    /// Every command sent since the previous report, about 100 times a second.
    void setpointsProduced(const TrajectoryBatch &outputs);
    /// Step `index` (from 0) has begun.
    void stepStarted(int index);
    /// The shaft has moved by `displacement` rad while it should be locked.
    void shaftMoved(double displacement);
    /// The recording reached its end on its own.
    void completed();

private slots:
    void run();

private:
    quint8 m_nodeId;
    DriveLink *m_link;
    BenchLink *m_bench;
    PerfStageSpec m_spec;

    QThread m_thread;
    std::atomic_bool m_stopRequested{false};

    mutable QMutex m_statusMutex;
    double m_temperature = TestSample::kNaN;
    double m_busVoltage = TestSample::kNaN;

    /// Written by the worker thread only; read once it has been joined.
    TestSamples m_samples;
};

#endif // CONTROL_PERFORMANCE_WORKER_H
