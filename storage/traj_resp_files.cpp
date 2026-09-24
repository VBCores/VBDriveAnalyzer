#include "storage/traj_resp_files.h"

#include "storage/test_storage.h"

#include <QDir>
#include <QSaveFile>

#include <yaml-cpp/yaml.h>

#include <algorithm>
#include <cmath>

namespace storage {

namespace {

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

void emitStep(YAML::Emitter &out, const char *key, const analysis::StepInfo &info)
{
    out << YAML::Key << key << YAML::Value << YAML::BeginMap;
    emitNumber(out, "overshoot", info.overshoot);
    emitNumber(out, "rise_time", info.riseTime);
    emitNumber(out, "settling_time", info.settlingTime);
    emitNumber(out, "steady_state_value", info.steadyStateValue);
    emitNumber(out, "steady_state_error", info.steadyStateError);
    emitNumber(out, "peak", info.peak);
    emitNumber(out, "peak_time", info.peakTime);
    out << YAML::EndMap;
}

std::string paramsYaml(const TrajRespRecord &record)
{
    YAML::Emitter out;
    // Nine significant digits keep a value typed into a spin box as it was typed,
    // instead of its full binary expansion.
    out.SetDoublePrecision(9);
    out << YAML::BeginMap;
    out << YAML::Key << "schema_version" << YAML::Value << kSchemaVersion;
    out << YAML::Key << "test_type" << YAML::Value
        << testTypeFolder(TestType::TrajResp).toStdString();
    out << YAML::Key << "interrupted" << YAML::Value << record.interrupted;

    out << YAML::Key << "conditions" << YAML::Value << YAML::BeginMap;
    emitString(out, "test_name", effectiveTestName(record.testName));
    emitString(out, "comment", record.comment);
    emitString(out, "date", record.started.toString(QStringLiteral("yyyy-MM-dd")));
    emitString(out, "time", record.started.toString(QStringLiteral("HH:mm:ss")));
    emitString(out, "device_model", record.deviceModel);
    out << YAML::Key << "node_id" << YAML::Value << record.nodeId;
    out << YAML::Key << "gear" << YAML::Value;
    if (record.gear && std::isfinite(*record.gear))
        out << static_cast<long long>(std::llround(*record.gear));
    else
        out << YAML::Null;
    emitNumber(out, "kt_register", record.ktRegister);
    out << YAML::Key << "ref_value" << YAML::Value << static_cast<int>(record.spec.ref);
    out << YAML::Key << "traj_form" << YAML::Value << static_cast<int>(record.spec.form);
    emitNumber(out, "amplitude", record.spec.amplitude);
    emitNumber(out, "frequency", record.spec.frequency);
    out << YAML::Key << "n_periods" << YAML::Value << record.spec.nPeriods;
    emitNumber(out, "kp", record.spec.kp);
    emitNumber(out, "kd", record.spec.kd);
    emitNumber(out, "i_kp", record.registers.iKp);
    emitNumber(out, "i_kd", record.registers.iKd);
    emitNumber(out, "i_ki", record.registers.iKi);
    emitNumber(out, "k_t", record.registers.kt);
    out << YAML::EndMap;

    // Only the section of the form that was run (REQ-TR-09).
    const TrajRespResults &r = record.results;
    out << YAML::Key << "num_results" << YAML::Value << YAML::BeginMap;
    switch (record.spec.form) {
    case TrajForm::Square:
        out << YAML::Key << "square" << YAML::Value << YAML::BeginMap;
        emitStep(out, "plus", r.plus);
        emitStep(out, "minus", r.minus);
        out << YAML::EndMap;
        break;
    case TrajForm::Sine:
        out << YAML::Key << "sine" << YAML::Value << YAML::BeginMap;
        emitNumber(out, "amplitude_ratio", r.amplitudeRatio);
        emitNumber(out, "phase_lag", r.phaseLag);
        emitNumber(out, "time_lag", r.timeLag);
        out << YAML::EndMap;
        break;
    case TrajForm::Triangle:
        out << YAML::Key << "triangle" << YAML::Value << YAML::BeginMap;
        emitNumber(out, "velocity_error", r.velocityError);
        emitNumber(out, "time_lag", r.timeLag);
        out << YAML::EndMap;
        break;
    }
    out << YAML::EndMap;
    out << YAML::EndMap;
    return std::string(out.c_str()) + "\n";
}

bool writeParams(const QString &path, const TrajRespRecord &record, QString *error)
{
    QSaveFile file(path);
    if (!file.open(QIODevice::WriteOnly)) {
        if (error)
            *error = writeError(path, file.errorString());
        return false;
    }
    const std::string text = paramsYaml(record);
    file.write(text.data(), static_cast<qint64>(text.size()));
    if (!file.commit()) {
        if (error)
            *error = writeError(path, file.errorString());
        return false;
    }
    return true;
}

bool writeTransient(const QString &path, const TrajRespSamples &samples, int logRateHz,
                    QString *error)
{
    CsvWriter csv(path);
    if (!csv.open({QStringLiteral("time"), QStringLiteral("position"),
                   QStringLiteral("position_ref"), QStringLiteral("velocity"),
                   QStringLiteral("velocity_ref"), QStringLiteral("torque"),
                   QStringLiteral("torque_ref"), QStringLiteral("torque_dyno"),
                   QStringLiteral("temperature"), QStringLiteral("bus_voltage")},
                  error)) {
        return false;
    }
    // Rows are thinned by time rather than by count, so a cycle the loop dropped does
    // not shift the ones that follow. Half a loop period of slack absorbs the jitter
    // of the recording's own timestamps.
    const bool everyRow = logRateHz >= 1000;
    const double interval = 1.0 / std::max(1, logRateHz);
    constexpr double kSlack = 0.0005;
    double next = 0.0;
    for (const TrajRespSample &s : samples) {
        if (!everyRow) {
            if (s.t + kSlack < next)
                continue;
            while (next <= s.t + kSlack)
                next += interval;
        }
        csv.addValue(s.t, 6);
        csv.addValue(s.position);
        csv.addValue(s.positionRef);
        csv.addValue(s.velocity);
        csv.addValue(s.velocityRef);
        csv.addValue(s.torque);
        csv.addValue(s.torqueRef);
        csv.addValue(s.torqueDyno);
        csv.addValue(s.temperature);
        csv.addValue(s.busVoltage);
        csv.endRow();
    }
    return csv.commit(error);
}

} // namespace

QString saveTrajResp(const QString &root, const TrajRespRecord &record,
                     const TrajRespSamples &samples, int logRateHz, QString *error)
{
    const QString folder =
            createTestFolder(root, TestType::TrajResp, record.testName, record.started, error);
    if (folder.isEmpty())
        return QString();
    const QDir dir(folder);
    if (!writeParams(dir.filePath(QStringLiteral("params.yaml")), record, error)
        || !writeTransient(dir.filePath(QString::fromLatin1(kTrajRespTransientFile)), samples,
                           logRateHz, error)) {
        // A folder without both files would show up as a broken test later.
        QDir(folder).removeRecursively();
        return QString();
    }
    return folder;
}

} // namespace storage
