#ifndef VBDA_UI_GET_KT_VIEW_H
#define VBDA_UI_GET_KT_VIEW_H

class TestResultView;

/// How a stored Get k_t test is shown: the torque over the current in both
/// directions with its fits, the k_t of each step, then the recording of every step
/// (REQ-UI-RESULTS-06/07). The backward direction is shown mirrored onto the forward one.
/// The torque deviation plot is kept in the view but not listed.
namespace get_kt_view {

/// The results view of Get k_t tests.
const TestResultView &resultView();

} // namespace get_kt_view

#endif // VBDA_UI_GET_KT_VIEW_H
