#include "analysis/get_kt_analysis.h"

#include "analysis/window_mean.h"

#include <algorithm>
#include <cmath>

namespace analysis {

namespace {

std::optional<double> stepKt(const std::optional<double> &current,
                             const std::optional<double> &torque)
{
    if (!current || !torque)
        return std::nullopt;
    if (std::abs(*current) <= kMinKtCurrent)
        return 0.0;
    return *torque / *current;
}

/// Least squares slope of torque over current through the origin.
std::optional<double> slopeThroughOrigin(const std::vector<GetKtStep> &steps, bool forward)
{
    double xy = 0.0;
    double xx = 0.0;
    for (const GetKtStep &step : steps) {
        const std::optional<double> &x = forward ? step.iPlus : step.iMinus;
        const std::optional<double> &y = forward ? step.tauPlus : step.tauMinus;
        if (!x || !y)
            continue;
        xy += *x * *y;
        xx += *x * *x;
    }
    if (!(xx > 0.0))
        return std::nullopt;
    return xy / xx;
}

} // namespace

double measuredCurrent(const GetKtSpec &spec, const TestSample &sample)
{
    return spec.gear != 0.0 ? sample.torque / spec.gear : TestSample::kNaN;
}

GetKtAnalysis analyzeGetKt(const GetKtSpec &spec, const TestSamples &samples)
{
    GetKtAnalysis out;
    if (samples.empty())
        return out;
    const double lastT = samples.back().t;
    for (int i = 0; i < spec.stepCount(); ++i) {
        const double start = i * GetKtSpec::stepDuration();
        if (start > lastT)
            break;
        GetKtStep step;
        step.index = i;
        step.refCurrent = spec.currents[static_cast<size_t>(i)];
        step.start = start;
        const auto current = [&spec](const TestSample &s) { return measuredCurrent(spec, s); };
        const auto torque = [](const TestSample &s) { return s.torqueDyno; };
        for (const bool forward : {true, false}) {
            const double from = start + get_kt::windowStart(forward);
            const double to = start + get_kt::windowEnd(forward);
            (forward ? step.iPlus : step.iMinus) = windowMean(samples, from, to, current);
            (forward ? step.tauPlus : step.tauMinus) = windowMean(samples, from, to, torque);
        }
        step.ktPlus = stepKt(step.iPlus, step.tauPlus);
        step.ktMinus = stepKt(step.iMinus, step.tauMinus);
        out.steps.push_back(step);
    }

    GetKtResults &r = out.results;
    r.ktPlus = slopeThroughOrigin(out.steps, true);
    r.ktMinus = slopeThroughOrigin(out.steps, false);
    if (r.ktPlus && r.ktMinus)
        r.ktMean = (*r.ktPlus + *r.ktMinus) / 2.0;
    return out;
}

} // namespace analysis
