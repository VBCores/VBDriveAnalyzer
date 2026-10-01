#ifndef STORAGE_PERFORMANCE_FILES_H
#define STORAGE_PERFORMANCE_FILES_H

#include "analysis/performance_analysis.h"
#include "control/performance.h"
#include "storage/params_writer.h"

#include <QString>

/// What params.yaml of a Performance test records besides its results. The header's
/// kt_register is kt in the drive at the start of the test; Stall runs with 1.0 and
/// puts it back.
struct PerformanceRecord : storage::TestRecordHeader
{
    PerfConditions conditions;
    PerformanceAnalysis analysis;
};

namespace storage {

/// One row per Loaded step (REQ-PERF-16).
inline constexpr char kPerformanceSummaryFile[] = "performance.csv";
/// Recordings of the Loaded steps are brake<current>.csv, the brake current with two
/// decimals, as the panel takes it.
inline constexpr char kPerformanceStepFilePrefix[] = "brake";
inline constexpr char kPerformanceNoLoadFile[] = "no_load.csv";
inline constexpr char kPerformanceStallFile[] = "stall.csv";

/// File name of the recording of the Loaded step at `brakeCurrent`.
QString performanceStepFile(double brakeCurrent);

/// Creates the test folder under `root` and writes params.yaml, performance.csv and
/// the recordings of every stage there is: no_load.csv, one brake<current>.csv per
/// Loaded step the recording reached, and stall.csv. A step's recording is timed from
/// its start, a stage's from the start of the stage, one row in every
/// 1000 / `logRateHz` of the 1 kHz loop. On failure the folder is removed again and
/// `error` says why. Returns the folder's path.
QString savePerformance(const QString &root, const PerformanceRecord &record,
                        const PerfRecordings &recordings, int logRateHz, QString *error);

} // namespace storage

#endif // STORAGE_PERFORMANCE_FILES_H
