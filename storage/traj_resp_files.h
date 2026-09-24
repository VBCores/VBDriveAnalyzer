#ifndef STORAGE_TRAJ_RESP_FILES_H
#define STORAGE_TRAJ_RESP_FILES_H

#include "analysis/traj_resp_analysis.h"
#include "control/traj_response.h"

#include <QDateTime>
#include <QString>

#include <optional>

/// What params.yaml of a Trajectory Response test records besides its results.
struct TrajRespRecord
{
    QString testName; ///< as typed; the default name is applied when saving
    QString comment;
    QDateTime started;
    QString deviceModel;
    int nodeId = 0;
    std::optional<double> gear;
    /// kt in the drive before the run wrote the panel's value (REQ-TR-02).
    std::optional<double> ktRegister;
    TrajRespSpec spec; ///< amplitude in drive-native units, whatever the angle unit
    TrajRespRegisters registers;
    bool interrupted = false;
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
