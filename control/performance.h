#ifndef CONTROL_PERFORMANCE_H
#define CONTROL_PERFORMANCE_H

#include "control/test_recording.h"
#include "control/trajectory.h"

#include <QMetaType>

#include <optional>
#include <vector>

/// The three stages of a Performance test (REQ-PERF-02), in the order they run. The
/// bench is rebuilt by hand between them.
enum class PerfStage { NoLoad, Loaded, Stall };

/// Everything the panel and Preferences say about a Performance test, as params.yaml
/// records it.
struct PerfConditions
{
    double firstBrakeCurrent = 0.0; ///< A
    double lastBrakeCurrent = 0.0;  ///< A
    double stepBrakeCurrent = 0.0;  ///< A
    double refVelocity = 0.0;       ///< rad/s, amplitude of the velocity square wave
    double kd = 0.0;
    bool stageNoLoad = true;
    bool stageLoaded = true;
    bool stageStall = true;

    /// The brake conversion from Preferences at the time of the test (REQ-PERF-15).
    double brakeOffset = 0.0;
    double brakeDivisor = 1.0;

    /// The highest stall current: min(max_i, Preferences), A.
    double stallMaxCurrent = 0.0;
    int stallSteps = 1;
    double stallHoldTime = 1.0;          ///< s, each stall step
    /// rad, a shaft that moves further than this during the stall is not locked
    double stallPositionTolerance = 0.2;
};

/// What one stage drives.
///
/// No-load and Loaded repeat performance.py: each step is a pause, one positive
/// half-wave of a 0.5 Hz velocity square wave and a pause, with Kp = 0 and Kd from the
/// panel. Loaded holds a brake current through each step; No-load is one step without
/// the brake.
///
/// Stall drives current against a locked shaft: a pause, then the current rises in
/// equal steps up to the limit (REQ-PERF-09). The kt register holds 1.0 for the stage,
/// so MIT.torq = current asks for exactly that current, as in Get k_t.
struct PerfStageSpec
{
    static constexpr double kIdleS = 0.5;
    static constexpr double kFrequencyHz = 0.5;
    static constexpr double kHalfWaveS = 0.5 / kFrequencyHz;
    /// The averaging window of a No-load or Loaded step, seconds from its start: the
    /// steady part of the half-wave, as performance.py takes it.
    static constexpr double kWindowStartS = 1.0;
    static constexpr double kWindowEndS = 1.4;
    /// The part of a stall step that is averaged: its last fifth.
    static constexpr double kStallWindowFraction = 0.2;
    /// The kt register value the Stall stage works with.
    static constexpr double kStallKt = 1.0;

    PerfStage stage = PerfStage::Loaded;
    /// Loaded: the brake current of each step, A.
    std::vector<double> brakeCurrents;
    double refVelocity = 0.0; ///< rad/s
    double kd = 0.0;
    /// Stall: the current of each step, A.
    std::vector<double> stallCurrents;
    double holdTime = 1.0;          ///< s
    double positionTolerance = 0.2; ///< rad, from where the stall began

    /// The kt register the drive runs No-load and Loaded with: State.torq / kt is the
    /// motor current.
    double kt = 1.0;

    int stepCount() const;
    double stepDuration() const;
    /// Where step `index` begins, seconds from the start of the recording.
    double stepStart(int index) const;
    /// Where a recording that begins with step `index` starts: the step itself, but
    /// the very start for step 0, so a Stall redone from it keeps its leading pause.
    double resumeTime(int index) const;
    /// Length of the whole stage.
    double duration() const;
};

namespace performance {

/// The brake currents from `first` to `last` in steps of `step`: int((last - first) /
/// step) + 1 of them, as performance.py counts them. Empty for a step that is not
/// positive, a negative first current or a last current below the first.
std::vector<double> brakeCurrents(double first, double last, double step);

/// The spec of `stage` under `conditions`.
PerfStageSpec stageSpec(const PerfConditions &conditions, PerfStage stage, double kt);

/// The step running `t` seconds into the recording, from 0; stepCount() once the stage
/// is over.
int stepAt(const PerfStageSpec &spec, double t);

/// The velocity set-point `t` seconds into a No-load or Loaded recording, rad/s.
double velocityRef(const PerfStageSpec &spec, double t);
/// The current set-point `t` seconds into a Stall recording, A.
double currentRef(const PerfStageSpec &spec, double t);
/// The brake current of step `index`, A: zero but in Loaded.
double brakeCurrent(const PerfStageSpec &spec, int index);
/// The set-point of step `index` shown to the user: the brake current in Loaded, the
/// motor current in Stall, zero in No-load.
double stepValue(const PerfStageSpec &spec, int index);

/// The MIT command `t` seconds into the recording.
TrajectoryOutput command(const PerfStageSpec &spec, double t);

/// The motor current of a row, A: State.torq / kt, with the kt the stage runs with.
double measuredCurrent(const PerfStageSpec &spec, const TestSample &sample);

/// The averaging window of step `index`, seconds from the start of the recording.
double windowStart(const PerfStageSpec &spec, int index);
double windowEnd(const PerfStageSpec &spec, int index);

} // namespace performance

/// The recording of one stage, as the analysis and the files take it.
struct PerfStageRecording
{
    PerfStageSpec spec;
    TestSamples samples;
};

/// The stages a test recorded; a stage left out, skipped or never reached is empty.
struct PerfRecordings
{
    std::optional<PerfStageRecording> noLoad;
    std::optional<PerfStageRecording> loaded;
    std::optional<PerfStageRecording> stall;

    bool isEmpty() const { return !noLoad && !loaded && !stall; }
};

Q_DECLARE_METATYPE(PerfStageSpec)

#endif // CONTROL_PERFORMANCE_H
