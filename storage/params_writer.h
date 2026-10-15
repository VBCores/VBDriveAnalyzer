#ifndef STORAGE_PARAMS_WRITER_H
#define STORAGE_PARAMS_WRITER_H

#include "app_types.h"

#include <QDateTime>
#include <QString>

#include <yaml-cpp/emitter.h>

#include <optional>
#include <string>

/// What writes params.yaml and the recordings of every test type shares: the header
/// fields, the way numbers and strings are emitted, and the thinning of a 1 kHz
/// recording to the log rate.
namespace storage {

/// The fields every test records about itself and the drive it ran on.
struct TestRecordHeader
{
    QString testName; ///< as typed; the default name is applied when saving
    QString comment;
    QDateTime started;
    QString deviceModel;
    /// firmware_rev of the drive; since it folded gear into kt, tells which torque
    /// convention the test ran under.
    QString firmwareRev;
    int nodeId = 0;
    std::optional<double> gear;
    /// kt in the drive when the test started, before a test that writes it did so.
    std::optional<double> ktRegister;
    /// ang_dir of the drive, for a test whose DYN-200 torque was recorded in the drive's
    /// frame (tau_drive = -ang_dir * tau_DYN-200); empty for the others.
    std::optional<int> angDir;
    bool interrupted = false;
};

/// A number, or null when it is missing or not finite.
void emitNumber(YAML::Emitter &out, const char *key, const std::optional<double> &value);
void emitNumber(YAML::Emitter &out, const char *key, double value);
void emitString(YAML::Emitter &out, const char *key, const QString &value);

/// Opens the top-level map and writes schema_version, test_type and interrupted. The
/// caller closes the map. Numbers keep nine significant digits, so a value typed into
/// a spin box stays as it was typed instead of its full binary expansion.
void beginParams(YAML::Emitter &out, TestType type, const TestRecordHeader &header);
/// test_name, comment, date, time, device_model, firmware_rev, node_id, gear,
/// kt_register and, when it is set, ang_dir, inside an open conditions map.
void emitHeaderConditions(YAML::Emitter &out, const TestRecordHeader &header);
/// The finished document, ending with a line break.
std::string finishParams(const YAML::Emitter &out);

/// Writes `text` to `path` atomically; `error` says why not.
bool writeTextFile(const QString &path, const std::string &text, QString *error);

/// Picks the rows of a 1 kHz recording to keep at `logRateHz`. Rows are thinned by
/// time rather than by count, so a cycle the loop dropped does not shift the ones that
/// follow. Half a loop period of slack absorbs the jitter of the recording's own
/// timestamps.
class RowThinner
{
public:
    explicit RowThinner(int logRateHz);
    /// Whether the row at `t` seconds is kept; call it for every row, in order.
    bool keep(double t);

private:
    bool m_everyRow;
    double m_interval;
    double m_next = 0.0;
};

} // namespace storage

#endif // STORAGE_PARAMS_WRITER_H
