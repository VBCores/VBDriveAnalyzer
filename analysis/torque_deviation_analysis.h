#ifndef ANALYSIS_TORQUE_DEVIATION_ANALYSIS_H
#define ANALYSIS_TORQUE_DEVIATION_ANALYSIS_H

#include "control/test_recording.h"
#include "control/torque_deviation.h"

#include <optional>
#include <vector>

/// What one step of a Torque Deviation run measured. Each value is the DYN-200 mean
/// over the averaging window of its direction, and is empty when the window holds too
/// few readings: a step cut short, or a gap in the DYN-200 stream.
struct TorqueDevStep
{
    int index = 0;
    double refTorque = 0.0; ///< N*m, the set-point of the step
    double start = 0.0;     ///< s, where the step begins in the recording
    std::optional<double> tauPlus;  ///< N*m, forward direction
    /// N*m, backward direction, as a size: the measured torque negated, as
    /// deviation.py takes it, so that both directions compare with refTorque.
    std::optional<double> tauMinus;
};

/// Numeric results of a Torque Deviation test, per direction over every measured step.
/// A value no step allows is empty and is written as null.
struct TorqueDevResults
{
    std::optional<double> maxAbsPlus;  ///< N*m, max |tauPlus - refTorque|
    std::optional<double> maxAbsMinus; ///< N*m, max |tauMinus - refTorque|
    std::optional<double> maxRelPlus;  ///< %, max |tauPlus - refTorque| / refTorque
    std::optional<double> maxRelMinus; ///< %
};

struct TorqueDevAnalysis
{
    /// The steps the recording reached, in order.
    std::vector<TorqueDevStep> steps;
    TorqueDevResults results;
};

namespace analysis {

TorqueDevAnalysis analyzeTorqueDeviation(const TorqueDevSpec &spec, const TestSamples &samples);

} // namespace analysis

#endif // ANALYSIS_TORQUE_DEVIATION_ANALYSIS_H
