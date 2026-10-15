#ifndef STORAGE_GET_KT_FILES_H
#define STORAGE_GET_KT_FILES_H

#include "analysis/get_kt_analysis.h"
#include "control/get_kt.h"
#include "storage/params_writer.h"

#include <QString>

/// What params.yaml of a Get k_t test records besides its results. The header's
/// kt_register is kt in the drive before the run set it to 1.0 (REQ-KT-09); its ang_dir
/// is the frame torque_dyno was recorded in.
struct GetKtRecord : storage::TestRecordHeader
{
    GetKtSpec spec;
    GetKtAnalysis analysis;
};

namespace storage {

/// One row per step: the forward direction and the kt of both (REQ-KT-10), then the
/// backward direction's current_minus and torque_minus, then kt_step, the kt of both
/// directions together.
inline constexpr char kGetKtSummaryFile[] = "get_kt.csv";
/// One row per step: the torque in each direction (REQ-KT-11).
inline constexpr char kGetKtDeviationFile[] = "deviation.csv";
/// Recordings of the steps are step_resp_<number>.csv, numbered from 0 (REQ-KT-12).
inline constexpr char kGetKtStepFilePrefix[] = "step_resp_";

/// File name of the recording of step `index`.
QString getKtStepFile(int index);

/// Creates the test folder under `root` and writes params.yaml, get_kt.csv,
/// deviation.csv and one step_resp_<n>.csv per step the recording reached into it. A
/// step's recording is timed from its start, one row in every 1000 / `logRateHz` of the
/// 1 kHz loop. On failure the folder is removed again and `error` says why. Returns the
/// folder's path.
QString saveGetKt(const QString &root, const GetKtRecord &record, const TestSamples &samples,
                  int logRateHz, QString *error);

} // namespace storage

#endif // STORAGE_GET_KT_FILES_H
