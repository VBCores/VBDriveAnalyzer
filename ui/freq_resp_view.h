#ifndef VBDA_UI_FREQ_RESP_VIEW_H
#define VBDA_UI_FREQ_RESP_VIEW_H

class TestResultView;

/// How a stored Frequency Response test is shown: a Bode plot of its response, then
/// the recording of every frequency swept (REQ-UI-RESULTS-06/07).
namespace freq_resp_view {

/// The results view of Frequency Response tests.
const TestResultView &resultView();

} // namespace freq_resp_view

#endif // VBDA_UI_FREQ_RESP_VIEW_H
