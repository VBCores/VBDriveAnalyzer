#include "control/test_recording.h"

#include <algorithm>
#include <cmath>

namespace test_recording {

namespace {

/// State samples further apart than this are a gap in the stream, not something to
/// interpolate over. The drive pauses for up to ~10 ms while it follows MIT commands.
constexpr double kMaxGapS = 0.015;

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
    // The stream in seconds since startUs, strictly increasing: a repeated or late
    // sample adds nothing to interpolate from.
    std::vector<double> d;
    std::vector<const TelemetrySample *> state;
    d.reserve(static_cast<size_t>(stream.size()));
    state.reserve(static_cast<size_t>(stream.size()));
    for (const TelemetrySample &sample : stream) {
        if (sample.host_us == 0)
            continue;
        const double seconds = static_cast<double>(sample.host_us - startUs) * 1e-6;
        if (!d.empty() && seconds <= d.back())
            continue;
        d.push_back(seconds);
        state.push_back(&sample);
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
