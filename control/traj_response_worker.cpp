#include "control/traj_response_worker.h"

#include "control/cycle_timing.h"
#include "transport/bench_link.h"
#include "transport/drive_link.h"

#include <QMutexLocker>

#include <chrono>
#include <cmath>

namespace {
/// Set-points are handed to the plot in batches at about this rate, as in
/// TrajectoryWorker.
constexpr int kSetpointReportHz = 100;
} // namespace

TrajRespWorker::TrajRespWorker(quint8 nodeId, DriveLink *link, BenchLink *bench,
                               const TrajRespSpec &spec)
    : m_nodeId(nodeId)
    , m_link(link)
    , m_bench(bench)
    , m_spec(spec)
{
    moveToThread(&m_thread);
    connect(&m_thread, &QThread::started, this, &TrajRespWorker::run);
}

TrajRespWorker::~TrajRespWorker()
{
    stop();
}

void TrajRespWorker::start()
{
    if (m_thread.isRunning())
        return;
    m_stopRequested.store(false);
    m_samples.clear();
    m_benchComplete = false;
    // One row per millisecond, plus a margin for the cycle that ends the recording.
    m_samples.reserve(static_cast<size_t>(std::ceil(m_spec.duration() * kRateHz)) + 16);
    m_thread.start(); // run() raises its own priority
}

void TrajRespWorker::stop()
{
    if (m_thread.isRunning()) {
        m_stopRequested.store(true);
        m_thread.quit();
        m_thread.wait();
    }
}

void TrajRespWorker::setStatus(double temperatureC, double busVoltage)
{
    QMutexLocker locker(&m_statusMutex);
    if (!std::isnan(temperatureC))
        m_temperature = temperatureC;
    if (!std::isnan(busVoltage))
        m_busVoltage = busVoltage;
}

TrajRespSamples TrajRespWorker::takeSamples()
{
    if (m_thread.isRunning())
        return {};
    TrajRespSamples samples;
    samples.swap(m_samples);
    return samples;
}

void TrajRespWorker::run()
{
    cycle_timing::enterRealtime();
    using clock = std::chrono::steady_clock;
    const auto period = std::chrono::nanoseconds(1'000'000'000LL / kRateHz);
    const int reportEvery = qMax(1, kRateHz / kSetpointReportHz);
    const double duration = m_spec.duration();

    // Every State sample of the run, besides the newest one each cycle reads: the
    // drive's samples reach the RX thread in bursts, and one read per cycle would
    // keep only the last of each burst.
    std::vector<qint64> seenUs;
    seenUs.reserve(m_samples.capacity());
    m_link->startTelemetryRecording(
            m_nodeId, static_cast<int>(std::ceil(duration * kRateHz * 1.01)) + 1000);

    // The DYN-200 readings likewise, on the steady clock the rows are timed by.
    m_bench->startRecording(static_cast<int>(std::ceil(duration * kRateHz * 1.01)) + 1000);

    const auto start = clock::now();
    const qint64 startUs =
            std::chrono::duration_cast<std::chrono::microseconds>(start.time_since_epoch())
                    .count();
    auto nextDeadline = start;
    TrajectoryBatch batch;
    batch.reserve(reportEvery);
    int reportedPeriods = 0;
    bool finished = false;

    while (!m_stopRequested.load(std::memory_order_relaxed)) {
        nextDeadline += period;

        // The reference is taken at the measured instant rather than at a counted
        // one, so a cycle that overran does not stretch the signal.
        const auto stepTime = clock::now();
        const double t = std::chrono::duration<double>(stepTime - start).count();
        if (t > duration) {
            finished = true;
            break;
        }

        const traj_response::Reference reference = traj_response::reference(m_spec, t);
        TrajectoryOutput output = traj_response::command(m_spec, reference);
        output.t_us =
                std::chrono::duration_cast<std::chrono::microseconds>(stepTime.time_since_epoch())
                        .count();
        m_link->sendMitCommand(m_nodeId, static_cast<float>(output.position),
                               static_cast<float>(output.velocity),
                               static_cast<float>(output.torque),
                               static_cast<float>(output.positionGain),
                               static_cast<float>(output.velocityGain));

        TrajRespSample sample;
        sample.t = t;
        sample.positionRef = output.position;
        sample.velocityRef = output.velocity;
        sample.torqueRef = output.torque;
        TelemetrySample state;
        if (m_link->latestTelemetry(m_nodeId, &state)) {
            // Replaced from the full stream once the run is over; kept should that
            // stream turn out empty.
            sample.position = state.position;
            sample.velocity = state.velocity;
            sample.torque = state.torque;
            seenUs.push_back(state.t_us);
        } else {
            seenUs.push_back(traj_response::kNoStateTime);
        }
        {
            QMutexLocker locker(&m_statusMutex);
            sample.temperature = m_temperature;
            sample.busVoltage = m_busVoltage;
        }
        m_samples.push_back(sample);

        batch.push_back(output);
        if (batch.size() >= reportEvery) {
            emit setpointsProduced(batch);
            batch.clear();
        }
        const int done = traj_response::completedPeriods(m_spec, t);
        if (done != reportedPeriods) {
            reportedPeriods = done;
            emit progress(done);
        }

        cycle_timing::waitForNextCycle(&nextDeadline, stepTime, period);
    }

    if (!batch.isEmpty())
        emit setpointsProduced(batch);

    // Each row takes the drive state at its own instant rather than the newest
    // sample it happened to see.
    traj_response::fillState(m_samples, seenUs, m_link->takeTelemetryRecording());
    m_benchComplete = test_recording::fillBench(m_samples, startUs, m_bench->takeRecording());

    if (finished)
        emit completed();
}
