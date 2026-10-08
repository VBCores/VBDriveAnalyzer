#ifndef STORAGE_FREQ_RESP_FILES_H
#define STORAGE_FREQ_RESP_FILES_H

#include "analysis/freq_resp_analysis.h"
#include "control/freq_response.h"
#include "storage/params_writer.h"

#include <QString>

#include <vector>

/// What params.yaml of a Frequency Response test records besides its results.
struct FreqRespRecord : storage::TestRecordHeader
{
    FreqRespSpec spec; ///< amplitude in drive-native units, whatever the angle unit
    FreqRespResults results;
};

namespace storage {

/// The frequency response of a test, one row per frequency (REQ-FR-09).
inline constexpr char kFreqRespSummaryFile[] = "freq_response.csv";
/// Recordings of the steps are freq_resp_<number>.csv, numbered from 0 (REQ-FR-10).
inline constexpr char kFreqRespStepFilePrefix[] = "freq_resp_";

/// File name of the recording of step `index`.
QString freqRespStepFile(int index);

/// Creates the test folder under `root` and writes params.yaml, freq_response.csv and
/// one freq_resp_<n>.csv per step into it. The summary holds the finished steps; a
/// step cut short is recorded too, but has no row there. A recording keeps the sine
/// with the pauses around it, its time counted from the start of the sine, one row in
/// every 1000 / `logRateHz` of the 1 kHz loop. On failure the folder is removed again and
/// `error` says why. Returns the folder's path.
QString saveFreqResp(const QString &root, const FreqRespRecord &record,
                     const std::vector<FreqRespStep> &steps, int logRateHz, QString *error);

} // namespace storage

#endif // STORAGE_FREQ_RESP_FILES_H
