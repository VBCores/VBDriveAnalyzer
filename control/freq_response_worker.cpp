#include "control/freq_response_worker.h"

#include "analysis/freq_resp_analysis.h"
#include "transport/drive_link.h"

#include <QMutexLocker>

#include <chrono>
#include <cmath>
#include <thread>

namespace {
/// Set-points are handed to the plot in batches at about this rate, as in
/// TrajectoryWorker.
constexpr int kSetpointReportHz = 100;
} // namespace

FreqRespWorker::FreqRespWorker(quint8 nodeId, DriveLink *link, const FreqRespPlan &plan)
    : m_nodeId(nodeId)
    , m_link(link)
    , m_plan(plan)
{
    moveToThread(&m_thread);
    connect(&m_thread, &QThread::started, this, &FreqRespWorker::run);
}

FreqRespWorker::~FreqRespWorker()
{
    stop();
}

void FreqRespWorker::start()
{
    if (m_thread.isRunning())
        return;
    m_stopRequested.store(false);
    m_steps.clear();
    m_steps.reserve(static_cast<size_t>(m_plan.totalSteps()));
    m_thread.start(QThread::TimeCriticalPriority);
}

void FreqRespWorker::stop()
{
    if (m_thread.isRunning()) {
        m_stopRequested.store(true);
        m_thread.quit();
        m_thread.wait();
    }
}

void FreqRespWorker::setStatus(double temperatureC, double busVoltage)
{
    QMutexLocker locker(&m_statusMutex);
    if (!std::isnan(temperatureC))
        m_temperature = temperatureC;
    if (!std::isnan(busVoltage))
        m_busVoltage = busVoltage;
}

std::vector<FreqRespStep> FreqRespWorker::takeSteps()
{
    if (m_thread.isRunning())
        return {};
    std::vector<FreqRespStep> steps;
    steps.swap(m_steps);
    return steps;
}

void FreqRespWorker::run()
{
    const int sweeps = static_cast<int>(m_plan.sweeps.size());
    for (int s = 0; s < sweeps; ++s) {
        const FreqRespSpec &spec = m_plan.sweeps[static_cast<size_t>(s)];
        const int count = static_cast<int>(spec.frequencies.size());
        for (int i = 0; i < count; ++i) {
            if (m_stopRequested.load(std::memory_order_relaxed))
                return;
            bool finished = false;
            const FreqRespPoint point =
                    runStep(spec, s, i, spec.frequencies[static_cast<size_t>(i)], &finished);
            if (!finished)
                return;
            // The early exit belongs to this sweep alone: the next one starts again from
            // its first frequency (REQ-BW-04).
            if (m_plan.stopBelowBandwidth && point.amplitudeRatio
                && *point.amplitudeRatio < analysis::kBandwidthLevel) {
                break;
            }
        }
    }
    emit completed();
}

FreqRespPoint FreqRespWorker::runStep(const FreqRespSpec &spec, int sweep, int index,
                                      double frequency, bool *finished)
{
    using clock = std::chrono::steady_clock;
    const auto period = std::chrono::nanoseconds(1'000'000'000LL / kRateHz);
    const int reportEvery = qMax(1, kRateHz / kSetpointReportHz);
    const double duration = FreqRespSpec::stepDuration(frequency);
    const auto rows = static_cast<size_t>(std::ceil(duration * kRateHz)) + 16;

    emit stepStarted(sweep, index, frequency);

    FreqRespStep step;
    step.sweep = sweep;
    step.index = index;
    step.frequency = frequency;
    step.samples.reserve(rows);
    // Every State sample of the step, besides the newest one each cycle reads: the
    // drive's samples reach the RX thread in bursts, and one read per cycle would keep
    // only the last of each burst.
    std::vector<qint64> seenUs;
    seenUs.reserve(rows);
    m_link->startTelemetryRecording(m_nodeId,
                                    static_cast<int>(std::ceil(duration * kRateHz * 1.01)) + 1000);

    const auto start = clock::now();
    auto nextDeadline = start;
    TrajectoryBatch batch;
    batch.reserve(reportEvery);
    *finished = false;

    while (!m_stopRequested.load(std::memory_order_relaxed)) {
        nextDeadline += period;

        const auto stepTime = clock::now();
        const double t = std::chrono::duration<double>(stepTime - start).count();
        if (t > duration) {
            *finished = true;
            break;
        }

        const test_recording::Reference reference =
                freq_response::reference(spec.amplitude, frequency, t);
        TrajectoryOutput output = test_recording::command(spec.ref, spec.kp, spec.kd, reference);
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
        sample.positionRef = output.position;
        sample.velocityRef = output.velocity;
        sample.torqueRef = output.torque;
        TelemetrySample state;
        if (m_link->latestTelemetry(m_nodeId, &state)) {
            // Replaced from the full stream once the step is over; kept should that
            // stream turn out empty.
            sample.position = state.position;
            sample.velocity = state.velocity;
            sample.torque = state.torque;
            seenUs.push_back(state.t_us);
        } else {
            seenUs.push_back(test_recording::kNoStateTime);
        }
        {
            QMutexLocker locker(&m_statusMutex);
            sample.temperature = m_temperature;
            sample.busVoltage = m_busVoltage;
        }
        step.samples.push_back(sample);

        batch.push_back(output);
        if (batch.size() >= reportEvery) {
            emit setpointsProduced(batch);
            batch.clear();
        }

        const auto now = clock::now();
        if (nextDeadline < now)
            nextDeadline = now;
        else
            std::this_thread::sleep_until(nextDeadline);
    }

    // The sine ends at zero but still moving; the drive is held at a zero reference
    // while the step is aligned and analysed, instead of on the last command.
    if (*finished)
        sendHold(spec);
    if (!batch.isEmpty())
        emit setpointsProduced(batch);

    test_recording::fillState(step.samples, seenUs, m_link->takeTelemetryRecording());
    step.partial = !*finished;
    if (*finished)
        step.point = analysis::analyzeFreqRespStep(spec, frequency, step.samples);
    else
        step.point.frequency = frequency;
    const FreqRespPoint point = step.point;
    // A step stopped before its sine began has nothing worth keeping.
    const bool worthKeeping = !step.samples.empty()
            && (*finished || step.samples.back().t > FreqRespSpec::kIdleS);
    if (!m_plan.keepSamples) {
        // Hundreds of sweeps would not fit in memory with their recordings.
        step.samples.clear();
        step.samples.shrink_to_fit();
    }
    if (worthKeeping)
        m_steps.push_back(std::move(step));
    if (*finished)
        emit stepFinished(sweep, index, point);
    return point;
}

void FreqRespWorker::sendHold(const FreqRespSpec &spec)
{
    const TrajectoryOutput hold =
            test_recording::command(spec.ref, spec.kp, spec.kd, test_recording::Reference{});
    m_link->sendMitCommand(m_nodeId, static_cast<float>(hold.position),
                           static_cast<float>(hold.velocity), static_cast<float>(hold.torque),
                           static_cast<float>(hold.positionGain),
                           static_cast<float>(hold.velocityGain));
}
