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
};

/// Numeric results of a Get k_t test (REQ-KT-07). A value no step allows is empty and
/// is written as null.
struct GetKtResults
{
    std::optional<double> ktPlus;
    std::optional<double> ktMinus;
    /// (ktPlus + ktMinus) / 2, not a regression over both directions together.
    std::optional<double> ktMean;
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

/// The measured current of a row: State.torq / gear, which with kt = 1.0 in the drive is
/// the current itself, as get_kt.py reads it.
double measuredCurrent(const GetKtSpec &spec, const TestSample &sample);

/// The steps of a run and its torque constants. Each direction's kt is the regression
/// of the DYN-200 torque on the measured current without an intercept, over the steps
/// whose windows were measured in full (REQ-KT-07).
GetKtAnalysis analyzeGetKt(const GetKtSpec &spec, const TestSamples &samples);

} // namespace analysis

#endif // ANALYSIS_GET_KT_ANALYSIS_H
