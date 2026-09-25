#ifndef CONTROL_BANDWIDTH_H
#define CONTROL_BANDWIDTH_H

#include "app_types.h"
#include "control/freq_response.h"

#include <QtGlobal>

#include <vector>

/// What one Bandwidth test drives, in drive-native units: the frequency response of
/// every (Kp, Kd) pair of a grid, taken the way Frequency Response takes it
/// (REQ-BW-01). Kp is the outer loop, Kd the inner one. A velocity reference uses no
/// position gain, so its grid has the single Kp of zero, as bandwidth_velocity.py runs.
struct BandwidthSpec
{
    RefValue ref = RefValue::PositionVelocity;
    double amplitude = 0.0;
    /// The frequencies swept for every pair, Hz.
    std::vector<double> frequencies;
    /// The gains of the grid, in the order they are run.
    std::vector<double> kps;
    std::vector<double> kds;

    /// What the panel asked for, as params.yaml records it; the Kp range is zero for
    /// a velocity reference.
    double firstFreq = 0.0;
    double lastFreq = 0.0;
    double stepFreq = 0.0;
    double firstKp = 0.0;
    double lastKp = 0.0;
    double stepKp = 0.0;
    double firstKd = 0.0;
    double lastKd = 0.0;
    double stepKd = 0.0;

    /// The most pairs a test may have. A grid typed with a fine step can otherwise
    /// ask for billions of runs, which would not even fit in memory as a plan.
    static constexpr qint64 kMaxPairs = 10000;

    qint64 pairCount() const { return static_cast<qint64>(kps.size()) * kds.size(); }
    /// Length of the test with every pair swept to its last frequency; an upper bound,
    /// since a pair ends at its bandwidth (REQ-BW-05).
    double duration() const;
    /// One sweep per pair, Kp outer and Kd inner; each ends below the -3 dB level
    /// (REQ-BW-02) and keeps no recordings (REQ-BW-12). Only for a grid within
    /// kMaxPairs.
    FreqRespPlan plan() const;
};

namespace bandwidth {

/// The gains from `first` to `last` in steps of `step`: int((last - first) / step) + 1
/// of them (REQ-BW-01), rounded to nine decimals so that 0.1 + 2 * 0.1 is 0.3 and the
/// files named after them stay readable. Empty for a step that is not positive, a
/// negative first gain or a last gain below the first.
std::vector<double> gainValues(double first, double last, double step);

} // namespace bandwidth

#endif // CONTROL_BANDWIDTH_H
