#include "control/traj_response.h"

#include "core/units.h"

#include <algorithm>
#include <cmath>

namespace traj_response {

Reference reference(const TrajRespSpec &spec, double t)
{
    Reference out;
    if (t < TrajRespSpec::kIdleS || t > spec.duration() - TrajRespSpec::kIdleS)
        return out;

    const double a = spec.amplitude;
    const double f = spec.frequency;
    const double tau = t - TrajRespSpec::kIdleS;
    const double w = 2.0 * units::kPi * f;

    switch (spec.form) {
    case TrajForm::Square: {
        const double s = std::sin(w * tau);
        out.value = s > 0.0 ? a : (s < 0.0 ? -a : 0.0);
        break;
    }
    case TrajForm::Sine:
        out.value = a * std::sin(w * tau);
        out.derivative = a * w * std::cos(w * tau);
        break;
    case TrajForm::Triangle: {
        const double c = std::cos(w * tau - units::kPi / 2.0);
        out.value = a - (2.0 * a / units::kPi) * std::acos(std::clamp(c, -1.0, 1.0));
        const double denominator = 1.0 - c * c;
        // At the vertices the slope flips and the formula divides by zero.
        if (std::abs(denominator) >= 1e-9) {
            out.derivative =
                    -4.0 * a * f * std::sin(w * tau - units::kPi / 2.0) / std::sqrt(denominator);
        }
        break;
    }
    }
    return out;
}

TrajectoryOutput command(const TrajRespSpec &spec, const Reference &reference)
{
    TrajectoryOutput out;
    switch (spec.ref) {
    case RefValue::Position:
        out.position = reference.value;
        out.positionGain = spec.kp;
        out.velocityGain = spec.kd;
        out.positionCommanded = true;
        break;
    case RefValue::PositionVelocity:
        out.position = reference.value;
        out.velocity = reference.derivative;
        out.positionGain = spec.kp;
        out.velocityGain = spec.kd;
        out.positionCommanded = true;
        out.velocityCommanded = true;
        break;
    case RefValue::Velocity:
        out.velocity = reference.value;
        out.velocityGain = spec.kd;
        out.velocityCommanded = true;
        break;
    case RefValue::Torque:
        out.torque = reference.value;
        out.torqueCommanded = true;
        break;
    }
    return out;
}

int completedPeriods(const TrajRespSpec &spec, double t)
{
    const double elapsed = t - TrajRespSpec::kIdleS;
    if (elapsed <= 0.0)
        return 0;
    const int done = static_cast<int>(std::floor(elapsed * spec.frequency + 1e-9));
    return std::clamp(done, 0, spec.nPeriods);
}

} // namespace traj_response
