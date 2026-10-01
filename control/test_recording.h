#ifndef CONTROL_TEST_RECORDING_H
#define CONTROL_TEST_RECORDING_H

#include "app_types.h"
#include "control/trajectory.h"

#include <QtGlobal>

#include <limits>
#include <vector>

/// One row of a 1 kHz test recording: the command sent in that cycle and the latest
/// drive state and status seen by it. Quantities not known yet are NaN. Shared by
/// every automated test that drives the actuator from its own loop.
struct TestSample
{
    static constexpr double kNaN = std::numeric_limits<double>::quiet_NaN();

    double t = 0.0; ///< seconds since the start of the recording
    double positionRef = 0.0;
    double velocityRef = 0.0;
    double torqueRef = 0.0;
    double position = kNaN;
    double velocity = kNaN;
    double torque = kNaN;
    double torqueDyno = kNaN;  ///< DYN-200, through the testbench board
    double temperature = kNaN; ///< temp_stator, degrees Celsius, held between polls
    double busVoltage = kNaN;  ///< held between polls
    double busCurrent = kNaN;  ///< held between polls; recorded by Get k_t only
};

using TestSamples = std::vector<TestSample>;

namespace test_recording {

/// A reference value and its time derivative at one instant.
struct Reference
{
    double value = 0.0;
    double derivative = 0.0;
};

/// The MIT command for a reference value, per the Reference Value table (REQ-TEST-13):
/// both position modes send the position gain `kp`, every mode but torque the velocity
/// gain `kd`. The torque reference goes into MIT.torq unscaled, exactly as Live Test
/// sends it, and the position reference is absolute.
TrajectoryOutput command(RefValue ref, double kp, double kd, const Reference &reference);

/// The quantity a Reference Value drives, as measured in a row: position in both
/// position modes, velocity and torque otherwise.
double measured(RefValue ref, const TestSample &sample);
/// The reference of that quantity sent in the row.
double commanded(RefValue ref, const TestSample &sample);

/// Marks a row that saw no State sample at all in fillState().
inline constexpr qint64 kNoStateTime = std::numeric_limits<qint64>::min();

/// Fills position, velocity and torque of every row from `stream`, each State sample
/// the drive sent during the recording, taken at the instant of the row.
///
/// The rows are on the host clock and the stream on the drive's, which runs about
/// 900 ppm off and wraps at 2^32 us. `seenUs[i]` is the drive timestamp of the newest
/// sample row i could read when it was recorded (kNoStateTime for none): the rate
/// between the clocks is fitted to those pairs, and the offset is the smallest
/// delivery delay among them, since delivery never runs ahead of sampling. State
/// between two samples is interpolated; where the stream has a gap longer than a few
/// milliseconds the row is left NaN rather than bridged.
///
/// Returns false and leaves the rows as they are when there is nothing to align.
bool fillState(TestSamples &samples, const std::vector<qint64> &seenUs,
               const TelemetryBatch &stream);

/// Fills torqueDyno of every row from `stream`, the DYN-200 readings that arrived
/// during the recording. Both are on the host's steady clock: row i was recorded
/// `samples[i].t` seconds after `startUs`, and each reading is stamped at arrival.
/// Readings are interpolated; a row further than about a tenth of a second from any
/// reading - the board stopped sending - is left NaN.
///
/// Returns true when every row got a value.
bool fillBench(TestSamples &samples, qint64 startUs, const BenchBatch &stream);

} // namespace test_recording

#endif // CONTROL_TEST_RECORDING_H
