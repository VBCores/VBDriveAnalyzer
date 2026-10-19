#include "storage/traj_resp_files.h"

#include "storage/params_writer.h"
#include "storage/test_storage.h"

#include <QDir>

#include <yaml-cpp/yaml.h>

namespace storage {

namespace {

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
    beginParams(out, TestType::TrajResp, record);

    out << YAML::Key << "conditions" << YAML::Value << YAML::BeginMap;
    emitHeaderConditions(out, record);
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
    return finishParams(out);
}

bool writeTransient(const QString &path, const TrajRespSamples &samples, int logRateHz,
                    QString *error)
{
    CsvWriter csv(path);
    if (!csv.open({QStringLiteral("time"), QStringLiteral("position"),
                   QStringLiteral("position_ref"), QStringLiteral("velocity"),
                   QStringLiteral("velocity_ref"), QStringLiteral("torque"),
                   QStringLiteral("torque_ref"), QStringLiteral("torque_dyno"),
                   QStringLiteral("temperature"), QStringLiteral("bus_voltage"),
                   QStringLiteral("bus_current")},
                  error)) {
        return false;
    }
    RowThinner thinner(logRateHz);
    for (const TrajRespSample &s : samples) {
        if (!thinner.keep(s.t))
            continue;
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
        csv.addValue(s.busCurrent);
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
    if (!writeTextFile(dir.filePath(QStringLiteral("params.yaml")), paramsYaml(record), error)
        || !writeTransient(dir.filePath(QString::fromLatin1(kTrajRespTransientFile)), samples,
                           logRateHz, error)) {
        // A folder without both files would show up as a broken test later.
        QDir(folder).removeRecursively();
        return QString();
    }
    return folder;
}

} // namespace storage
