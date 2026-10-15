#include "analysis/performance_analysis.h"

#include "analysis/window_mean.h"

#include <cmath>

namespace analysis {

namespace {

/// Rows of the recording may end up to this far before the nominal end of a step and
/// still count as having reached it: the loop runs on measured, not counted, time.
constexpr double kEndSlackS = 0.005;

std::optional<double> product(const std::optional<double> &a, const std::optional<double> &b)
{
    if (!a || !b)
        return std::nullopt;
    return *a * *b;
}

/// The size of a window mean. The drive reports velocity and torque in the frame of its
/// ang_dir while the DYN-200 measures the shaft, so their signs depend on how the
/// actuator is configured; sizes do not. The mean is taken first, so noise around zero
/// does not add up. The DYN-200 torque is recorded by its size already (PerformanceWorker).
std::optional<double> magnitude(const std::optional<double> &value)
{
    return value ? std::optional<double>(std::abs(*value)) : std::nullopt;
}

PerfPoint averagePoint(const PerfStageRecording &recording, int index)
{
    const PerfStageSpec &spec = recording.spec;
    const TestSamples &samples = recording.samples;
    const double from = performance::windowStart(spec, index);
    const double to = performance::windowEnd(spec, index);

    PerfPoint p;
    p.index = index;
    p.brakeCurrent = performance::brakeCurrent(spec, index);
    p.start = spec.stepStart(index);
    p.torque = magnitude(
            windowMean(samples, from, to, [](const TestSample &s) { return s.torqueDyno; }));
    p.velocity = magnitude(
            windowMean(samples, from, to, [](const TestSample &s) { return s.velocity; }));
    p.current = magnitude(windowMean(samples, from, to, [&spec](const TestSample &s) {
        return performance::measuredCurrent(spec, s);
    }));
    p.busVoltage =
            windowMean(samples, from, to, [](const TestSample &s) { return s.busVoltage; });
    p.busCurrent =
            windowMean(samples, from, to, [](const TestSample &s) { return s.busCurrent; });

    p.mechPower = product(p.torque, p.velocity);
    // The power drawn from the supply: the voltage the drive actually ran on, not the
    // 24 V of the prototype (REQ-PERF-07), times the bus current rather than the motor
    // current.
    p.electricPower = product(p.busVoltage, p.busCurrent);
    if (p.mechPower && p.electricPower) {
        p.heatLosses = *p.electricPower - *p.mechPower;
        if (std::abs(*p.electricPower) >= kMinElectricPower)
            p.efficiency = *p.mechPower / *p.electricPower * 100.0;
    }
    return p;
}

/// The steps a recording reached: those that began before it ended.
int reachedSteps(const PerfStageRecording &recording)
{
    if (recording.samples.empty())
        return 0;
    const double lastT = recording.samples.back().t;
    const PerfStageSpec &spec = recording.spec;
    int count = 0;
    while (count < spec.stepCount() && spec.stepStart(count) <= lastT)
        ++count;
    return count;
}

/// The point where `key` is largest, among those that have it.
template<typename Key>
const PerfPoint *maxPoint(const std::vector<PerfPoint> &points, Key key)
{
    const PerfPoint *best = nullptr;
    for (const PerfPoint &p : points) {
        const std::optional<double> value = key(p);
        if (value && (!best || *value > *key(*best)))
            best = &p;
    }
    return best;
}

PerfResults::Rated ratedResults(const std::vector<PerfPoint> &points)
{
    PerfResults::Rated r;
    r.available = true;
    if (const PerfPoint *p = maxPoint(points, [](const PerfPoint &p) { return p.efficiency; })) {
        r.speed = p->velocity;
        r.torque = p->torque;
        r.current = p->current;
        r.power = p->mechPower;
        r.maxEfficiency = p->efficiency;
        r.maxEfficiencyTorque = p->torque;
    }
    if (const PerfPoint *p = maxPoint(points, [](const PerfPoint &p) { return p.mechPower; })) {
        r.maxMechPower = p->mechPower;
        r.maxMechPowerTorque = p->torque;
    }
    const auto size = [](const std::optional<double> &v) {
        return v ? std::optional<double>(std::abs(*v)) : std::nullopt;
    };
    if (const PerfPoint *p = maxPoint(points, [&size](const PerfPoint &p) { return size(p.torque); }))
        r.maxTestedTorque = p->torque;
    if (const PerfPoint *p = maxPoint(points, [&size](const PerfPoint &p) { return size(p.current); }))
        r.maxTestedCurrent = p->current;
    return r;
}

} // namespace

PerformanceAnalysis analyzePerformance(const PerfRecordings &recordings)
{
    PerformanceAnalysis out;
    PerfResults &r = out.results;

    if (recordings.noLoad) {
        r.noLoad.available = true;
        if (reachedSteps(*recordings.noLoad) > 0) {
            out.noLoad = averagePoint(*recordings.noLoad, 0);
            r.noLoad.speed = out.noLoad->velocity;
            r.noLoad.current = out.noLoad->current;
        }
    }

    if (recordings.loaded) {
        const int steps = reachedSteps(*recordings.loaded);
        for (int i = 0; i < steps; ++i)
            out.points.push_back(averagePoint(*recordings.loaded, i));
        r.rated = ratedResults(out.points);
    }

    if (recordings.stall) {
        const PerfStageRecording &stall = *recordings.stall;
        const PerfStageSpec &spec = stall.spec;
        r.stall.available = true;
        const int steps = reachedSteps(stall);
        const double lastT = stall.samples.empty() ? 0.0 : stall.samples.back().t;
        for (int i = 0; i < steps; ++i) {
            const double from = performance::windowStart(spec, i);
            const double to = performance::windowEnd(spec, i);
            PerfStallStep step;
            step.index = i;
            step.refCurrent = spec.stallCurrents[static_cast<size_t>(i)];
            step.start = spec.stepStart(i);
            step.current = magnitude(windowMean(stall.samples, from, to, [&spec](const TestSample &s) {
                return performance::measuredCurrent(spec, s);
            }));
            step.torque = magnitude(windowMean(stall.samples, from, to,
                                               [](const TestSample &s) { return s.torqueDyno; }));
            step.complete = lastT + kEndSlackS >= to && step.current && step.torque;
            out.stallSteps.push_back(step);
        }
        // The last step held for its whole length: a stall stopped by a limit keeps
        // what it reached before.
        for (auto it = out.stallSteps.rbegin(); it != out.stallSteps.rend(); ++it) {
            if (it->complete) {
                r.stall.torque = it->torque;
                r.stall.current = it->current;
                break;
            }
        }
    }
    return out;
}

} // namespace analysis
