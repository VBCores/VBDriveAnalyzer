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

FreqRespWorker::FreqRespWorker(quint8 nodeId, DriveLink *link, const FreqRespSpec &spec)
    : m_nodeId(nodeId)
    , m_link(link)
    , m_spec(spec)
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
    m_steps.reserve(m_spec.frequencies.size());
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
    const int count = static_cast<int>(m_spec.frequencies.size());
    for (int i = 0; i < count; ++i) {
        if (m_stopRequested.load(std::memory_order_relaxed))
            return;
        if (!runStep(i, m_spec.frequencies[static_cast<size_t>(i)]))
            return;
    }
    emit completed();
}

bool FreqRespWorker::runStep(int index, double frequency)
{
    using clock = std::chrono::steady_clock;
    const auto period = std::chrono::nanoseconds(1'000'000'000LL / kRateHz);
    const int reportEvery = qMax(1, kRateHz / kSetpointReportHz);
    const double duration = FreqRespSpec::stepDuration(frequency);
    const auto rows = static_cast<size_t>(std::ceil(duration * kRateHz)) + 16;

    emit stepStarted(index, frequency);

    FreqRespStep step;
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
    bool finished = false;

    while (!m_stopRequested.load(std::memory_order_relaxed)) {
        nextDeadline += period;

        const auto stepTime = clock::now();
        const double t = std::chrono::duration<double>(stepTime - start).count();
        if (t > duration) {
            finished = true;
            break;
        }

        const test_recording::Reference reference =
                freq_response::reference(m_spec.amplitude, frequency, t);
        TrajectoryOutput output = test_recording::command(m_spec.ref, m_spec.kp, m_spec.kd,
                                                          reference);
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
    if (finished)
        sendHold();
    if (!batch.isEmpty())
        emit setpointsProduced(batch);

    test_recording::fillState(step.samples, seenUs, m_link->takeTelemetryRecording());
    step.partial = !finished;
    if (finished)
        step.point = analysis::analyzeFreqRespStep(m_spec, frequency, step.samples);
    else
        step.point.frequency = frequency;
    const FreqRespPoint point = step.point;
    // A step stopped before its sine began has nothing worth keeping.
    if (!step.samples.empty() && (finished || step.samples.back().t > FreqRespSpec::kIdleS))
        m_steps.push_back(std::move(step));
    if (finished)
        emit stepFinished(index, point);
    return finished;
}

void FreqRespWorker::sendHold()
{
    const TrajectoryOutput hold =
            test_recording::command(m_spec.ref, m_spec.kp, m_spec.kd, test_recording::Reference{});
    m_link->sendMitCommand(m_nodeId, static_cast<float>(hold.position),
                           static_cast<float>(hold.velocity), static_cast<float>(hold.torque),
                           static_cast<float>(hold.positionGain),
                           static_cast<float>(hold.velocityGain));
}
