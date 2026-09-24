#ifndef CONTROL_TRAJ_RESPONSE_H
#define CONTROL_TRAJ_RESPONSE_H

#include "app_types.h"
#include "control/test_recording.h"
#include "control/trajectory.h"

#include <QMetaType>
#include <QtGlobal>

/// What one Trajectory Response run drives, in drive-native units: the amplitude is
/// in rad, rad/s or as MIT.torq takes it, depending on `ref`.
struct TrajRespSpec
{
    /// Zero set-point held before and after the signal, as in step_response.py.
    static constexpr double kIdleS = 0.5;

    RefValue ref = RefValue::Position;
    TrajForm form = TrajForm::Square;
    double amplitude = 0.0;
    double frequency = 1.0; ///< Hz
    int nPeriods = 1;
    double kp = 0.0; ///< position gain; zero unless a position mode is selected
    double kd = 0.0; ///< velocity gain; zero in torque mode

    double period() const { return 1.0 / frequency; }
    /// Length of the signal itself, without the pauses.
    double signalDuration() const { return nPeriods / frequency; }
    /// Length of the whole recording: pause, signal, pause.
    double duration() const { return signalDuration() + 2.0 * kIdleS; }
};

/// The torque constant and current-loop gains a Trajectory Response run applies to
/// the drive before it starts (REQ-TR-02, REQ-TR-03). They reach the drive only as
/// register writes: MIT carries no current-loop gains.
struct TrajRespRegisters
{
    double kt = 0.0;
    double iKp = 0.0;
    double iKi = 0.0;
    double iKd = 0.0;
};

/// The 1 kHz recording of a run; the row layout is shared with the other tests.
using TrajRespSample = TestSample;
using TrajRespSamples = TestSamples;

namespace traj_response {

using test_recording::Reference;

/// The reference of REQ-TR-04: zero during both pauses, the selected waveform in
/// between. Unlike the prototype, the triangle's derivative is taken as zero at the
/// vertices, where its formula divides by zero (REQ-TR-05).
Reference reference(const TrajRespSpec &spec, double t);

/// The MIT command for a reference value, per the Reference Value table (REQ-TEST-13).
/// The torque reference goes into MIT.torq unscaled, exactly as Live Test sends it,
/// and the position reference is absolute: the prototype's sign inversion is not
/// carried over (REQ-TR-06).
TrajectoryOutput command(const TrajRespSpec &spec, const Reference &reference);

/// Whole periods of the signal completed at `t`, from 0 to nPeriods.
int completedPeriods(const TrajRespSpec &spec, double t);

using test_recording::fillState;
using test_recording::kNoStateTime;

} // namespace traj_response

Q_DECLARE_METATYPE(TrajRespSpec)

#endif // CONTROL_TRAJ_RESPONSE_H
