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

std::optional<double> differenceKt(const GetKtStep &step)
{
    if (!step.iPlus || !step.iMinus || !step.tauPlus || !step.tauMinus)
        return std::nullopt;
    const double current = *step.iPlus - *step.iMinus;
    if (std::abs(current) <= 2.0 * kMinKtCurrent)
        return std::nullopt;
    return (*step.tauPlus - *step.tauMinus) / current;
}

/// The `p` quantile, 0 to 1, of `sorted` by linear interpolation between neighbouring
/// values, as numpy.percentile takes it.
double percentile(const std::vector<double> &sorted, double p)
{
    const double position = p * static_cast<double>(sorted.size() - 1);
    const auto lo = static_cast<size_t>(position);
    const size_t hi = std::min(lo + 1, sorted.size() - 1);
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (position - static_cast<double>(lo));
}

/// The kt whose largest relative error over the steps' ktStep is smallest, with the
/// steps' extremes taken at the 10th and 90th percentiles so one bad step does not set
/// it.
void minimaxKt(const std::vector<GetKtStep> &steps, GetKtResults &r)
{
    const auto stepCurrent = [](const GetKtStep &step) {
        return std::abs(*step.iPlus - *step.iMinus) / 2.0;
    };
    double maxCurrent = 0.0;
    for (const GetKtStep &step : steps) {
        if (step.ktStep)
            maxCurrent = std::max(maxCurrent, stepCurrent(step));
    }
    std::vector<double> kts;
    for (const GetKtStep &step : steps) {
        if (step.ktStep && stepCurrent(step) >= kMinShareOfMaxCurrent * maxCurrent)
            kts.push_back(*step.ktStep);
    }
    if (kts.empty())
        return;
    std::sort(kts.begin(), kts.end());
    const double kt = (percentile(kts, 0.1) + percentile(kts, 0.9)) / 2.0;
    r.ktMean = kt;
    if (kt == 0.0)
        return;
    double maxError = 0.0;
    for (double value : kts)
        maxError = std::max(maxError, std::abs(value / kt - 1.0));
    r.maxRelError = 100.0 * maxError;
}

} // namespace

double measuredCurrent(const TestSample &sample)
{
    return sample.torque;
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
        const auto current = [](const TestSample &s) { return measuredCurrent(s); };
        const auto torque = [](const TestSample &s) { return s.torqueDyno; };
        for (const bool forward : {true, false}) {
            const double from = start + get_kt::windowStart(forward);
            const double to = start + get_kt::windowEnd(forward);
            (forward ? step.iPlus : step.iMinus) = windowMean(samples, from, to, current);
            (forward ? step.tauPlus : step.tauMinus) = windowMean(samples, from, to, torque);
        }
        step.ktPlus = stepKt(step.iPlus, step.tauPlus);
        step.ktMinus = stepKt(step.iMinus, step.tauMinus);
        step.ktStep = differenceKt(step);
        out.steps.push_back(step);
    }

    GetKtResults &r = out.results;
    r.ktPlus = slopeThroughOrigin(out.steps, true);
    r.ktMinus = slopeThroughOrigin(out.steps, false);
    minimaxKt(out.steps, r);
    return out;
}

} // namespace analysis
