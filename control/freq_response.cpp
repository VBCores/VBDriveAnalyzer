#include "control/freq_response.h"

#include "core/units.h"

#include <cmath>

double FreqRespSpec::duration() const
{
    double total = kSettleS;
    for (const double f : frequencies)
        total += stepDuration(f);
    return total;
}

double FreqRespPlan::duration() const
{
    double total = 0.0;
    for (const FreqRespSpec &sweep : sweeps)
        total += sweep.duration();
    return total;
}

int FreqRespPlan::totalSteps() const
{
    size_t total = 0;
    for (const FreqRespSpec &sweep : sweeps)
        total += sweep.frequencies.size();
    return static_cast<int>(total);
}

namespace freq_response {

std::vector<double> frequencies(double first, double last, double step)
{
    std::vector<double> out;
    if (!(step > 0.0) || !(first > 0.0) || last < first)
        return out;
    // A little slack, so that 1..30 in steps of 0.1 does not lose its last point to
    // the rounding of the division.
    const int steps = static_cast<int>(std::floor((last - first) / step + 1e-9)) + 1;
    out.reserve(static_cast<size_t>(steps));
    for (int i = 0; i < steps; ++i)
        out.push_back(first + i * step);
    return out;
}

test_recording::Reference reference(double amplitude, double frequency, double t)
{
    test_recording::Reference out;
    const double tau = t - FreqRespSpec::kLeadS;
    if (tau < 0.0 || tau > FreqRespSpec::sineDuration(frequency))
        return out;
    const double w = 2.0 * units::kPi * frequency;
    out.value = amplitude * std::sin(w * tau);
    out.derivative = amplitude * w * std::cos(w * tau);
    return out;
}

} // namespace freq_response
