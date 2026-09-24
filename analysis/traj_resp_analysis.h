#ifndef ANALYSIS_TRAJ_RESP_ANALYSIS_H
#define ANALYSIS_TRAJ_RESP_ANALYSIS_H

#include "analysis/transient_analysis.h"
#include "control/traj_response.h"

#include <optional>

/// Numeric results of a Trajectory Response run. Only the members of the run's form
/// are filled; the rest stay empty and are not written (REQ-TR-09).
struct TrajRespResults
{
    TrajForm form = TrajForm::Square;

    // Square: the first positive and the first negative half-wave.
    analysis::StepInfo plus;
    analysis::StepInfo minus;

    // Sine.
    std::optional<double> amplitudeRatio;
    /// rad, positive when the response lags behind the reference.
    std::optional<double> phaseLag;

    // Sine and triangle: s, positive when the response is late.
    std::optional<double> timeLag;

    // Triangle.
    std::optional<double> velocityError;
};

namespace analysis {

/// Computes the results of a run from its 1 kHz recording.
///
/// The quantity analysed is the one the reference drives: position for both position
/// modes, velocity and torque otherwise. Square is analysed as two steps, 0 -> +A and
/// +A -> -A. Sine and triangle use the steady part of the signal: the first periods
/// (at most four, always leaving one) are the transient and are dropped. An
/// interrupted run yields whatever its data cover.
TrajRespResults analyzeTrajResp(const TrajRespSpec &spec, const TrajRespSamples &samples);

} // namespace analysis

#endif // ANALYSIS_TRAJ_RESP_ANALYSIS_H
