#ifndef ANALYSIS_BANDWIDTH_ANALYSIS_H
#define ANALYSIS_BANDWIDTH_ANALYSIS_H

#include "analysis/freq_resp_analysis.h"

#include <optional>
#include <vector>

/// The frequency response of one (Kp, Kd) pair of a Bandwidth test and its bandwidth.
struct BandwidthPair
{
    double kp = 0.0;
    double kd = 0.0;
    /// The measured points in the order they were swept; the sweep ends at the first
    /// one below the -3 dB level.
    std::vector<FreqRespPoint> points;
    /// Hz. Where the -3 dB level lies outside the swept range, the end of the range it
    /// lies beyond; empty when nothing tells.
    std::optional<double> bandwidth;
    BandwidthStatus status = BandwidthStatus::NoData;
};

/// Numeric results of a Bandwidth test (REQ-BW-08).
struct BandwidthResults
{
    std::optional<double> bestKp;
    std::optional<double> bestKd;
    std::optional<double> bestBandwidth; ///< Hz
};

namespace analysis {

/// The bandwidth of one pair from its points (REQ-BW-06): the crossing of the -3 dB
/// level interpolated between its neighbours. A ratio below the level already at the
/// first frequency gives the first frequency, one that never drops below it the
/// highest frequency swept - unless the sweep was cut short (`complete` false), when
/// the bandwidth is unknown.
BandwidthPair analyzeBandwidthPair(double kp, double kd, std::vector<FreqRespPoint> points,
                                   const std::vector<double> &frequencies, bool complete);

/// The pair with the widest bandwidth (REQ-BW-07); of equal ones, the first run.
BandwidthResults bestBandwidth(const std::vector<BandwidthPair> &pairs);

} // namespace analysis

#endif // ANALYSIS_BANDWIDTH_ANALYSIS_H
