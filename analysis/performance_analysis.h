#ifndef ANALYSIS_PERFORMANCE_ANALYSIS_H
#define ANALYSIS_PERFORMANCE_ANALYSIS_H

#include "control/performance.h"

#include <optional>
#include <vector>

/// One averaged step of a No-load or Loaded stage (REQ-PERF-06). Each measured value
/// is the mean over the step's window and is empty when the window holds too few
/// readings: a step cut short, or a gap in the drive or DYN-200 stream. A derived
/// value is empty when one it needs is. Velocity and current are the sizes of their
/// means, and the torque the mean of the sizes the recording holds, so the results do
/// not depend on the ang_dir of the actuator.
struct PerfPoint
{
    int index = 0;
    double brakeCurrent = 0.0; ///< A, the set-point of the step
    double start = 0.0;        ///< s, where the step begins in its recording
    std::optional<double> torque;     ///< N*m, DYN-200
    std::optional<double> velocity;   ///< rad/s, State.vel
    std::optional<double> current;    ///< A, State.torq / kt
    std::optional<double> busVoltage; ///< V
    std::optional<double> busCurrent; ///< A, bus_current register
    std::optional<double> mechPower;      ///< W, torque * velocity
    std::optional<double> electricPower;  ///< W, bus_voltage * bus_current
    std::optional<double> efficiency;     ///< %, empty when electricPower is about 0
    std::optional<double> heatLosses;     ///< W, electricPower - mechPower
};

/// One step of the Stall stage. Current and torque are sizes, as in PerfPoint.
struct PerfStallStep
{
    int index = 0;
    double refCurrent = 0.0; ///< A, the set-point of the step
    double start = 0.0;      ///< s, where the step begins in its recording
    std::optional<double> current; ///< A, measured
    std::optional<double> torque;  ///< N*m, DYN-200
    /// The recording reached the end of the step and both values were measured.
    bool complete = false;
};

/// The numeric results (REQ-PERF-12). A section whose stage did not run is not
/// available; a value the data do not give is empty. Neither is ever extrapolated from
/// another stage (REQ-PERF-14).
struct PerfResults
{
    struct NoLoad
    {
        bool available = false;
        std::optional<double> speed;   ///< rad/s
        std::optional<double> current; ///< A
    } noLoad;

    /// The rated point is the point of highest efficiency of the Loaded stage
    /// (REQ-PERF-13).
    struct Rated
    {
        bool available = false;
        std::optional<double> speed;   ///< rad/s
        std::optional<double> torque;  ///< N*m
        std::optional<double> current; ///< A
        std::optional<double> power;   ///< W, mechanical
        std::optional<double> maxEfficiency;       ///< %
        std::optional<double> maxEfficiencyTorque; ///< N*m
        std::optional<double> maxMechPower;        ///< W
        std::optional<double> maxMechPowerTorque;  ///< N*m
        std::optional<double> maxTestedTorque;     ///< N*m, largest in size
        std::optional<double> maxTestedCurrent;    ///< A, largest in size
    } rated;

    /// At the last stall step the recording completed (REQ-PERF-10).
    struct Stall
    {
        bool available = false;
        std::optional<double> torque;  ///< N*m
        std::optional<double> current; ///< A
    } stall;
};

struct PerformanceAnalysis
{
    /// The No-load step, when the stage ran.
    std::optional<PerfPoint> noLoad;
    /// The Loaded steps the recording reached, in order.
    std::vector<PerfPoint> points;
    /// The Stall steps the recording reached, in order.
    std::vector<PerfStallStep> stallSteps;
    PerfResults results;
};

namespace analysis {

/// Below this electric power the efficiency is not divided out (REQ-PERF-08).
inline constexpr double kMinElectricPower = 1e-6;

/// The averaged steps of every stage that was recorded, and the results.
PerformanceAnalysis analyzePerformance(const PerfRecordings &recordings);

} // namespace analysis

#endif // ANALYSIS_PERFORMANCE_ANALYSIS_H
