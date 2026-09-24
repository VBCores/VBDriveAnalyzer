#include "control/trajectory_worker.h"

#include "transport/drive_link.h"

#include <QMutexLocker>

#include <chrono>
#include <thread>

namespace {
/// Set-points are handed to the plot in batches at about this rate, so the GUI thread
/// gets one event per batch instead of one per command. Every command is in a batch.
constexpr int kSetpointReportHz = 100;
} // namespace

TrajectoryWorker::TrajectoryWorker(quint8 nodeId, DriveLink *link)
    : m_nodeId(nodeId)
    , m_link(link)
{
    moveToThread(&m_thread);
    connect(&m_thread, &QThread::started, this, &TrajectoryWorker::run);
}

TrajectoryWorker::~TrajectoryWorker()
{
    stop();
}

void TrajectoryWorker::start(const TrajectoryParams &params)
{
    if (m_running.load())
        return;
    updateParams(params);
    m_stopRequested.store(false);
    m_running.store(true);
    m_thread.start(QThread::TimeCriticalPriority);
}

void TrajectoryWorker::stop()
{
    if (m_thread.isRunning()) {
        m_stopRequested.store(true);
        m_thread.quit();
        m_thread.wait();
    }
    m_running.store(false);
}

void TrajectoryWorker::updateParams(const TrajectoryParams &params)
{
    QMutexLocker locker(&m_paramsMutex);
    m_params = params;
}

TrajectoryParams TrajectoryWorker::currentParams() const
{
    QMutexLocker locker(&m_paramsMutex);
    return m_params;
}

void TrajectoryWorker::run()
{
    using clock = std::chrono::steady_clock;
    const auto period = std::chrono::nanoseconds(1'000'000'000LL / kMitRateHz);
    const int reportEvery = qMax(1, kMitRateHz / kSetpointReportHz);

    // The waveform is generated incrementally instead of from the elapsed time, so that
    // editing frequency or amplitude bends the reference from where it is rather than
    // jumping it. Keeping the generator here makes it this thread's alone.
    TrajectoryGenerator generator;

    auto nextDeadline = clock::now();
    auto lastStep = nextDeadline;
    TrajectoryBatch batch;
    batch.reserve(reportEvery);

    while (!m_stopRequested.load(std::memory_order_relaxed)) {
        nextDeadline += period;

        // Measured rather than assumed: a cycle that overran must advance the phase by
        // the time it really took, or the trajectory slows down under load.
        const auto stepTime = clock::now();
        const double dt = std::chrono::duration<double>(stepTime - lastStep).count();
        lastStep = stepTime;

        TrajectoryOutput output = generator.step(currentParams(), dt);
        output.t_us =
                std::chrono::duration_cast<std::chrono::microseconds>(stepTime.time_since_epoch())
                        .count();

        m_link->sendMitCommand(m_nodeId, static_cast<float>(output.position),
                               static_cast<float>(output.velocity),
                               static_cast<float>(output.torque),
                               static_cast<float>(output.positionGain),
                               static_cast<float>(output.velocityGain));

        batch.push_back(output);
        if (batch.size() >= reportEvery) {
            emit setpointsProduced(batch);
            batch.clear();
        }

        // If a cycle overran, drop the missed slots instead of trying to catch up in
        // a burst, which would flood the bus.
        const auto now = clock::now();
        if (nextDeadline < now)
            nextDeadline = now;
        else
            std::this_thread::sleep_until(nextDeadline);
    }
}
