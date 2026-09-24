#ifndef CONTROL_TRAJ_RESPONSE_WORKER_H
#define CONTROL_TRAJ_RESPONSE_WORKER_H

#include "control/traj_response.h"
#include "control/trajectory.h"

#include <QMutex>
#include <QObject>
#include <QThread>

#include <atomic>

class DriveLink;

/// Runs one Trajectory Response recording on its own thread: every millisecond it
/// sends the MIT command for that instant and records it together with the drive
/// state, the way step_response.py pairs each command with the state it reads back.
/// The state of each row is filled in at the end from every State sample the drive
/// sent, aligned to the row's instant (traj_response::fillState()).
///
/// Timing follows TrajectoryWorker: a steady-clock deadline, missed slots dropped
/// rather than caught up. The recording ends by itself once the pause after the signal
/// is over and completed() is emitted; the owner then calls stop() to join the thread
/// and takeSamples() to collect the data. As with TrajectoryWorker, the owner must stop
/// the worker before the link closes.
class TrajRespWorker : public QObject
{
    Q_OBJECT

public:
    static constexpr int kRateHz = 1000;

    /// No parent, for the same reason as TrajectoryWorker: it moves itself to its
    /// thread.
    TrajRespWorker(quint8 nodeId, DriveLink *link, const TrajRespSpec &spec);
    ~TrajRespWorker() override;

    void start();
    /// Blocks until the thread has finished, so no command can follow it.
    void stop();

    /// The latest 50 Hz status readings, held on the 1 kHz grid until the next ones
    /// arrive. Callable from any thread. NaN leaves a value unknown.
    void setStatus(double temperatureC, double busVoltage);

    /// Everything recorded so far. Only valid once stop() has returned.
    TrajRespSamples takeSamples();

signals:
    /// Every command sent since the previous report, about 100 times a second.
    void setpointsProduced(const TrajectoryBatch &outputs);
    /// Emitted whenever another whole period of the signal has been sent.
    void progress(int completedPeriods);
    /// The recording reached its end on its own.
    void completed();

private slots:
    void run();

private:
    quint8 m_nodeId;
    DriveLink *m_link;
    TrajRespSpec m_spec;

    QThread m_thread;
    std::atomic_bool m_stopRequested{false};

    mutable QMutex m_statusMutex;
    double m_temperature = TrajRespSample::kNaN;
    double m_busVoltage = TrajRespSample::kNaN;

    /// Written by the worker thread only; read once it has been joined.
    TrajRespSamples m_samples;
};

#endif // CONTROL_TRAJ_RESPONSE_WORKER_H
