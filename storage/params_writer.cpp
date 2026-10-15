#include "storage/params_writer.h"

#include "storage/test_storage.h"

#include <QSaveFile>

#include <yaml-cpp/yaml.h>

#include <algorithm>
#include <cmath>

namespace storage {

void emitNumber(YAML::Emitter &out, const char *key, const std::optional<double> &value)
{
    out << YAML::Key << key << YAML::Value;
    if (value && std::isfinite(*value))
        out << *value;
    else
        out << YAML::Null;
}

void emitNumber(YAML::Emitter &out, const char *key, double value)
{
    emitNumber(out, key, std::optional<double>(value));
}

void emitString(YAML::Emitter &out, const char *key, const QString &value)
{
    out << YAML::Key << key << YAML::Value << YAML::DoubleQuoted << value.toStdString();
}

void beginParams(YAML::Emitter &out, TestType type, const TestRecordHeader &header)
{
    out.SetDoublePrecision(9);
    out << YAML::BeginMap;
    out << YAML::Key << "schema_version" << YAML::Value << kSchemaVersion;
    out << YAML::Key << "test_type" << YAML::Value << testTypeFolder(type).toStdString();
    out << YAML::Key << "interrupted" << YAML::Value << header.interrupted;
}

void emitHeaderConditions(YAML::Emitter &out, const TestRecordHeader &header)
{
    emitString(out, "test_name", effectiveTestName(header.testName));
    emitString(out, "comment", header.comment);
    emitString(out, "date", header.started.toString(QStringLiteral("yyyy-MM-dd")));
    emitString(out, "time", header.started.toString(QStringLiteral("HH:mm:ss")));
    emitString(out, "device_model", header.deviceModel);
    emitString(out, "firmware_rev", header.firmwareRev);
    out << YAML::Key << "node_id" << YAML::Value << header.nodeId;
    out << YAML::Key << "gear" << YAML::Value;
    if (header.gear && std::isfinite(*header.gear))
        out << static_cast<long long>(std::llround(*header.gear));
    else
        out << YAML::Null;
    emitNumber(out, "kt_register", header.ktRegister);
    if (header.angDir)
        out << YAML::Key << "ang_dir" << YAML::Value << *header.angDir;
}

std::string finishParams(const YAML::Emitter &out)
{
    return std::string(out.c_str()) + "\n";
}

bool writeTextFile(const QString &path, const std::string &text, QString *error)
{
    QSaveFile file(path);
    if (!file.open(QIODevice::WriteOnly)) {
        if (error)
            *error = writeError(path, file.errorString());
        return false;
    }
    file.write(text.data(), static_cast<qint64>(text.size()));
    if (!file.commit()) {
        if (error)
            *error = writeError(path, file.errorString());
        return false;
    }
    return true;
}

RowThinner::RowThinner(int logRateHz)
    : m_everyRow(logRateHz >= 1000)
    , m_interval(1.0 / std::max(1, logRateHz))
{
}

bool RowThinner::keep(double t)
{
    if (m_everyRow)
        return true;
    constexpr double kSlack = 0.0005;
    if (t + kSlack < m_next)
        return false;
    while (m_next <= t + kSlack)
        m_next += m_interval;
    return true;
}

} // namespace storage
