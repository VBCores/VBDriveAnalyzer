#ifndef ANALYSIS_TRANSIENT_ANALYSIS_H
#define ANALYSIS_TRANSIENT_ANALYSIS_H

#include <optional>
#include <vector>

/// Signal analysis shared by the tests: step metrics, the amplitude of a tone and the
/// delay between a reference and a response.
///
/// Plain functions on std::vector, with no Qt and no widgets, so the result of a test
/// depends on its data alone. Anything that cannot be computed from the data at hand -
/// a response that never reaches its target, a window shorter than one period - is
/// returned empty rather than as a made-up number, and ends up as null in params.yaml.
namespace analysis {

/// Transient metrics of one step, the ones control.step_info() gave the prototype,
/// computed from their definitions.
struct StepInfo
{
    std::optional<double> overshoot;        ///< %, relative to the size of the step
    std::optional<double> riseTime;         ///< s, from the edge to 99 % of the step
    std::optional<double> settlingTime;     ///< s, until the response stays within ±2 %
    std::optional<double> steadyStateValue; ///< mean of the last 10 % of the window
    std::optional<double> steadyStateError; ///< target - steady-state value
    std::optional<double> peak;             ///< extreme value in the direction of the step
    std::optional<double> peakTime;         ///< s, from the edge
};

/// Step metrics of `y` over one window starting at the reference edge. `t` is in
/// seconds from that edge, `yStart` is where the response was when the edge came and
/// `target` is what the reference stepped to.
StepInfo stepInfo(const std::vector<double> &t, const std::vector<double> &y, double yStart,
                  double target);

/// Linearly resamples (t, y) onto a uniform grid of step `dt` from `t0` for `count`
/// points. Samples with a non-finite value are skipped. Empty when the data do not
/// cover the requested span.
std::vector<double> resample(const std::vector<double> &t, const std::vector<double> &y,
                             double t0, double dt, int count);

/// Amplitude of the component of `y` at `frequency`, from the discrete Fourier
/// transform over the whole number of periods the uniformly sampled window holds.
/// For a response that follows a sine of that frequency this is the peak of its
/// spectrum, found in O(N) instead of through a full FFT. Empty for less than one
/// period.
std::optional<double> toneAmplitude(const std::vector<double> &y, double dt, double frequency);

/// How far `response` lags behind `reference`, in seconds, from the maximum of their
/// cross-correlation. Both are uniformly sampled with step `dt` and hold the same whole
/// number of periods, which lets the correlation wrap round; shifts are searched
/// within ±`maxShift` seconds. Positive means the response is late.
std::optional<double> delayByCrossCorrelation(const std::vector<double> &reference,
                                              const std::vector<double> &response, double dt,
                                              double maxShift);

/// Mean of |a - b| over the samples where both are finite. Empty when there are none.
std::optional<double> meanAbsDifference(const std::vector<double> &a, const std::vector<double> &b);

} // namespace analysis

#endif // ANALYSIS_TRANSIENT_ANALYSIS_H
