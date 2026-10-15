#include "control/performance_worker.h"

#include "control/cycle_timing.h"
#include "transport/bench_link.h"
#include "transport/drive_link.h"

#include <QMutexLocker>

#include <algorithm>
#include <chrono>
#include <cmath>

namespace {
/// Set-points are handed to the plot in batches at about this rate, as in
/// TrajectoryWorker.
constexpr int kSetpointReportHz = 100;
} // namespace

PerformanceWorker::PerformanceWorker(quint8 nodeId, DriveLink *link, BenchLink *bench,
                                     const PerfStageSpec &spec, int firstStep,
                                     double lockedPosition, double coolDownC)
    : m_nodeId(nodeId)
    , m_link(link)
    , m_bench(bench)
    , m_spec(spec)
    , m_firstStep(std::clamp(firstStep, 0, spec.stepCount()))
    , m_coolDownC(coolDownC)
    , m_nextStep(m_firstStep)
    , m_lockedPosition(lockedPosition)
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
    m_nextStep = m_firstStep;
    m_samples.clear();
    // One row per millisecond, plus a margin for the cycle that ends the recording.
    const double length = m_spec.duration() - m_spec.resumeTime(m_firstStep);
    m_samples.reserve(static_cast<size_t>(std::ceil(length * kRateHz)) + 16);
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

void PerformanceWorker::setStatus(double temperatureC, double busVoltage, double busCurrent)
{
    QMutexLocker locker(&m_statusMutex);
    if (!std::isnan(temperatureC))
        m_temperature = temperatureC;
    if (!std::isnan(busVoltage))
        m_busVoltage = busVoltage;
    if (!std::isnan(busCurrent))
        m_busCurrent = busCurrent;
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
    // Where the first step begins on the time axis of the whole stage.
    const double offset = m_spec.resumeTime(m_firstStep);
    const int recordingReserve =
            static_cast<int>(std::ceil((duration - offset) * kRateHz * 1.01)) + 1000;
    const bool watchShaft = m_spec.stage == PerfStage::Stall;

    // Every State sample and DYN-200 reading of the run, besides the newest one each
    // cycle reads: they reach the RX threads in bursts.
    m_link->startTelemetryRecording(m_nodeId, recordingReserve);
    m_bench->startRecording(recordingReserve);

    const auto start = clock::now();
    // The instant t = 0 of the stage's time axis would have had.
    const qint64 startUs =
            std::chrono::duration_cast<std::chrono::microseconds>(start.time_since_epoch())
                    .count()
            - std::llround(offset * 1e6);
    auto nextDeadline = start;
    TrajectoryBatch batch;
    batch.reserve(reportEvery);
    int reportedStep = -1;
    bool shaftReported = false;
    bool finished = false;

    while (!m_stopRequested.load(std::memory_order_relaxed)) {
        nextDeadline += period;

        // The set-point is taken at the measured instant rather than at a counted
        // one, so a cycle that overran does not stretch the step.
        const auto stepTime = clock::now();
        const double t = offset + std::chrono::duration<double>(stepTime - start).count();
        if (t > duration) {
            finished = true;
            break;
        }

        const int step = performance::stepAt(m_spec, t);
        m_nextStep = step;
        if (step != reportedStep && step < m_spec.stepCount()) {
            double temperature;
            {
                QMutexLocker locker(&m_statusMutex);
                temperature = m_temperature;
            }
            if (temperature > m_coolDownC) {
                emit coolingNeeded();
                break;
            }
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
            if (watchShaft && std::isnan(m_lockedPosition)) {
                m_lockedPosition = state.position;
            } else if (watchShaft && !shaftReported
                       && std::abs(state.position - m_lockedPosition)
                               > m_spec.positionTolerance) {
                shaftReported = true;
                emit shaftMoved(state.position - m_lockedPosition);
            }
        }
        {
            QMutexLocker locker(&m_statusMutex);
            sample.temperature = m_temperature;
            sample.busVoltage = m_busVoltage;
            sample.busCurrent = m_busCurrent;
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
    test_recording::fillState(m_samples, startUs, m_link->takeTelemetryRecording());
    test_recording::fillBench(m_samples, startUs, m_bench->takeRecording());
    // Performance takes the DYN-200 torque by its size alone, whichever way the
    // actuator and the sensor are turned.
    for (TestSample &sample : m_samples)
        sample.torqueDyno = std::abs(sample.torqueDyno);

    if (finished) {
        m_nextStep = m_spec.stepCount();
        emit completed();
    }
}
