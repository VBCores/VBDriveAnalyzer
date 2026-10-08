#include "control/bandwidth.h"

#include <cmath>

double BandwidthSpec::duration() const
{
    double sweep = FreqRespSpec::kSettleS;
    for (const double f : frequencies)
        sweep += FreqRespSpec::stepDuration(f);
    return sweep * static_cast<double>(pairCount());
}

FreqRespPlan BandwidthSpec::plan() const
{
    FreqRespPlan out;
    out.stopBelowBandwidth = true;
    out.keepSamples = false;
    out.sweeps.reserve(static_cast<size_t>(pairCount()));
    for (const double kp : kps) {
        for (const double kd : kds) {
            FreqRespSpec sweep;
            sweep.ref = ref;
            sweep.amplitude = amplitude;
            sweep.kp = kp;
            sweep.kd = kd;
            sweep.frequencies = frequencies;
            sweep.firstFreq = firstFreq;
            sweep.lastFreq = lastFreq;
            sweep.stepFreq = stepFreq;
            out.sweeps.push_back(std::move(sweep));
        }
    }
    return out;
}

namespace bandwidth {

std::vector<double> gainValues(double first, double last, double step)
{
    std::vector<double> out;
    if (!(step > 0.0) || !(first >= 0.0) || last < first)
        return out;
    // The same slack as freq_response::frequencies(), so the last gain is not lost to
    // the rounding of the division.
    const int steps = static_cast<int>(std::floor((last - first) / step + 1e-9)) + 1;
    out.reserve(static_cast<size_t>(steps));
    for (int i = 0; i < steps; ++i)
        out.push_back(std::round((first + i * step) * 1e9) / 1e9);
    return out;
}

} // namespace bandwidth
