#ifndef CONTROL_TRAJECTORY_WORKER_H
#define CONTROL_TRAJECTORY_WORKER_H

#include "control/trajectory.h"

#include <QMutex>
#include <QObject>
#include <QThread>

#include <atomic>

class DriveLink;

/// Generates and sends one drive's MIT set-point on its own thread.
///
/// Ported from VBDriveWizard. Timing uses a steady-clock deadline rather than a
/// QTimer: at the MIT rate of 1 kHz a coarse timer drifts badly. Parameters are
/// swapped under a mutex so the user can change shape, targets and gains without
/// stopping the motion.
///
/// Commands go out through DriveLink::sendMitCommand(), which only touches the Cyphal
/// bridge and is safe from this thread while the bridge is open. The owner must stop
/// the worker before the link closes; LiveTestSession does that on
/// DriveLink::aboutToClose().
class TrajectoryWorker : public QObject
{
    Q_OBJECT

public:
    static constexpr int kMitRateHz = 1000;

    /// Deliberately takes no parent: the constructor calls moveToThread(), which
    /// refuses to move an object that has one.
    TrajectoryWorker(quint8 nodeId, DriveLink *link);
    ~TrajectoryWorker() override;

    quint8 nodeId() const { return m_nodeId; }
    bool isRunning() const { return m_running.load(std::memory_order_relaxed); }

    void start(const TrajectoryParams &params);
    /// Blocks until the sending thread has finished, so no command can follow it.
    void stop();

    /// Applies new parameters to a running trajectory without interrupting it.
    void updateParams(const TrajectoryParams &params);

signals:
    /// Every command sent since the previous report, delivered about 100 times a
    /// second. Each is stamped with its production time so the plot can place it on
    /// the telemetry time base rather than at delivery time.
    void setpointsProduced(const TrajectoryBatch &outputs);

private slots:
    void run();

private:
    TrajectoryParams currentParams() const;

    quint8 m_nodeId;
    DriveLink *m_link;

    QThread m_thread;
    mutable QMutex m_paramsMutex;
    TrajectoryParams m_params;

    std::atomic_bool m_running{false};
    std::atomic_bool m_stopRequested{false};
};

#endif // CONTROL_TRAJECTORY_WORKER_H
