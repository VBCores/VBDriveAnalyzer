#include "control/get_kt.h"

#include <algorithm>
#include <cmath>

namespace get_kt {

std::vector<double> currents(double first, double last, double step)
{
    std::vector<double> out;
    if (!(step > 0.0) || !(first > 0.0) || last < first)
        return out;
    // The same slack as freq_response::frequencies(), so the last current is not lost
    // to the rounding of the division.
    const int steps = static_cast<int>(std::floor((last - first) / step + 1e-9)) + 1;
    out.reserve(static_cast<size_t>(steps));
    for (int i = 0; i < steps; ++i)
        out.push_back(first + i * step);
    return out;
}

int stepAt(const GetKtSpec &spec, double t)
{
    if (t <= 0.0)
        return 0;
    const int step = static_cast<int>(std::floor(t / GetKtSpec::stepDuration()));
    return std::clamp(step, 0, spec.stepCount());
}

double currentRef(const GetKtSpec &spec, double t)
{
    const int step = stepAt(spec, t);
    if (step >= spec.stepCount())
        return 0.0;
    const double local = t - step * GetKtSpec::stepDuration();
    const double current = spec.currents[static_cast<size_t>(step)];
    const double forwardEnd = GetKtSpec::kIdleS + GetKtSpec::kHalfWaveS;
    if (local < GetKtSpec::kIdleS)
        return 0.0;
    if (local < forwardEnd)
        return current;
    if (local < forwardEnd + GetKtSpec::kHalfWaveS)
        return -current;
    return 0.0;
}

TrajectoryOutput command(const GetKtSpec &spec, double current)
{
    TrajectoryOutput out;
    out.torque = current * spec.gear;
    out.torqueCommanded = true;
    return out;
}

double windowEnd(bool forward)
{
    return GetKtSpec::kIdleS + (forward ? 1.0 : 2.0) * GetKtSpec::kHalfWaveS;
}

double windowStart(bool forward)
{
    return windowEnd(forward) - GetKtSpec::kWindowFraction * GetKtSpec::kHalfWaveS;
}

} // namespace get_kt
