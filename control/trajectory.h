#ifndef CONTROL_TRAJECTORY_H
#define CONTROL_TRAJECTORY_H

#include <QMetaType>
#include <QVector>
#include <QtGlobal>

/// Shape of the Live Test set-point. Step writes the MIT fields directly; the other
/// three drive one quantity with a periodic waveform. The numeric values are the index
/// of the MitTrajectoryGroupBox radio button, which is what the config stores.
enum class LiveForm { Step = 0, Sin = 1, Meander = 2, Triangle = 3 };

/// The quantity a periodic Live Test waveform drives; the other two stay at zero.
enum class MitChannel { Position, Velocity, Torque };

/// Everything the generator needs to produce one MIT command, in drive-native units
/// (rad, rad/s, N*m). The whole struct is swapped under a mutex on every edit, which
/// is what lets the user change shape, targets and gains while the drive keeps moving.
struct TrajectoryParams
{
    LiveForm form = LiveForm::Step;

    // --- Step: one field per MIT field ---
    double stepPosition = 0.0;
    double stepVelocity = 0.0;
    double stepTorque = 0.0;
    double stepPositionGain = 0.0;
    double stepVelocityGain = 0.0;

    // --- periodic waveforms ---
    MitChannel channel = MitChannel::Position;
    /// Position only: also send the analytic derivative of the position waveform as
    /// the velocity target ("+derivative").
    bool sendDerivative = false;
    double amplitude = 0.0;
    double frequency = 1.0;
    double positionGain = 0.0;
    double velocityGain = 0.0;
};

/// One MIT command, plus what the plot needs to draw its set-point.
struct TrajectoryOutput
{
    double position = 0.0;
    double velocity = 0.0;
    double torque = 0.0;
    double positionGain = 0.0;
    double velocityGain = 0.0;

    /// Which of the three targets the user is actually commanding. A target that is
    /// merely left at zero is not drawn as a reference line: it would look like a
    /// set-point the drive fails to follow.
    bool positionCommanded = false;
    bool velocityCommanded = false;
    bool torqueCommanded = false;

    /// Host steady clock, in microseconds, at the moment the command was produced.
    /// Monotonic rather than wall time: the plot maps it onto its own monotonic clock,
    /// and a wall clock slewed by NTP would drift away from it.
    qint64 t_us = 0;
};

/// Every command of one reporting interval, oldest first. The plot gets all of them,
/// not a subsample: a subsampled reference turns into a polygon at a few hertz.
using TrajectoryBatch = QVector<TrajectoryOutput>;

Q_DECLARE_METATYPE(TrajectoryParams)
Q_DECLARE_METATYPE(TrajectoryOutput)
Q_DECLARE_METATYPE(TrajectoryBatch)

/// The part of the waveform the generator carries between commands.
struct TrajectoryState
{
    /// Position inside the period, in cycles, kept in [0, 1).
    double phase = 0.0;
    /// Amplitude actually in use, slewing towards TrajectoryParams::amplitude.
    double amplitude = 0.0;
    /// Frequency actually in use, slewing towards TrajectoryParams::frequency.
    double frequency = 0.0;
};

namespace Trajectory {

/// Waveform value of a periodic form for the given state; zero for Step.
double value(const TrajectoryParams &params, const TrajectoryState &state);

/// Analytic time derivative of value(), used for "+derivative".
double derivative(const TrajectoryParams &params, const TrajectoryState &state);

/// Builds the full command for the given state.
TrajectoryOutput evaluate(const TrajectoryParams &params, const TrajectoryState &state);

} // namespace Trajectory

/// Produces the reference trajectory one command at a time, continuously.
///
/// Ported from VBDriveWizard. The phase is integrated rather than recomputed from the
/// elapsed time, and amplitude and frequency slew towards the requested values, so
/// editing either never moves the set-point in a single step.
///
/// On top of that, a change of shape (Step <-> a waveform, or the driven quantity) is
/// cross-faded: for a short time the command is a smooth blend from the last command
/// of the old shape to the new one, so switching shapes on a running drive never asks
/// it to follow a jump.
class TrajectoryGenerator
{
public:
    /// How long a change of shape is blended over, in seconds.
    static constexpr double kBlendS = 0.3;

    /// Advances the state by `dt` seconds and returns the command for the new instant.
    /// The first call adopts the requested amplitude and frequency directly - there is
    /// nothing yet to move away from.
    TrajectoryOutput step(const TrajectoryParams &params, double dt);

    const TrajectoryState &state() const { return m_state; }

private:
    TrajectoryState m_state;
    bool m_primed = false;

    /// Shape of the previous command, to notice a change.
    LiveForm m_lastForm = LiveForm::Step;
    MitChannel m_lastChannel = MitChannel::Position;
    bool m_lastDerivative = false;
    TrajectoryOutput m_lastOutput;

    /// Command the blend starts from, and how far into the blend we are.
    TrajectoryOutput m_blendFrom;
    double m_blendElapsed = kBlendS;
};

#endif // CONTROL_TRAJECTORY_H
