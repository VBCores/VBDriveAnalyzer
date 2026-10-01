#ifndef ANALYSIS_WINDOW_MEAN_H
#define ANALYSIS_WINDOW_MEAN_H

#include "control/test_recording.h"

#include <algorithm>
#include <cmath>
#include <optional>

namespace analysis {

/// A window counts as measured when at least this share of its 1 kHz rows has a value.
inline constexpr double kMinWindowShare = 0.5;

/// Mean of `value(row)` over the rows of [from, to) seconds that have one; empty when
/// fewer than kMinWindowShare of the rows the window should hold do. The rows are in
/// time order.
template<typename Value>
std::optional<double> windowMean(const TestSamples &samples, double from, double to,
                                 Value value)
{
    double sum = 0.0;
    int count = 0;
    auto it = std::lower_bound(samples.begin(), samples.end(), from,
                               [](const TestSample &s, double t) { return s.t < t; });
    for (; it != samples.end() && it->t < to; ++it) {
        const double v = value(*it);
        if (!std::isfinite(v))
            continue;
        sum += v;
        ++count;
    }
    const double expected = (to - from) * 1000.0;
    if (count == 0 || count < kMinWindowShare * expected)
        return std::nullopt;
    return sum / count;
}

} // namespace analysis

#endif // ANALYSIS_WINDOW_MEAN_H
