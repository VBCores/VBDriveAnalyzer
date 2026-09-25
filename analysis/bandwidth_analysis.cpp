#include "analysis/bandwidth_analysis.h"

namespace analysis {

BandwidthPair analyzeBandwidthPair(double kp, double kd, std::vector<FreqRespPoint> points,
                                   const std::vector<double> &frequencies, bool complete)
{
    BandwidthPair pair;
    pair.kp = kp;
    pair.kd = kd;
    pair.points = std::move(points);
    pair.bandwidth = bandwidthFrequency(pair.points, &pair.status);
    switch (pair.status) {
    case BandwidthStatus::Found:
    case BandwidthStatus::NoData:
        break;
    case BandwidthStatus::BelowRange:
        if (!frequencies.empty())
            pair.bandwidth = frequencies.front();
        break;
    case BandwidthStatus::AboveRange:
        // A lower bound, and only if the sweep got to the end of the range.
        if (complete && !frequencies.empty())
            pair.bandwidth = frequencies.back();
        break;
    }
    return pair;
}

BandwidthResults bestBandwidth(const std::vector<BandwidthPair> &pairs)
{
    BandwidthResults results;
    for (const BandwidthPair &pair : pairs) {
        if (!pair.bandwidth)
            continue;
        if (!results.bestBandwidth || *pair.bandwidth > *results.bestBandwidth) {
            results.bestBandwidth = pair.bandwidth;
            results.bestKp = pair.kp;
            results.bestKd = pair.kd;
        }
    }
    return results;
}

} // namespace analysis
