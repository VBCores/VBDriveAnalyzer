#ifndef CONTROL_GET_KT_H
#define CONTROL_GET_KT_H

#include "control/test_recording.h"
#include "control/trajectory.h"

#include <QMetaType>

#include <vector>

/// What one Get k_t run drives. Every step of the current runs the same cycle
/// (REQ-KT-04): a pause, the current forward, the current backward, a pause - the
/// square wave of get_kt.py at 1 Hz, with the pauses of the prototype.
///
/// The drive's kt register holds 1.0 for the whole run, so MIT.torq = current * gear
/// asks for exactly that current, and State.torq / gear reads it back.
struct GetKtSpec
{
    static constexpr double kIdleS = 0.5;     ///< zero current before and after each step
    static constexpr double kHalfWaveS = 0.5; ///< each direction of a step
    /// The part of each half-wave that is averaged: its last fifth (REQ-KT-05).
    static constexpr double kWindowFraction = 0.2;
    /// The kt register value the run works with.
    static constexpr double kRunKt = 1.0;

    /// The currents of the steps, A, in the order they are run.
    std::vector<double> currents;
    /// From the gear register; MIT.torq is current * gear.
    double gear = 1.0;

    /// The first, last and step current the panel asked for, as params.yaml records
    /// them.
    double firstCurrent = 0.0;
    double lastCurrent = 0.0;
    double stepCurrent = 0.0;

    static constexpr double stepDuration() { return 2.0 * (kIdleS + kHalfWaveS); }
    int stepCount() const { return static_cast<int>(currents.size()); }
    /// Length of the whole run.
    double duration() const { return stepCount() * stepDuration(); }
};

namespace get_kt {

/// The currents from `first` to `last` in steps of `step`: int((last - first) / step) + 1
/// of them, as get_kt.py counts them. Empty for a step that is not positive, a first
/// current that is not positive or a last current below the first.
std::vector<double> currents(double first, double last, double step);

/// The step running `t` seconds into the recording, from 0; stepCount() once the run
/// is over.
int stepAt(const GetKtSpec &spec, double t);

/// The current set-point `t` seconds into the recording, A: zero during the pauses,
/// +I in the first half-wave of the step and -I in the second.
double currentRef(const GetKtSpec &spec, double t);

/// The MIT command for a current: torq = current * gear, no position or velocity gain.
TrajectoryOutput command(const GetKtSpec &spec, double current);

/// The start and end, seconds from the start of a step, of the averaging window of its
/// forward (`forward` true) or backward half-wave.
double windowStart(bool forward);
double windowEnd(bool forward);

} // namespace get_kt

Q_DECLARE_METATYPE(GetKtSpec)

#endif // CONTROL_GET_KT_H
