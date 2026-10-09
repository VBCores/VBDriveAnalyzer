#include "analysis/torque_deviation_analysis.h"

#include "analysis/window_mean.h"

#include <cmath>

namespace analysis {

namespace {

void keepMax(std::optional<double> &max, double value)
{
    if (!max || value > *max)
        max = value;
}

} // namespace

TorqueDevAnalysis analyzeTorqueDeviation(const TorqueDevSpec &spec, const TestSamples &samples)
{
    TorqueDevAnalysis out;
    if (samples.empty())
        return out;
    const double lastT = samples.back().t;
    const auto torque = [](const TestSample &s) { return s.torqueDyno; };
    for (int i = 0; i < spec.stepCount(); ++i) {
        const double start = i * TorqueDevSpec::stepDuration();
        if (start > lastT)
            break;
        TorqueDevStep step;
        step.index = i;
        step.refTorque = spec.torques[static_cast<size_t>(i)];
        step.start = start;
        step.tauPlus = windowMean(samples, start + torque_dev::windowStart(true),
                                  start + torque_dev::windowEnd(true), torque);
        if (const std::optional<double> minus =
                    windowMean(samples, start + torque_dev::windowStart(false),
                               start + torque_dev::windowEnd(false), torque)) {
            step.tauMinus = -*minus;
        }
        out.steps.push_back(step);
    }

    TorqueDevResults &r = out.results;
    for (const TorqueDevStep &step : out.steps) {
        for (const bool forward : {true, false}) {
            const std::optional<double> &tau = forward ? step.tauPlus : step.tauMinus;
            if (!tau)
                continue;
            const double deviation = std::abs(*tau - step.refTorque);
            keepMax(forward ? r.maxAbsPlus : r.maxAbsMinus, deviation);
            if (step.refTorque > 0.0)
                keepMax(forward ? r.maxRelPlus : r.maxRelMinus,
                        100.0 * deviation / step.refTorque);
        }
    }
    return out;
}

} // namespace analysis
