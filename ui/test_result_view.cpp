#include "ui/test_result_view.h"

#include "ui/bandwidth_view.h"
#include "ui/freq_resp_view.h"
#include "ui/traj_resp_view.h"

QVector<storage::ParamValue> TestResultView::shownNumResults(const storage::TestParams &params) const
{
    return params.numResults;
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
    case TestType::Performance:
        break;
    }
    return nullptr;
}
