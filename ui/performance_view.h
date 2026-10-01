#ifndef VBDA_UI_PERFORMANCE_VIEW_H
#define VBDA_UI_PERFORMANCE_VIEW_H

class TestResultView;

/// How a stored Performance test is shown: the performance curves over the torque,
/// then the recording of each stage and each brake step (REQ-UI-RESULTS-06/07).
namespace performance_view {

/// The results view of Performance tests.
const TestResultView &resultView();

} // namespace performance_view

#endif // VBDA_UI_PERFORMANCE_VIEW_H
