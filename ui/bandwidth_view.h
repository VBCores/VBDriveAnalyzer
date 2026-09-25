#ifndef VBDA_UI_BANDWIDTH_VIEW_H
#define VBDA_UI_BANDWIDTH_VIEW_H

class TestResultView;

/// How a stored Bandwidth test is shown: a map of the bandwidth over the (Kp, Kd)
/// grid, then the Bode plot of every pair swept (REQ-UI-RESULTS-06).
namespace bandwidth_view {

/// The results view of Bandwidth tests.
const TestResultView &resultView();

} // namespace bandwidth_view

#endif // VBDA_UI_BANDWIDTH_VIEW_H
