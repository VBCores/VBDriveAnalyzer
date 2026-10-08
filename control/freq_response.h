#ifndef CONTROL_FREQ_RESPONSE_H
#define CONTROL_FREQ_RESPONSE_H

#include "app_types.h"
#include "control/test_recording.h"

#include <QMetaType>

#include <optional>
#include <vector>

/// What one Frequency Response sweep drives, in drive-native units: the amplitude is in
/// rad, rad/s or as MIT.torq takes it, depending on `ref`. Every frequency gets the
/// same gains; Bandwidth runs one sweep per pair of them.
struct FreqRespSpec
{
    /// Zero set-point held before the first step of a sweep, with its gains; not
    /// recorded.
    static constexpr double kSettleS = 0.5;
    /// Zero set-point recorded before and after the sine of every step: back to back
    /// they make the half-second pause of freq_response.py between the sines.
    static constexpr double kLeadS = 0.25;
    static constexpr double kTailS = 0.25;
    /// Periods of the sine sent at every frequency (REQ-FR-02).
    static constexpr int kPeriods = 12;
    /// Periods at the start of each step treated as transient (REQ-FR-03).
    static constexpr int kTransientPeriods = 4;

    RefValue ref = RefValue::Position;
    double amplitude = 0.0;
    double kp = 0.0; ///< position gain; zero unless a position mode is selected
    double kd = 0.0; ///< velocity gain; zero in torque mode
    /// The frequencies to sweep, Hz, in the order they are run.
    std::vector<double> frequencies;

    /// The first, last and step frequency the panel asked for, as params.yaml records
    /// them.
    double firstFreq = 0.0;
    double lastFreq = 0.0;
    double stepFreq = 0.0;

    /// Length of the sine of one step.
    static double sineDuration(double frequency) { return kPeriods / frequency; }
    /// Length of the recording of one step: pause, sine, pause.
    static double stepDuration(double frequency)
    {
        return kLeadS + sineDuration(frequency) + kTailS;
    }
    /// Length of the whole sweep, the settling pause included.
    double duration() const;
};

/// The frequency response at one frequency. Empty when the step's data do not allow
/// it, e.g. a stream that went quiet.
struct FreqRespPoint
{
    double frequency = 0.0;
    std::optional<double> amplitudeRatio;
    /// rad, in (-2*pi, 0] (REQ-FR-05).
    std::optional<double> phase;
};

/// What one FreqRespSession runs: a single sweep for Frequency Response, one sweep per
/// (Kp, Kd) pair for Bandwidth, run in order.
struct FreqRespPlan
{
    std::vector<FreqRespSpec> sweeps;
    /// A sweep ends at the first frequency whose amplitude ratio drops below the -3 dB
    /// level, and the next sweep starts (REQ-BW-02). Every sweep starts afresh
    /// (REQ-BW-04).
    bool stopBelowBandwidth = false;
    /// Whether the recordings of the steps are kept once they have been analysed.
    /// Bandwidth keeps the points only (REQ-BW-12).
    bool keepSamples = true;

    /// Length of every sweep run to its last frequency; an upper bound when sweeps may
    /// end early.
    double duration() const;
    /// The number of steps of every sweep together.
    int totalSteps() const;
};

/// One step of a sweep: the recording of its sine and what was measured from it.
struct FreqRespStep
{
    int sweep = 0; ///< index into FreqRespPlan::sweeps
    int index = 0; ///< index into the sweep's frequencies
    double frequency = 0.0;
    /// t from the start of the step, pauses included. Empty once analysed when the plan
    /// does not keep samples.
    TestSamples samples;
    FreqRespPoint point;
    /// The step was cut short; its point is not part of the response.
    bool partial = false;
};

namespace freq_response {

/// The frequencies from `first` to `last` in steps of `step`:
/// int((last - first) / step) + 1 of them (REQ-FR-01). Empty for a step that is not
/// positive or a last frequency below the first.
std::vector<double> frequencies(double first, double last, double step);

/// The reference `t` seconds into the step at `frequency`: zero during both pauses,
/// amplitude * sin(2*pi*f*(t - kLeadS)) with its derivative in between.
test_recording::Reference reference(double amplitude, double frequency, double t);

} // namespace freq_response

Q_DECLARE_METATYPE(FreqRespSpec)
Q_DECLARE_METATYPE(FreqRespPoint)

#endif // CONTROL_FREQ_RESPONSE_H
