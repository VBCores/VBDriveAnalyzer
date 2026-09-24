#include "analysis/traj_resp_analysis.h"

#include <algorithm>
#include <cmath>

namespace analysis {

namespace {

constexpr double kPi = 3.14159265358979323846;
/// The grid the recording is resampled onto; the loop runs at 1 kHz.
constexpr double kDt = 0.001;
/// Periods at the start of a sine or triangle treated as transient, as in the
/// prototype.
constexpr int kTransientPeriods = 4;
/// Middle share of each linear segment of a triangle over which the velocity error
/// is averaged, leaving out the turns at the vertices.
constexpr double kLinearShare = 0.6;

double measured(const TrajRespSpec &spec, const TrajRespSample &s)
{
    switch (spec.ref) {
    case RefValue::Position:
    case RefValue::PositionVelocity:
        return s.position;
    case RefValue::Velocity:
        return s.velocity;
    case RefValue::Torque:
        return s.torque;
    }
    return s.position;
}

double commanded(const TrajRespSpec &spec, const TrajRespSample &s)
{
    switch (spec.ref) {
    case RefValue::Position:
    case RefValue::PositionVelocity:
        return s.positionRef;
    case RefValue::Velocity:
        return s.velocityRef;
    case RefValue::Torque:
        return s.torqueRef;
    }
    return s.positionRef;
}

/// Column of the recording as vectors, times included.
struct Series
{
    std::vector<double> t;
    std::vector<double> ref;
    std::vector<double> actual;
    std::vector<double> velocity;
};

Series series(const TrajRespSpec &spec, const TrajRespSamples &samples)
{
    Series out;
    out.t.reserve(samples.size());
    out.ref.reserve(samples.size());
    out.actual.reserve(samples.size());
    out.velocity.reserve(samples.size());
    for (const TrajRespSample &s : samples) {
        out.t.push_back(s.t);
        out.ref.push_back(commanded(spec, s));
        out.actual.push_back(measured(spec, s));
        out.velocity.push_back(s.velocity);
    }
    return out;
}

/// Uniform samples covering [t0, t1), or empty when the recording does not.
int gridCount(double t0, double t1)
{
    return std::max(0, static_cast<int>(std::floor((t1 - t0) / kDt + 1e-9)));
}

StepInfo halfWave(const TrajRespSpec &spec, const Series &data, double edge, double target)
{
    const double halfPeriod = spec.period() / 2.0;
    const int count = gridCount(edge, edge + halfPeriod);
    const std::vector<double> y = resample(data.t, data.actual, edge, kDt, count);
    if (y.empty())
        return {};
    std::vector<double> t(y.size());
    for (size_t i = 0; i < t.size(); ++i)
        t[i] = kDt * static_cast<double>(i);
    return stepInfo(t, y, y.front(), target);
}

/// Start and end of the steady part of a periodic signal.
std::pair<double, double> steadyWindow(const TrajRespSpec &spec)
{
    const int skip = std::clamp(spec.nPeriods - 1, 0, kTransientPeriods);
    const double start = TrajRespSpec::kIdleS + skip * spec.period();
    return {start, TrajRespSpec::kIdleS + spec.signalDuration()};
}

/// The whole periods of [start, end) the recording actually covers; an interrupted
/// run is cut to what it recorded.
int coveredCount(const TrajRespSpec &spec, const Series &data, double start, double end)
{
    if (data.t.empty())
        return 0;
    const double last = std::min(end, data.t.back());
    const double periods = std::floor((last - start) / spec.period() + 1e-6);
    if (periods < 1.0)
        return 0;
    return gridCount(start, start + periods * spec.period());
}

} // namespace

TrajRespResults analyzeTrajResp(const TrajRespSpec &spec, const TrajRespSamples &samples)
{
    TrajRespResults results;
    results.form = spec.form;
    if (samples.empty() || spec.frequency <= 0.0)
        return results;
    const Series data = series(spec, samples);

    if (spec.form == TrajForm::Square) {
        const double edge = TrajRespSpec::kIdleS;
        results.plus = halfWave(spec, data, edge, spec.amplitude);
        results.minus = halfWave(spec, data, edge + spec.period() / 2.0, -spec.amplitude);
        return results;
    }

    const auto [start, end] = steadyWindow(spec);
    const int count = coveredCount(spec, data, start, end);
    if (count <= 0)
        return results;
    const std::vector<double> ref = resample(data.t, data.ref, start, kDt, count);
    const std::vector<double> actual = resample(data.t, data.actual, start, kDt, count);
    if (ref.empty() || actual.empty())
        return results;

    // Half a period either way covers every delay that can be told apart.
    const std::optional<double> delay =
            delayByCrossCorrelation(ref, actual, kDt, spec.period() / 2.0);
    results.timeLag = delay;

    if (spec.form == TrajForm::Sine) {
        if (const std::optional<double> amplitude = toneAmplitude(actual, kDt, spec.frequency);
            amplitude && spec.amplitude != 0.0) {
            results.amplitudeRatio = *amplitude / std::abs(spec.amplitude);
        }
        if (delay)
            results.phaseLag = 2.0 * kPi * spec.frequency * *delay;
        return results;
    }

    // Triangle: the middle of each linear segment. The signal rises through phase 0
    // and falls through phase 0.5 of each period, so both segments are centred there.
    std::vector<double> expected;
    std::vector<double> observed;
    const std::vector<double> velocity =
            (spec.ref == RefValue::Position || spec.ref == RefValue::PositionVelocity)
            ? resample(data.t, data.velocity, start, kDt, count)
            : std::vector<double>{};
    const double slope = 4.0 * spec.amplitude * spec.frequency;
    const double halfSpan = kLinearShare / 4.0; // of a period, on each side of the centre
    for (int k = 0; k < count; ++k) {
        const double phase = std::fmod((start - TrajRespSpec::kIdleS + k * kDt) * spec.frequency,
                                       1.0);
        const bool rising = phase <= halfSpan || phase >= 1.0 - halfSpan;
        const bool falling = std::abs(phase - 0.5) <= halfSpan;
        if (!rising && !falling)
            continue;
        const auto i = static_cast<size_t>(k);
        if (!velocity.empty()) {
            // A position triangle is a constant velocity; that is what is checked.
            expected.push_back(rising ? slope : -slope);
            observed.push_back(velocity[i]);
        } else {
            expected.push_back(ref[i]);
            observed.push_back(actual[i]);
        }
    }
    results.velocityError = meanAbsDifference(expected, observed);
    return results;
}

} // namespace analysis
