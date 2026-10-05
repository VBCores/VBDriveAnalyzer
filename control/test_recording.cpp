#include "control/test_recording.h"

#include <algorithm>
#include <cmath>

namespace test_recording {

namespace {

/// State samples further apart than this are a gap in the stream, not something to
/// interpolate over. The drive pauses for up to ~10 ms while it follows MIT commands.
constexpr double kMaxGapS = 0.015;

/// The drive's clock is mapped onto the host's one stretch of this length at a time,
/// which keeps the drift between two stretches under a row.
constexpr qint64 kAnchorBlockUs = 100'000;

/// The drive's microsecond counter wraps at 32 bits, about every 71.6 minutes.
constexpr qint64 kDriveClockWrapUs = qint64(1) << 32;

/// A drive timestamp paired with the smallest delivery delay seen around it.
struct Anchor
{
    qint64 driveUs = 0;
    qint64 delayUs = 0; ///< host_us minus drive time
};

} // namespace

TrajectoryOutput command(RefValue ref, double kp, double kd, const Reference &reference)
{
    TrajectoryOutput out;
    switch (ref) {
    case RefValue::Position:
        out.position = reference.value;
        out.positionGain = kp;
        out.velocityGain = kd;
        out.positionCommanded = true;
        break;
    case RefValue::PositionVelocity:
        out.position = reference.value;
        out.velocity = reference.derivative;
        out.positionGain = kp;
        out.velocityGain = kd;
        out.positionCommanded = true;
        out.velocityCommanded = true;
        break;
    case RefValue::Velocity:
        out.velocity = reference.value;
        out.velocityGain = kd;
        out.velocityCommanded = true;
        break;
    case RefValue::Torque:
        out.torque = reference.value;
        out.torqueCommanded = true;
        break;
    }
    return out;
}

double measured(RefValue ref, const TestSample &sample)
{
    switch (ref) {
    case RefValue::Position:
    case RefValue::PositionVelocity:
        return sample.position;
    case RefValue::Velocity:
        return sample.velocity;
    case RefValue::Torque:
        return sample.torque;
    }
    return sample.position;
}

double commanded(RefValue ref, const TestSample &sample)
{
    switch (ref) {
    case RefValue::Position:
    case RefValue::PositionVelocity:
        return sample.positionRef;
    case RefValue::Velocity:
        return sample.velocityRef;
    case RefValue::Torque:
        return sample.torqueRef;
    }
    return sample.positionRef;
}

bool fillState(TestSamples &samples, qint64 startUs, const TelemetryBatch &stream)
{
    // The drive's clock, unwrapped and strictly increasing: a repeated or late sample
    // adds nothing to interpolate from.
    std::vector<qint64> drive;
    std::vector<const TelemetrySample *> received;
    drive.reserve(static_cast<size_t>(stream.size()));
    received.reserve(static_cast<size_t>(stream.size()));
    qint64 wrapUs = 0;
    for (const TelemetrySample &sample : stream) {
        if (sample.host_us == 0)
            continue;
        qint64 t = sample.t_us + wrapUs;
        if (!drive.empty() && drive.back() - t > kDriveClockWrapUs / 2) {
            wrapUs += kDriveClockWrapUs;
            t += kDriveClockWrapUs;
        }
        if (!drive.empty() && t <= drive.back())
            continue;
        drive.push_back(t);
        received.push_back(&sample);
    }
    if (samples.empty() || drive.empty())
        return false;

    // The samples are spaced by the drive's clock: behind the CAN gateway they reach
    // the host in bursts, and the kernel stamps a whole burst within microseconds
    // however far apart its samples were taken. That clock runs fast, and unevenly,
    // while the drive follows MIT commands, so it is mapped onto the host's by the
    // smallest delivery delay of each stretch: delivery never comes before sampling,
    // and the least delayed sample is the one stamped closest to its instant. Between
    // stretches the delay is interpolated, which takes the drift out.
    std::vector<Anchor> anchors;
    qint64 block = -1;
    for (size_t i = 0; i < drive.size(); ++i) {
        const Anchor here{drive[i], received[i]->host_us - drive[i]};
        const qint64 hereBlock = (drive[i] - drive.front()) / kAnchorBlockUs;
        if (hereBlock != block) {
            anchors.push_back(here);
            block = hereBlock;
        } else if (here.delayUs < anchors.back().delayUs) {
            anchors.back() = here;
        }
    }

    // The stream in seconds since startUs on the host's clock, strictly increasing.
    std::vector<double> d;
    std::vector<const TelemetrySample *> state;
    d.reserve(drive.size());
    state.reserve(drive.size());
    size_t k = 0;
    for (size_t i = 0; i < drive.size(); ++i) {
        while (k + 1 < anchors.size() && anchors[k + 1].driveUs <= drive[i])
            ++k;
        const Anchor &lo = anchors[k];
        double delayStepUs = 0.0; // beyond the delay of `lo`
        if (k + 1 < anchors.size() && drive[i] > lo.driveUs) {
            const Anchor &hi = anchors[k + 1];
            delayStepUs = static_cast<double>(hi.delayUs - lo.delayUs)
                    * static_cast<double>(drive[i] - lo.driveUs)
                    / static_cast<double>(hi.driveUs - lo.driveUs);
        }
        const double seconds =
                (static_cast<double>(drive[i] + lo.delayUs - startUs) + delayStepUs) * 1e-6;
        if (!d.empty() && seconds <= d.back())
            continue;
        d.push_back(seconds);
        state.push_back(received[i]);
    }
    if (samples.empty() || d.empty())
        return false;

    const size_t n = d.size();
    size_t j = 0;
    for (TestSample &row : samples) {
        const double q = row.t;
        while (j + 1 < n && d[j + 1] <= q)
            ++j;

        const TelemetrySample *lo = nullptr;
        const TelemetrySample *hi = nullptr;
        double alpha = 0.0;
        if (q < d.front()) {
            if (d.front() - q <= kMaxGapS)
                lo = hi = state.front();
        } else if (j + 1 >= n) {
            if (q - d.back() <= kMaxGapS)
                lo = hi = state.back();
        } else if (d[j + 1] - d[j] <= kMaxGapS) {
            lo = state[j];
            hi = state[j + 1];
            alpha = (q - d[j]) / (d[j + 1] - d[j]);
        }
        if (!lo) {
            row.position = TestSample::kNaN;
            row.velocity = TestSample::kNaN;
            row.torque = TestSample::kNaN;
            continue;
        }
        row.position = lo->position + (hi->position - lo->position) * alpha;
        row.velocity = lo->velocity + (hi->velocity - lo->velocity) * alpha;
        row.torque = lo->torque + (hi->torque - lo->torque) * alpha;
    }
    return true;
}

bool fillBench(TestSamples &samples, qint64 startUs, const BenchBatch &stream)
{
    // The board's rate is its own and arrival is bursty behind the gateway, so a gap
    // is only called one when it is far longer than either.
    constexpr double kMaxBenchGapS = 0.100;

    bool complete = !samples.empty();
    if (stream.isEmpty()) {
        for (TestSample &row : samples)
            row.torqueDyno = TestSample::kNaN;
        return false;
    }

    std::vector<double> times;
    times.reserve(static_cast<size_t>(stream.size()));
    for (const BenchSample &sample : stream)
        times.push_back(static_cast<double>(sample.t_us - startUs) * 1e-6);

    for (TestSample &row : samples) {
        const double q = row.t;
        const auto after = std::lower_bound(times.cbegin(), times.cend(), q);
        const auto j = static_cast<int>(after - times.cbegin());
        double value = TestSample::kNaN;
        // A reading at the very instant of the row is taken as it is, even next to a gap.
        constexpr double kSameInstantS = 1e-9;
        if (after != times.cend() && *after - q <= kSameInstantS) {
            value = stream.at(j).torque;
        } else if (j > 0 && q - times[static_cast<size_t>(j - 1)] <= kSameInstantS) {
            value = stream.at(j - 1).torque;
        } else if (j == 0) {
            if (times.front() - q <= kMaxBenchGapS)
                value = stream.first().torque;
        } else if (j == static_cast<int>(times.size())) {
            if (q - times.back() <= kMaxBenchGapS)
                value = stream.last().torque;
        } else {
            const double lo = times[static_cast<size_t>(j - 1)];
            const double hi = times[static_cast<size_t>(j)];
            if (hi - lo <= kMaxBenchGapS) {
                const double alpha = hi > lo ? (q - lo) / (hi - lo) : 0.0;
                value = stream.at(j - 1).torque
                        + (stream.at(j).torque - stream.at(j - 1).torque) * alpha;
            }
        }
        row.torqueDyno = value;
        if (std::isnan(value))
            complete = false;
    }
    return complete;
}

} // namespace test_recording
