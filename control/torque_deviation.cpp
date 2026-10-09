#include "control/torque_deviation.h"

#include "control/get_kt.h"

#include <algorithm>
#include <cmath>

namespace torque_dev {

std::vector<double> torques(double first, double last, double step)
{
    return get_kt::currents(first, last, step);
}

int stepAt(const TorqueDevSpec &spec, double t)
{
    if (t <= 0.0)
        return 0;
    const int step = static_cast<int>(std::floor(t / TorqueDevSpec::stepDuration()));
    return std::clamp(step, 0, spec.stepCount());
}

double torqueRef(const TorqueDevSpec &spec, double t)
{
    const int step = stepAt(spec, t);
    if (step >= spec.stepCount())
        return 0.0;
    const double local = t - step * TorqueDevSpec::stepDuration() - TorqueDevSpec::kIdleS;
    if (local < 0.0)
        return 0.0;
    const int halfWave = static_cast<int>(std::floor(local / TorqueDevSpec::kHalfWaveS));
    if (halfWave >= TorqueDevSpec::kHalfWaves)
        return 0.0;
    const double torque = spec.torques[static_cast<size_t>(step)];
    return halfWave % 2 == 0 ? torque : -torque;
}

TrajectoryOutput command(double torque)
{
    TrajectoryOutput out;
    out.torque = torque;
    out.torqueCommanded = true;
    return out;
}

double windowStart(bool forward)
{
    return forward ? TorqueDevSpec::kForwardWindowStartS : TorqueDevSpec::kBackwardWindowStartS;
}

double windowEnd(bool forward)
{
    return forward ? TorqueDevSpec::kForwardWindowEndS : TorqueDevSpec::kBackwardWindowEndS;
}

} // namespace torque_dev
