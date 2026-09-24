#ifndef ANALYSIS_FREQ_RESP_ANALYSIS_H
#define ANALYSIS_FREQ_RESP_ANALYSIS_H

#include "control/freq_response.h"

#include <optional>
#include <vector>

/// Where the -3 dB level lies relative to the swept range.
enum class BandwidthStatus {
    Found,      ///< the response drops below it inside the range
    AboveRange, ///< it never drops below it: the bandwidth is higher than the sweep
    BelowRange, ///< it is below it already at the first frequency
    NoData,     ///< no point of the sweep was measured
};

/// Numeric results of a Frequency Response test (REQ-FR-06). A value that the sweep
/// does not reach is empty and is written as null.
struct FreqRespResults
{
    std::optional<double> bandwidth;    ///< Hz
    std::optional<double> resonantPeak; ///< the largest amplitude ratio
    std::optional<double> resonantFreq; ///< Hz
    std::optional<double> phaseMargin;  ///< degrees
    std::optional<double> freq90;       ///< Hz, where the phase reaches -90 degrees
    BandwidthStatus bandwidthStatus = BandwidthStatus::NoData;
};

namespace analysis {

/// The -3 dB level of an amplitude ratio.
inline constexpr double kBandwidthLevel = 0.7071;

/// Amplitude ratio and phase of one step (REQ-FR-03...05). The steady part is what
/// follows the first four periods of the sine; the ratio is the amplitude of the
/// response at the step's frequency over that of the reference, and the phase comes
/// from the maximum of their cross-correlation, brought into (-2*pi, 0]. The quantity
/// compared is the one the reference drives: position in both position modes,
/// velocity and torque otherwise.
FreqRespPoint analyzeFreqRespStep(const FreqRespSpec &spec, double frequency,
                                  const TestSamples &samples);

/// The frequency at which `amplitudeRatio` first drops below kBandwidthLevel, found by
/// linear interpolation between the two points around the crossing (REQ-FR-06,
/// REQ-BW-06). Points without a ratio are skipped. `status` tells why the result is
/// empty.
std::optional<double> bandwidthFrequency(const std::vector<FreqRespPoint> &points,
                                         BandwidthStatus *status = nullptr);

/// The numeric results of a sweep, from its points in frequency order.
FreqRespResults analyzeFreqResp(const std::vector<FreqRespPoint> &points);

} // namespace analysis

#endif // ANALYSIS_FREQ_RESP_ANALYSIS_H
