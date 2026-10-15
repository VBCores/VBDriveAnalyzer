#ifndef STORAGE_TORQUE_DEVIATION_FILES_H
#define STORAGE_TORQUE_DEVIATION_FILES_H

#include "analysis/torque_deviation_analysis.h"
#include "control/torque_deviation.h"
#include "storage/params_writer.h"

#include <QString>

/// What params.yaml of a Torque Deviation test records besides its results. The
/// header's kt_register is the kt the torque was commanded with; its ang_dir is the frame
/// torque_dyno was recorded in.
struct TorqueDevRecord : storage::TestRecordHeader
{
    TorqueDevSpec spec;
    TorqueDevAnalysis analysis;
};

namespace storage {

/// One row per step: the set-point and the torque of each direction, as deviation.py
/// writes them.
inline constexpr char kTorqueDevSummaryFile[] = "torque_deviation.csv";
/// Recordings of the steps are step_resp_<number>.csv, numbered from 0.
inline constexpr char kTorqueDevStepFilePrefix[] = "step_resp_";

/// File name of the recording of step `index`.
QString torqueDevStepFile(int index);

/// Creates the test folder under `root` and writes params.yaml, torque_deviation.csv
/// and one step_resp_<n>.csv per step the recording reached into it. A step's
/// recording is timed from its start, one row in every 1000 / `logRateHz` of the 1 kHz
/// loop. On failure the folder is removed again and `error` says why. Returns the
/// folder's path.
QString saveTorqueDeviation(const QString &root, const TorqueDevRecord &record,
                            const TestSamples &samples, int logRateHz, QString *error);

} // namespace storage

#endif // STORAGE_TORQUE_DEVIATION_FILES_H
