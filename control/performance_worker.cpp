#include "control/performance_worker.h"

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

PerformanceWorker::PerformanceWorker(quint8 nodeId, DriveLink *link, BenchLink *bench,
                                     const PerfStageSpec &spec)
    : m_nodeId(nodeId)
    , m_link(link)
    , m_bench(bench)
    , m_spec(spec)
{
    moveToThread(&m_thread);
    connect(&m_thread, &QThread::started, this, &PerformanceWorker::run);
}

PerformanceWorker::~PerformanceWorker()
{
    stop();
}

void PerformanceWorker::start()
{
    if (m_thread.isRunning())
        return;
    m_stopRequested.store(false);
    m_samples.clear();
    // One row per millisecond, plus a margin for the cycle that ends the recording.
    m_samples.reserve(static_cast<size_t>(std::ceil(m_spec.duration() * kRateHz)) + 16);
    m_thread.start(); // run() raises its own priority
}

void PerformanceWorker::stop()
{
    if (m_thread.isRunning()) {
        m_stopRequested.store(true);
        m_thread.quit();
        m_thread.wait();
    }
}

void PerformanceWorker::setStatus(double temperatureC, double busVoltage)
{
    QMutexLocker locker(&m_statusMutex);
    if (!std::isnan(temperatureC))
        m_temperature = temperatureC;
    if (!std::isnan(busVoltage))
        m_busVoltage = busVoltage;
}

TestSamples PerformanceWorker::takeSamples()
{
    if (m_thread.isRunning())
        return {};
    TestSamples samples;
    samples.swap(m_samples);
    return samples;
}

void PerformanceWorker::run()
{
    cycle_timing::enterRealtime();
    using clock = std::chrono::steady_clock;
    const auto period = std::chrono::nanoseconds(1'000'000'000LL / kRateHz);
    const int reportEvery = qMax(1, kRateHz / kSetpointReportHz);
    const double duration = m_spec.duration();
    const int recordingReserve = static_cast<int>(std::ceil(duration * kRateHz * 1.01)) + 1000;
    const bool watchShaft = m_spec.stage == PerfStage::Stall;

    // Every State sample and DYN-200 reading of the run, besides the newest one each
    // cycle reads: they reach the RX threads in bursts.
    std::vector<qint64> seenUs;
    seenUs.reserve(m_samples.capacity());
    m_link->startTelemetryRecording(m_nodeId, recordingReserve);
    m_bench->startRecording(recordingReserve);

    const auto start = clock::now();
    const qint64 startUs =
            std::chrono::duration_cast<std::chrono::microseconds>(start.time_since_epoch())
                    .count();
    auto nextDeadline = start;
    TrajectoryBatch batch;
    batch.reserve(reportEvery);
    int reportedStep = -1;
    bool haveLockedPosition = false;
    double lockedPosition = 0.0;
    bool shaftReported = false;
    bool finished = false;

    while (!m_stopRequested.load(std::memory_order_relaxed)) {
        nextDeadline += period;

        // The set-point is taken at the measured instant rather than at a counted
        // one, so a cycle that overran does not stretch the step.
        const auto stepTime = clock::now();
        const double t = std::chrono::duration<double>(stepTime - start).count();
        if (t > duration) {
            finished = true;
            break;
        }

        const int step = performance::stepAt(m_spec, t);
        if (step != reportedStep && step < m_spec.stepCount()) {
            reportedStep = step;
            emit stepStarted(step);
        }

        TrajectoryOutput output = performance::command(m_spec, t);
        output.t_us =
                std::chrono::duration_cast<std::chrono::microseconds>(stepTime.time_since_epoch())
                        .count();
        m_link->sendMitCommand(m_nodeId, static_cast<float>(output.position),
                               static_cast<float>(output.velocity),
                               static_cast<float>(output.torque),
                               static_cast<float>(output.positionGain),
                               static_cast<float>(output.velocityGain));

        TestSample sample;
        sample.t = t;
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
            if (watchShaft && !haveLockedPosition) {
                haveLockedPosition = true;
                lockedPosition = state.position;
            } else if (watchShaft && !shaftReported
                       && std::abs(state.position - lockedPosition) > m_spec.positionTolerance) {
                shaftReported = true;
                emit shaftMoved(state.position - lockedPosition);
            }
        } else {
            seenUs.push_back(test_recording::kNoStateTime);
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

        cycle_timing::waitForNextCycle(&nextDeadline, stepTime, period);
    }

    if (!batch.isEmpty())
        emit setpointsProduced(batch);

    // Each row takes the drive state and the DYN-200 torque at its own instant rather
    // than the newest sample it happened to see.
    test_recording::fillState(m_samples, seenUs, m_link->takeTelemetryRecording());
    test_recording::fillBench(m_samples, startUs, m_bench->takeRecording());

    if (finished)
        emit completed();
}
