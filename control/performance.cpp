#include "control/performance.h"

#include <algorithm>
#include <cmath>

int PerfStageSpec::stepCount() const
{
    switch (stage) {
    case PerfStage::NoLoad:
        return 1;
    case PerfStage::Loaded:
        return static_cast<int>(brakeCurrents.size());
    case PerfStage::Stall:
        return static_cast<int>(stallCurrents.size());
    }
    return 0;
}

double PerfStageSpec::stepDuration() const
{
    return stage == PerfStage::Stall ? holdTime : 2.0 * kIdleS + kHalfWaveS;
}

double PerfStageSpec::stepStart(int index) const
{
    // A stall starts from a pause at zero current, so the recording shows the drive at
    // rest before the first step.
    const double offset = stage == PerfStage::Stall ? kIdleS : 0.0;
    return offset + index * stepDuration();
}

double PerfStageSpec::duration() const
{
    return stepStart(stepCount());
}

namespace performance {

std::vector<double> brakeCurrents(double first, double last, double step)
{
    std::vector<double> out;
    if (!(step > 0.0) || first < 0.0 || last < first)
        return out;
    // The same slack as get_kt::currents(), so the last current is not lost to the
    // rounding of the division.
    const int steps = static_cast<int>(std::floor((last - first) / step + 1e-9)) + 1;
    out.reserve(static_cast<size_t>(steps));
    for (int i = 0; i < steps; ++i)
        out.push_back(first + i * step);
    return out;
}

PerfStageSpec stageSpec(const PerfConditions &conditions, PerfStage stage, double gear,
                        double kt)
{
    PerfStageSpec spec;
    spec.stage = stage;
    spec.gear = gear;
    spec.kt = kt;
    spec.refVelocity = conditions.refVelocity;
    spec.kd = conditions.kd;
    spec.holdTime = conditions.stallHoldTime;
    spec.positionTolerance = conditions.stallPositionTolerance;
    if (stage == PerfStage::Loaded) {
        spec.brakeCurrents = brakeCurrents(conditions.firstBrakeCurrent,
                                           conditions.lastBrakeCurrent,
                                           conditions.stepBrakeCurrent);
    } else if (stage == PerfStage::Stall) {
        const int steps = std::max(1, conditions.stallSteps);
        for (int k = 1; k <= steps; ++k)
            spec.stallCurrents.push_back(conditions.stallMaxCurrent * k / steps);
    }
    return spec;
}

int stepAt(const PerfStageSpec &spec, double t)
{
    const double local = t - spec.stepStart(0);
    if (local <= 0.0)
        return 0;
    const int step = static_cast<int>(std::floor(local / spec.stepDuration()));
    return std::clamp(step, 0, spec.stepCount());
}

double velocityRef(const PerfStageSpec &spec, double t)
{
    if (spec.stage == PerfStage::Stall)
        return 0.0;
    const int step = stepAt(spec, t);
    if (step >= spec.stepCount())
        return 0.0;
    // performance.py: ref * sign(sin(2*pi*F*(t - idle))) between the pauses, which
    // is the positive half-wave only.
    const double local = t - spec.stepStart(step);
    if (local < PerfStageSpec::kIdleS || local >= PerfStageSpec::kIdleS + PerfStageSpec::kHalfWaveS)
        return 0.0;
    return spec.refVelocity;
}

double currentRef(const PerfStageSpec &spec, double t)
{
    if (spec.stage != PerfStage::Stall || t < spec.stepStart(0))
        return 0.0;
    const int step = stepAt(spec, t);
    if (step >= spec.stepCount())
        return 0.0;
    return spec.stallCurrents[static_cast<size_t>(step)];
}

double brakeCurrent(const PerfStageSpec &spec, int index)
{
    if (spec.stage != PerfStage::Loaded || index < 0 || index >= spec.stepCount())
        return 0.0;
    return spec.brakeCurrents[static_cast<size_t>(index)];
}

double stepValue(const PerfStageSpec &spec, int index)
{
    if (spec.stage == PerfStage::Stall && index >= 0 && index < spec.stepCount())
        return spec.stallCurrents[static_cast<size_t>(index)];
    return brakeCurrent(spec, index);
}

TrajectoryOutput command(const PerfStageSpec &spec, double t)
{
    TrajectoryOutput out;
    if (spec.stage == PerfStage::Stall) {
        out.torque = currentRef(spec, t) * PerfStageSpec::kStallKt * spec.gear;
        out.torqueCommanded = true;
        return out;
    }
    out.velocity = velocityRef(spec, t);
    out.velocityGain = spec.kd;
    out.velocityCommanded = true;
    return out;
}

double measuredCurrent(const PerfStageSpec &spec, const TestSample &sample)
{
    const double kt = spec.stage == PerfStage::Stall ? PerfStageSpec::kStallKt : spec.kt;
    const double scale = kt * spec.gear;
    return scale != 0.0 ? sample.torque / scale : TestSample::kNaN;
}

double windowStart(const PerfStageSpec &spec, int index)
{
    if (spec.stage == PerfStage::Stall)
        return windowEnd(spec, index) - PerfStageSpec::kStallWindowFraction * spec.holdTime;
    return spec.stepStart(index) + PerfStageSpec::kWindowStartS;
}

double windowEnd(const PerfStageSpec &spec, int index)
{
    if (spec.stage == PerfStage::Stall)
        return spec.stepStart(index + 1);
    return spec.stepStart(index) + PerfStageSpec::kWindowEndS;
}

} // namespace performance
