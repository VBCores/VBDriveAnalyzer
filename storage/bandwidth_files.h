#ifndef STORAGE_BANDWIDTH_FILES_H
#define STORAGE_BANDWIDTH_FILES_H

#include "analysis/bandwidth_analysis.h"
#include "control/bandwidth.h"
#include "storage/params_writer.h"

#include <QString>

#include <vector>

/// What params.yaml of a Bandwidth test records besides its results.
struct BandwidthRecord : storage::TestRecordHeader
{
    BandwidthSpec spec; ///< amplitude in drive-native units, whatever the angle unit
    BandwidthResults results;
};

namespace storage {

/// The bandwidth of every pair, one row per pair (REQ-BW-10).
inline constexpr char kBandwidthSummaryFile[] = "bandwidth.csv";

/// File name of the frequency response of one pair, e.g. freq_resp_kp10.0_kd1.5.csv
/// (REQ-BW-11). The gains keep at least one decimal, as the prototype named them.
QString bandwidthPairFile(double kp, double kd);

/// Creates the test folder under `root` and writes params.yaml, bandwidth.csv and one
/// freq_resp_kp<Kp>_kd<Kd>.csv per pair into it; the recordings of the steps are not
/// kept (REQ-BW-12). On failure the folder is removed again and `error` says why.
/// Returns the folder's path.
QString saveBandwidth(const QString &root, const BandwidthRecord &record,
                      const std::vector<BandwidthPair> &pairs, QString *error);

} // namespace storage

#endif // STORAGE_BANDWIDTH_FILES_H
