#ifndef STORAGE_TRAJ_RESP_FILES_H
#define STORAGE_TRAJ_RESP_FILES_H

#include "analysis/traj_resp_analysis.h"
#include "control/traj_response.h"
#include "storage/params_writer.h"

#include <QString>

/// What params.yaml of a Trajectory Response test records besides its results. The
/// header's kt_register is kt in the drive before the run wrote the panel's value
/// (REQ-TR-02).
struct TrajRespRecord : storage::TestRecordHeader
{
    TrajRespSpec spec; ///< amplitude in drive-native units, whatever the angle unit
    TrajRespRegisters registers;
    TrajRespResults results;
};

namespace storage {

/// The recording of a Trajectory Response test inside its folder (REQ-FS-16).
inline constexpr char kTrajRespTransientFile[] = "transient_response.csv";

/// Creates the test folder under `root` and writes params.yaml and
/// transient_response.csv into it. The CSV keeps one row in every
/// 1000 / `logRateHz` of the 1 kHz recording. On failure the folder is removed again
/// and `error` says why. Returns the folder's path.
QString saveTrajResp(const QString &root, const TrajRespRecord &record,
                     const TrajRespSamples &samples, int logRateHz, QString *error);

} // namespace storage

#endif // STORAGE_TRAJ_RESP_FILES_H
