#include "analysis/freq_resp_analysis.h"

#include "analysis/transient_analysis.h"

#include <algorithm>
#include <cmath>

namespace analysis {

namespace {

constexpr double kPi = 3.14159265358979323846;
/// The grid a step is resampled onto; the loop runs at 1 kHz.
constexpr double kDt = 0.001;

/// The points that were measured, in frequency order.
std::vector<FreqRespPoint> measuredPoints(const std::vector<FreqRespPoint> &points,
                                          bool needPhase)
{
    std::vector<FreqRespPoint> out;
    for (const FreqRespPoint &p : points) {
        if (p.amplitudeRatio && (!needPhase || p.phase))
            out.push_back(p);
    }
    std::stable_sort(out.begin(), out.end(), [](const FreqRespPoint &a, const FreqRespPoint &b) {
        return a.frequency < b.frequency;
    });
    return out;
}

/// Where y crosses `level` between (x0, y0) and (x1, y1).
double crossing(double x0, double y0, double x1, double y1, double level)
{
    if (y1 == y0)
        return x1;
    return x0 + (level - y0) * (x1 - x0) / (y1 - y0);
}

} // namespace

FreqRespPoint analyzeFreqRespStep(const FreqRespSpec &spec, double frequency,
                                  const TestSamples &samples)
{
    FreqRespPoint point;
    point.frequency = frequency;
    if (samples.empty() || !(frequency > 0.0) || spec.amplitude == 0.0)
        return point;

    // From the end of the transient periods to the end of the recording, cut to whole
    // periods: an interrupted step keeps what it covers.
    const double period = 1.0 / frequency;
    const double start = FreqRespSpec::kIdleS + FreqRespSpec::kTransientPeriods * period;
    const double end = std::min(FreqRespSpec::kIdleS + FreqRespSpec::kPeriods * period,
                                samples.back().t);
    const double periods = std::floor((end - start) / period + 1e-6);
    if (periods < 1.0)
        return point;
    const int count = static_cast<int>(std::floor(periods * period / kDt + 1e-9));

    std::vector<double> t;
    std::vector<double> ref;
    std::vector<double> actual;
    t.reserve(samples.size());
    ref.reserve(samples.size());
    actual.reserve(samples.size());
    for (const TestSample &s : samples) {
        t.push_back(s.t);
        ref.push_back(test_recording::commanded(spec.ref, s));
        actual.push_back(test_recording::measured(spec.ref, s));
    }
    const std::vector<double> refGrid = resample(t, ref, start, kDt, count);
    const std::vector<double> actualGrid = resample(t, actual, start, kDt, count);
    if (refGrid.empty() || actualGrid.empty())
        return point;

    if (const std::optional<double> amplitude = toneAmplitude(actualGrid, kDt, frequency))
        point.amplitudeRatio = *amplitude / std::abs(spec.amplitude);

    // Half a period either way covers every delay that can be told apart.
    if (const std::optional<double> delay =
                delayByCrossCorrelation(refGrid, actualGrid, kDt, period / 2.0)) {
        double phase = -2.0 * kPi * frequency * *delay;
        if (phase > 0.0)
            phase -= 2.0 * kPi;
        point.phase = phase;
    }
    return point;
}

std::optional<double> bandwidthFrequency(const std::vector<FreqRespPoint> &points,
                                         BandwidthStatus *status)
{
    const std::vector<FreqRespPoint> p = measuredPoints(points, false);
    const auto report = [status](BandwidthStatus value) {
        if (status)
            *status = value;
    };
    if (p.empty()) {
        report(BandwidthStatus::NoData);
        return std::nullopt;
    }
    if (*p.front().amplitudeRatio < kBandwidthLevel) {
        report(BandwidthStatus::BelowRange);
        return std::nullopt;
    }
    for (size_t i = 1; i < p.size(); ++i) {
        if (*p[i].amplitudeRatio < kBandwidthLevel) {
            report(BandwidthStatus::Found);
            return crossing(p[i - 1].frequency, *p[i - 1].amplitudeRatio, p[i].frequency,
                            *p[i].amplitudeRatio, kBandwidthLevel);
        }
    }
    report(BandwidthStatus::AboveRange);
    return std::nullopt;
}

FreqRespResults analyzeFreqResp(const std::vector<FreqRespPoint> &points)
{
    FreqRespResults results;
    results.bandwidth = bandwidthFrequency(points, &results.bandwidthStatus);

    const std::vector<FreqRespPoint> amp = measuredPoints(points, false);
    for (const FreqRespPoint &p : amp) {
        if (!results.resonantPeak || *p.amplitudeRatio > *results.resonantPeak) {
            results.resonantPeak = *p.amplitudeRatio;
            results.resonantFreq = p.frequency;
        }
    }

    const std::vector<FreqRespPoint> both = measuredPoints(points, true);
    // Phase margin: 180 degrees plus the phase where the ratio first crosses 1.0 from
    // above, the phase interpolated at that frequency.
    for (size_t i = 1; i < both.size(); ++i) {
        const double a0 = *both[i - 1].amplitudeRatio;
        const double a1 = *both[i].amplitudeRatio;
        if (a0 >= 1.0 && a1 < 1.0) {
            const double f0 = both[i - 1].frequency;
            const double f1 = both[i].frequency;
            const double fc = crossing(f0, a0, f1, a1, 1.0);
            const double w = f1 > f0 ? (fc - f0) / (f1 - f0) : 0.0;
            const double phase = *both[i - 1].phase + (*both[i].phase - *both[i - 1].phase) * w;
            results.phaseMargin = 180.0 + phase * 180.0 / kPi;
            break;
        }
    }
    // The first frequency at which the phase reaches -90 degrees.
    constexpr double kMinus90 = -kPi / 2.0;
    for (size_t i = 0; i < both.size(); ++i) {
        const double ph = *both[i].phase;
        if (ph > kMinus90)
            continue;
        if (i == 0) {
            if (ph == kMinus90)
                results.freq90 = both[i].frequency;
            break;
        }
        results.freq90 = crossing(both[i - 1].frequency, *both[i - 1].phase, both[i].frequency,
                                  ph, kMinus90);
        break;
    }
    return results;
}

} // namespace analysis
