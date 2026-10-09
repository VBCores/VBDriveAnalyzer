#ifndef CONTROL_TORQUE_DEVIATION_H
#define CONTROL_TORQUE_DEVIATION_H

#include "control/test_recording.h"
#include "control/trajectory.h"

#include <QMetaType>

#include <vector>

/// What one Torque Deviation run drives. Every step of the torque runs the same cycle:
/// a pause, one period of a 1 Hz square wave - forward, then backward - and a pause.
///
/// The torque goes to MIT.torq as it is; the drive turns it into current with the kt
/// it holds, which the run leaves alone. What the test shows is how far the DYN-200
/// torque is from the one commanded.
struct TorqueDevSpec
{
    static constexpr double kIdleS = 0.5;     ///< zero torque before and after each step
    static constexpr double kHalfWaveS = 0.5; ///< each half-wave of the square wave
    static constexpr int kHalfWaves = 2;      ///< forward, backward
    /// The averaged parts of each step, seconds from its start: 0.20 to 0.05 s before
    /// the end of the forward and of the backward half-wave, as deviation.py places
    /// its backward window.
    static constexpr double kBackwardWindowStartS = 1.30;
    static constexpr double kBackwardWindowEndS = 1.45;
    static constexpr double kForwardWindowStartS = 0.80;
    static constexpr double kForwardWindowEndS = 0.95;

    /// The torques of the steps, N*m, in the order they are run.
    std::vector<double> torques;

    /// The first, last and step torque the panel asked for, as params.yaml records
    /// them.
    double firstTorque = 0.0;
    double lastTorque = 0.0;
    double stepTorque = 0.0;

    static constexpr double stepDuration() { return 2.0 * kIdleS + kHalfWaves * kHalfWaveS; }
    int stepCount() const { return static_cast<int>(torques.size()); }
    /// Length of the whole run.
    double duration() const { return stepCount() * stepDuration(); }
};

namespace torque_dev {

/// The torques from `first` to `last` in steps of `step`, counted as get_kt::currents()
/// counts the currents.
std::vector<double> torques(double first, double last, double step);

/// The step running `t` seconds into the recording, from 0; stepCount() once the run
/// is over.
int stepAt(const TorqueDevSpec &spec, double t);

/// The torque set-point `t` seconds into the recording, N*m: zero during the pauses,
/// +T in the first half-wave of the step and -T in the second.
double torqueRef(const TorqueDevSpec &spec, double t);

/// The MIT command for a torque: torq = torque, no position or velocity gain.
TrajectoryOutput command(double torque);

/// The start and end, seconds from the start of a step, of the averaging window of its
/// forward (`forward` true) or backward direction.
double windowStart(bool forward);
double windowEnd(bool forward);

} // namespace torque_dev

Q_DECLARE_METATYPE(TorqueDevSpec)

#endif // CONTROL_TORQUE_DEVIATION_H
