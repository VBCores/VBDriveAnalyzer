#include "analysis/transient_analysis.h"

#include <algorithm>
#include <cmath>
#include <numeric>

namespace analysis {

namespace {
constexpr double kPi = 3.14159265358979323846;
/// Steps smaller than this are indistinguishable from noise; there is nothing to
/// normalise by.
constexpr double kMinStep = 1e-9;
/// Shifts on each side the coarse pass of the cross-correlation tries at most.
constexpr double kCoarseLags = 500.0;
} // namespace

StepInfo stepInfo(const std::vector<double> &t, const std::vector<double> &y, double yStart,
                  double target)
{
    StepInfo info;
    const size_t n = std::min(t.size(), y.size());
    if (n < 2)
        return info;

    const size_t tail = std::max<size_t>(1, n / 10);
    const auto end = y.begin() + static_cast<std::ptrdiff_t>(n);
    const double steady = std::accumulate(end - static_cast<std::ptrdiff_t>(tail), end, 0.0)
            / static_cast<double>(tail);
    info.steadyStateValue = steady;
    info.steadyStateError = target - steady;

    const double step = steady - yStart;
    if (std::abs(step) < kMinStep)
        return info;

    // Normalised so that the response goes from 0 to 1 whichever way the step went.
    const auto normalised = [&](size_t i) { return (y[i] - yStart) / step; };

    size_t peakIndex = 0;
    for (size_t i = 1; i < n; ++i) {
        if (normalised(i) > normalised(peakIndex))
            peakIndex = i;
    }
    info.peak = y[peakIndex];
    info.peakTime = t[peakIndex];
    info.overshoot = (normalised(peakIndex) - 1.0) * 100.0;

    // 0 ... 99 %, the limits the prototype gave step_info().
    std::optional<size_t> low;
    std::optional<size_t> high;
    for (size_t i = 0; i < n; ++i) {
        const double z = normalised(i);
        if (!low && z >= 0.0)
            low = i;
        if (z >= 0.99) {
            high = i;
            break;
        }
    }
    if (low && high)
        info.riseTime = t[*high] - t[*low];

    // Settled from the sample after the last one outside the band.
    std::optional<size_t> lastOutside;
    for (size_t i = 0; i < n; ++i) {
        if (std::abs(normalised(i) - 1.0) > 0.02)
            lastOutside = i;
    }
    if (!lastOutside)
        info.settlingTime = t[0];
    else if (*lastOutside + 1 < n)
        info.settlingTime = t[*lastOutside + 1];
    return info;
}

std::vector<double> resample(const std::vector<double> &t, const std::vector<double> &y,
                             double t0, double dt, int count)
{
    std::vector<double> ts;
    std::vector<double> ys;
    const size_t n = std::min(t.size(), y.size());
    ts.reserve(n);
    ys.reserve(n);
    for (size_t i = 0; i < n; ++i) {
        if (std::isfinite(t[i]) && std::isfinite(y[i])) {
            ts.push_back(t[i]);
            ys.push_back(y[i]);
        }
    }
    const double t1 = t0 + dt * (count - 1);
    // Half a sample of slack: the recording's own clock jitters around the grid.
    if (count <= 0 || ts.empty() || ts.front() > t0 + dt / 2 || ts.back() < t1 - dt / 2)
        return {};

    std::vector<double> out(static_cast<size_t>(count));
    size_t j = 0;
    for (int k = 0; k < count; ++k) {
        const double tk = t0 + dt * k;
        while (j + 1 < ts.size() && ts[j + 1] < tk)
            ++j;
        if (j + 1 >= ts.size() || tk <= ts[j]) {
            out[static_cast<size_t>(k)] = tk <= ts[j] ? ys[j] : ys.back();
            continue;
        }
        const double span = ts[j + 1] - ts[j];
        const double w = span > 0.0 ? (tk - ts[j]) / span : 0.0;
        out[static_cast<size_t>(k)] = ys[j] + (ys[j + 1] - ys[j]) * w;
    }
    return out;
}

std::optional<double> toneAmplitude(const std::vector<double> &y, double dt, double frequency)
{
    if (dt <= 0.0 || frequency <= 0.0)
        return std::nullopt;
    const double periods = std::floor(static_cast<double>(y.size()) * dt * frequency + 1e-9);
    if (periods < 1.0)
        return std::nullopt;
    // A whole number of periods puts the tone exactly on a bin, so nothing leaks.
    const auto count = std::min(y.size(),
                                static_cast<size_t>(std::llround(periods / (frequency * dt))));
    double re = 0.0;
    double im = 0.0;
    for (size_t k = 0; k < count; ++k) {
        const double phase = 2.0 * kPi * frequency * dt * static_cast<double>(k);
        re += y[k] * std::cos(phase);
        im += y[k] * std::sin(phase);
    }
    return 2.0 * std::hypot(re, im) / static_cast<double>(count);
}

std::optional<double> delayByCrossCorrelation(const std::vector<double> &reference,
                                              const std::vector<double> &response, double dt,
                                              double maxShift)
{
    const auto n = static_cast<std::ptrdiff_t>(std::min(reference.size(), response.size()));
    if (n < 2 || dt <= 0.0)
        return std::nullopt;
    const auto maxLag = std::min<std::ptrdiff_t>(n - 1,
                                                 static_cast<std::ptrdiff_t>(maxShift / dt));

    // c(L) = sum over n of reference[n] * response[n + L], taken circularly: the
    // windows hold whole periods, so wrapping round continues the signal exactly,
    // whereas a linear correlation loses overlap with every shift and pulls the
    // maximum towards zero delay.
    const auto correlation = [&](std::ptrdiff_t lag, std::ptrdiff_t stride) {
        double sum = 0.0;
        for (std::ptrdiff_t i = 0; i < n; i += stride) {
            const std::ptrdiff_t j = ((i + lag) % n + n) % n;
            sum += reference[static_cast<size_t>(i)] * response[static_cast<size_t>(j)];
        }
        return sum;
    };
    const auto search = [&](std::ptrdiff_t from, std::ptrdiff_t to, std::ptrdiff_t step,
                            std::ptrdiff_t stride) {
        std::ptrdiff_t bestLag = from;
        double best = correlation(from, stride);
        for (std::ptrdiff_t lag = from + step; lag <= to; lag += step) {
            const double c = correlation(lag, stride);
            if (c > best) {
                best = c;
                bestLag = lag;
            }
        }
        return bestLag;
    };

    // A slow signal has tens of thousands of candidate shifts over hundreds of
    // thousands of samples. A coarse pass on a thinned grid finds the peak, and a fine
    // pass at full resolution around it places it exactly.
    const auto stride = std::max<std::ptrdiff_t>(
            1, static_cast<std::ptrdiff_t>(std::ceil(static_cast<double>(maxLag) / kCoarseLags)));
    const std::ptrdiff_t coarse = search(-maxLag, maxLag, stride, stride);
    const std::ptrdiff_t fine = search(std::max(-maxLag, coarse - stride),
                                       std::min(maxLag, coarse + stride), 1, 1);
    return static_cast<double>(fine) * dt;
}

std::optional<double> meanAbsDifference(const std::vector<double> &a, const std::vector<double> &b)
{
    const size_t n = std::min(a.size(), b.size());
    double sum = 0.0;
    size_t count = 0;
    for (size_t i = 0; i < n; ++i) {
        if (std::isfinite(a[i]) && std::isfinite(b[i])) {
            sum += std::abs(a[i] - b[i]);
            ++count;
        }
    }
    if (count == 0)
        return std::nullopt;
    return sum / static_cast<double>(count);
}

} // namespace analysis
