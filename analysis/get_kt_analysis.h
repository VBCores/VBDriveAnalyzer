#ifndef ANALYSIS_GET_KT_ANALYSIS_H
#define ANALYSIS_GET_KT_ANALYSIS_H

#include "control/get_kt.h"
#include "control/test_recording.h"

#include <optional>
#include <vector>

/// What one step of a Get k_t run measured (REQ-KT-06). Each value is the mean over
/// the averaging window of its half-wave, and is empty when the window holds too few
/// readings: a step cut short, or a gap in the drive or DYN-200 stream.
struct GetKtStep
{
    int index = 0;
    double refCurrent = 0.0; ///< A, the set-point of the step
    double start = 0.0;      ///< s, where the step begins in the recording
    std::optional<double> iPlus;    ///< A, measured, forward half-wave
    std::optional<double> tauPlus;  ///< N*m, DYN-200, forward half-wave
    std::optional<double> iMinus;   ///< A, measured, backward half-wave
    std::optional<double> tauMinus; ///< N*m, DYN-200, backward half-wave
    std::optional<double> ktPlus;   ///< tauPlus / iPlus, 0 below kMinKtCurrent
    std::optional<double> ktMinus;
    /// (tauPlus - tauMinus) / (iPlus - iMinus): both directions together, so the
    /// DYN-200 zero offset drops out.
    std::optional<double> ktStep;
};

/// Numeric results of a Get k_t test (REQ-KT-07). A value no step allows is empty and
/// is written as null.
struct GetKtResults
{
    std::optional<double> ktPlus;
    std::optional<double> ktMinus;
    /// The one value for the drive's whole current range: the midpoint of the 10th and
    /// 90th percentiles of the steps' ktStep, which keeps the largest relative torque
    /// error over them smallest. Steps below kMinShareOfMaxCurrent of the largest
    /// current are left out.
    std::optional<double> ktMean;
    /// %, max |ktStep / ktMean - 1| over the steps ktMean was taken from, outliers
    /// beyond the percentiles included.
    std::optional<double> maxRelError;
};

struct GetKtAnalysis
{
    /// The steps the recording reached, in order.
    std::vector<GetKtStep> steps;
    GetKtResults results;
};

namespace analysis {

/// Below this measured current a step's own kt is taken as zero rather than divided
/// out, as in get_kt.py.
inline constexpr double kMinKtCurrent = 0.002;

/// Steps whose current is below this share of the largest one are left out of ktMean.
inline constexpr double kMinShareOfMaxCurrent = 0.1;

/// The measured current of a row: State.torq, which with kt = 1.0 in the drive is the
/// current itself.
double measuredCurrent(const TestSample &sample);

/// The steps of a run and its torque constants (REQ-KT-07). Each direction's kt is the
/// regression of the DYN-200 torque on the measured current without an intercept, over
/// the steps whose windows were measured in full; ktMean is the minimax of the steps'
/// ktStep.
GetKtAnalysis analyzeGetKt(const GetKtSpec &spec, const TestSamples &samples);

} // namespace analysis

#endif // ANALYSIS_GET_KT_ANALYSIS_H
