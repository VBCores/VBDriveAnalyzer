#ifndef VBDA_UI_PERF_PREVIEW_H
#define VBDA_UI_PERF_PREVIEW_H

#include "app_types.h"

#include <QString>

struct PerfConditions;

/// The preview of a Performance test: a table of the stages it is about to run,
/// what each drives and how long it takes. The stages are separated by rebuilding
/// the bench by hand, so a single time axis would not tell much.
namespace perf_preview {

struct Preview
{
    /// Rich text for a word-wrapping label, which grows with the rows as a table
    /// widget does not.
    QString html;
    int stageCount = 0;
    /// Seconds, the bench rebuilds left out.
    double duration = 0.0;
};

/// One row per selected stage. `stallLimitedByMaxI` marks a stall current that max_i
/// has lowered below the one from Preferences.
Preview build(const PerfConditions &conditions, AngleUnit unit, bool stallLimitedByMaxI,
              const QString &theme);

} // namespace perf_preview

#endif // VBDA_UI_PERF_PREVIEW_H
