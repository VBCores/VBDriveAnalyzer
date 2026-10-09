#ifndef VBDA_UI_TORQUE_DEVIATION_VIEW_H
#define VBDA_UI_TORQUE_DEVIATION_VIEW_H

class TestResultView;

/// How a stored Torque Deviation test is shown: the DYN-200 torque of both directions
/// over the commanded torque, as deviation.py draws it, then the recording of every
/// step.
namespace torque_deviation_view {

/// The results view of Torque Deviation tests.
const TestResultView &resultView();

} // namespace torque_deviation_view

#endif // VBDA_UI_TORQUE_DEVIATION_VIEW_H
