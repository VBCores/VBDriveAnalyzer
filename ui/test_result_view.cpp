#include "ui/test_result_view.h"

#include "ui/bandwidth_view.h"
#include "ui/freq_resp_view.h"
#include "ui/get_kt_view.h"
#include "ui/performance_view.h"
#include "ui/torque_deviation_view.h"
#include "ui/traj_resp_view.h"

QVector<storage::ParamValue> TestResultView::shownNumResults(const storage::TestParams &params) const
{
    return params.numResults;
}

QVector<PlotSignal> TestResultView::plotSignals() const
{
    return traj_resp_view::plotSignals();
}

bool TestResultView::canCompare(const storage::TestEntry &, const storage::TestEntry &,
                                QString *) const
{
    return true;
}

const TestResultView *resultViewFor(TestType type)
{
    switch (type) {
    case TestType::TrajResp:
        return &traj_resp_view::resultView();
    case TestType::FreqResp:
        return &freq_resp_view::resultView();
    case TestType::Bandwidth:
        return &bandwidth_view::resultView();
    case TestType::GetKt:
        return &get_kt_view::resultView();
    case TestType::TorqueDeviation:
        return &torque_deviation_view::resultView();
    case TestType::Performance:
        return &performance_view::resultView();
    }
    return nullptr;
}
