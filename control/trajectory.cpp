#include "control/trajectory.h"

#include "core/units.h"

#include <algorithm>
#include <cmath>

namespace {

/// Time constant of the first-order slew applied to amplitude and frequency. Short
/// enough that an edit still feels immediate, long enough that the step it replaces is
/// spread over hundreds of commands at the MIT rate.
constexpr double kSlewTau = 0.15;

/// Wraps an accumulated phase into [0, 1).
double wrapPhase(double phase)
{
    phase = std::fmod(phase, 1.0);
    if (phase < 0.0)
        phase += 1.0;
    return phase;
}

/// Unit triangle wave: 0 at phase 0, +1 at 0.25, 0 at 0.5, -1 at 0.75.
double unitTriangle(double phase)
{
    if (phase < 0.25)
        return 4.0 * phase;
    if (phase < 0.75)
        return 2.0 - 4.0 * phase;
    return 4.0 * phase - 4.0;
}

/// Moves `current` towards `target` by one step of a first-order lag, and snaps onto
/// the target once the remainder stops mattering, so the value settles exactly.
void slew(double &current, double target, double dt)
{
    const double remaining = target - current;
    const double epsilon = 1e-9 * std::max(1.0, std::abs(target));
    if (std::abs(remaining) <= epsilon || dt <= 0.0) {
        current = target;
        return;
    }
    current += remaining * (1.0 - std::exp(-dt / kSlewTau));
}

double mix(double from, double to, double weight)
{
    return from + (to - from) * weight;
}

} // namespace

double Trajectory::value(const TrajectoryParams &params, const TrajectoryState &state)
{
    switch (params.form) {
    case LiveForm::Step:
        return 0.0;
    case LiveForm::Sin:
        return state.amplitude * std::sin(2.0 * units::kPi * state.phase);
    case LiveForm::Meander:
        return state.phase < 0.5 ? state.amplitude : -state.amplitude;
    case LiveForm::Triangle:
        return state.amplitude * unitTriangle(state.phase);
    }
    return 0.0;
}

double Trajectory::derivative(const TrajectoryParams &params, const TrajectoryState &state)
{
    switch (params.form) {
    case LiveForm::Step:
        return 0.0;
    case LiveForm::Sin:
        return state.amplitude * 2.0 * units::kPi * state.frequency
                * std::cos(2.0 * units::kPi * state.phase);
    case LiveForm::Meander:
        // A square wave is piecewise constant; its derivative is zero except at the
        // edges, where it is an impulse that cannot be commanded.
        return 0.0;
    case LiveForm::Triangle: {
        const double slope = (state.phase < 0.25 || state.phase >= 0.75) ? 4.0 : -4.0;
        return state.amplitude * slope * state.frequency;
    }
    }
    return 0.0;
}

TrajectoryOutput Trajectory::evaluate(const TrajectoryParams &params,
                                      const TrajectoryState &state)
{
    TrajectoryOutput out;

    if (params.form == LiveForm::Step) {
        out.position = params.stepPosition;
        out.velocity = params.stepVelocity;
        out.torque = params.stepTorque;
        out.positionGain = params.stepPositionGain;
        out.velocityGain = params.stepVelocityGain;
        // Every field of a Step command is a target the user typed in.
        out.positionCommanded = true;
        out.velocityCommanded = true;
        out.torqueCommanded = true;
        return out;
    }

    out.positionGain = params.positionGain;
    out.velocityGain = params.velocityGain;
    const double primary = value(params, state);

    switch (params.channel) {
    case MitChannel::Position:
        out.position = primary;
        out.positionCommanded = true;
        // Feeding the analytic derivative as the velocity target keeps the velocity
        // term of the MIT law consistent with the position trajectory.
        if (params.sendDerivative) {
            out.velocity = derivative(params, state);
            out.velocityCommanded = true;
        }
        break;
    case MitChannel::Velocity:
        out.velocity = primary;
        out.velocityCommanded = true;
        break;
    case MitChannel::Torque:
        out.torque = primary;
        out.torqueCommanded = true;
        break;
    }
    return out;
}

TrajectoryOutput TrajectoryGenerator::step(const TrajectoryParams &params, double dt)
{
    if (!m_primed) {
        m_state.amplitude = params.amplitude;
        m_state.frequency = params.frequency;
    } else {
        slew(m_state.amplitude, params.amplitude, dt);
        slew(m_state.frequency, std::max(0.0, params.frequency), dt);
    }

    // Integrating keeps the phase where it was when the frequency changed; a zero
    // frequency simply holds the current point of the waveform.
    if (dt > 0.0)
        m_state.phase = wrapPhase(m_state.phase + m_state.frequency * dt);

    // For Step the driven quantity and "+derivative" do not exist, so toggling them on
    // the other page must not start a blend.
    const bool step = params.form == LiveForm::Step;
    const bool shapeChanged = m_primed
            && (params.form != m_lastForm
                || (!step && (params.channel != m_lastChannel
                              || params.sendDerivative != m_lastDerivative)));
    if (shapeChanged) {
        // Blending from the last command actually sent, not from the old shape's own
        // curve, also covers a second change arriving in the middle of a blend.
        m_blendFrom = m_lastOutput;
        m_blendElapsed = 0.0;
        // A waveform entered from Step starts at its zero crossing rather than at
        // whatever phase it was left at.
        if (m_lastForm == LiveForm::Step)
            m_state.phase = 0.0;
    } else if (m_blendElapsed < kBlendS) {
        m_blendElapsed += std::max(0.0, dt);
    }
    m_lastForm = params.form;
    m_lastChannel = params.channel;
    m_lastDerivative = params.sendDerivative;
    m_primed = true;

    TrajectoryOutput out = Trajectory::evaluate(params, m_state);
    if (m_blendElapsed < kBlendS) {
        // Smoothstep: zero slope at both ends, so the blend adds no kink of its own.
        const double x = std::clamp(m_blendElapsed / kBlendS, 0.0, 1.0);
        const double w = x * x * (3.0 - 2.0 * x);
        out.position = mix(m_blendFrom.position, out.position, w);
        out.velocity = mix(m_blendFrom.velocity, out.velocity, w);
        out.torque = mix(m_blendFrom.torque, out.torque, w);
        out.positionGain = mix(m_blendFrom.positionGain, out.positionGain, w);
        out.velocityGain = mix(m_blendFrom.velocityGain, out.velocityGain, w);
    }
    m_lastOutput = out;
    return out;
}
