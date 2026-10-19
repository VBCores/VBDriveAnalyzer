#include "storage/performance_files.h"

#include "storage/test_storage.h"

#include <QDir>

#include <yaml-cpp/yaml.h>

#include <algorithm>

namespace storage {

namespace {

void emitBool(YAML::Emitter &out, const char *key, bool value)
{
    out << YAML::Key << key << YAML::Value << value;
}

std::string paramsYaml(const PerformanceRecord &record)
{
    YAML::Emitter out;
    beginParams(out, TestType::Performance, record);

    const PerfConditions &c = record.conditions;
    out << YAML::Key << "conditions" << YAML::Value << YAML::BeginMap;
    emitHeaderConditions(out, record);
    emitNumber(out, "first_brake_current", c.firstBrakeCurrent);
    emitNumber(out, "last_brake_current", c.lastBrakeCurrent);
    emitNumber(out, "step_brake_current", c.stepBrakeCurrent);
    emitNumber(out, "ref_velocity", c.refVelocity);
    emitNumber(out, "Kd", c.kd);
    emitBool(out, "stage_no_load", c.stageNoLoad);
    emitBool(out, "stage_loaded", c.stageLoaded);
    emitBool(out, "stage_stall", c.stageStall);
    out << YAML::Key << "brake_calibration" << YAML::Value << YAML::BeginMap;
    emitNumber(out, "offset", c.brakeOffset);
    emitNumber(out, "divisor", c.brakeDivisor);
    out << YAML::EndMap;
    emitNumber(out, "stall_max_current", c.stallMaxCurrent);
    out << YAML::Key << "stall_steps" << YAML::Value << c.stallSteps;
    emitNumber(out, "stall_hold_time", c.stallHoldTime);
    emitNumber(out, "stall_position_tolerance", c.stallPositionTolerance);
    out << YAML::EndMap;

    const PerfResults &r = record.analysis.results;
    out << YAML::Key << "num_results" << YAML::Value << YAML::BeginMap;
    out << YAML::Key << "no_load" << YAML::Value << YAML::BeginMap;
    emitBool(out, "available", r.noLoad.available);
    emitNumber(out, "no_load_speed", r.noLoad.speed);
    emitNumber(out, "no_load_current", r.noLoad.current);
    out << YAML::EndMap;
    out << YAML::Key << "rated" << YAML::Value << YAML::BeginMap;
    emitBool(out, "available", r.rated.available);
    emitNumber(out, "rated_speed", r.rated.speed);
    emitNumber(out, "rated_torque", r.rated.torque);
    emitNumber(out, "rated_current", r.rated.current);
    emitNumber(out, "rated_power", r.rated.power);
    emitNumber(out, "max_efficiency", r.rated.maxEfficiency);
    emitNumber(out, "max_efficiency_torque", r.rated.maxEfficiencyTorque);
    emitNumber(out, "max_mech_power", r.rated.maxMechPower);
    emitNumber(out, "max_mech_power_torque", r.rated.maxMechPowerTorque);
    emitNumber(out, "max_tested_torque", r.rated.maxTestedTorque);
    emitNumber(out, "max_tested_current", r.rated.maxTestedCurrent);
    out << YAML::EndMap;
    out << YAML::Key << "stall" << YAML::Value << YAML::BeginMap;
    emitBool(out, "available", r.stall.available);
    emitNumber(out, "stall_torque", r.stall.torque);
    emitNumber(out, "stall_current", r.stall.current);
    out << YAML::EndMap;
    out << YAML::EndMap;
    out << YAML::EndMap;
    return finishParams(out);
}

double valueOrNaN(const std::optional<double> &value)
{
    return value.value_or(TestSample::kNaN);
}

/// The No-load point first, with no brake current, so a Loaded step braked at 0 A
/// stays apart from it; then the Loaded steps.
bool writeSummary(const QString &path, const std::optional<PerfPoint> &noLoad,
                  const std::vector<PerfPoint> &points, QString *error)
{
    CsvWriter csv(path);
    if (!csv.open({QStringLiteral("brake_current"), QStringLiteral("torque"),
                   QStringLiteral("velocity"), QStringLiteral("phase_current"),
                   QStringLiteral("bus_current"), QStringLiteral("bus_voltage"),
                   QStringLiteral("mech_power"),
                   QStringLiteral("electric_power"), QStringLiteral("efficiency"),
                   QStringLiteral("heat_losses")},
                  error)) {
        return false;
    }
    const auto addRow = [&csv](const PerfPoint &p, double brakeCurrent) {
        csv.addValue(brakeCurrent);
        csv.addValue(valueOrNaN(p.torque));
        csv.addValue(valueOrNaN(p.velocity));
        csv.addValue(valueOrNaN(p.current));
        csv.addValue(valueOrNaN(p.busCurrent));
        csv.addValue(valueOrNaN(p.busVoltage));
        csv.addValue(valueOrNaN(p.mechPower));
        csv.addValue(valueOrNaN(p.electricPower));
        csv.addValue(valueOrNaN(p.efficiency));
        csv.addValue(valueOrNaN(p.heatLosses));
        csv.endRow();
    };
    if (noLoad)
        addRow(*noLoad, TestSample::kNaN);
    for (const PerfPoint &p : points)
        addRow(p, p.brakeCurrent);
    return csv.commit(error);
}

/// The rows of [from, to) seconds of a recording.
template<typename Row>
void forEachRow(const TestSamples &samples, double from, double to, Row row)
{
    auto it = std::lower_bound(samples.begin(), samples.end(), from,
                               [](const TestSample &s, double t) { return s.t < t; });
    for (; it != samples.end() && it->t < to; ++it)
        row(*it);
}

/// A No-load or Loaded step, timed from its start.
bool writeVelocityStep(const QString &path, const PerfStageRecording &recording, int index,
                       int logRateHz, QString *error)
{
    CsvWriter csv(path);
    if (!csv.open({QStringLiteral("time"), QStringLiteral("position"),
                   QStringLiteral("position_ref"), QStringLiteral("velocity"),
                   QStringLiteral("velocity_ref"), QStringLiteral("torque"),
                   QStringLiteral("torque_ref"), QStringLiteral("torque_dyno"),
                   QStringLiteral("current"), QStringLiteral("temperature"),
                   QStringLiteral("bus_voltage"), QStringLiteral("bus_current")},
                  error)) {
        return false;
    }
    const PerfStageSpec &spec = recording.spec;
    const double start = spec.stepStart(index);
    RowThinner thinner(logRateHz);
    forEachRow(recording.samples, start, spec.stepStart(index + 1), [&](const TestSample &s) {
        const double t = s.t - start;
        if (!thinner.keep(t))
            return;
        csv.addValue(t, 6);
        csv.addValue(s.position);
        csv.addValue(s.positionRef);
        csv.addValue(s.velocity);
        csv.addValue(s.velocityRef);
        csv.addValue(s.torque);
        csv.addValue(s.torqueRef);
        csv.addValue(s.torqueDyno);
        csv.addValue(performance::measuredCurrent(spec, s));
        csv.addValue(s.temperature);
        csv.addValue(s.busVoltage);
        csv.addValue(s.busCurrent);
        csv.endRow();
    });
    return csv.commit(error);
}

/// The whole Stall stage, timed from its start.
bool writeStall(const QString &path, const PerfStageRecording &recording, int logRateHz,
                QString *error)
{
    CsvWriter csv(path);
    if (!csv.open({QStringLiteral("time"), QStringLiteral("current_ref"),
                   QStringLiteral("current"), QStringLiteral("position"),
                   QStringLiteral("velocity"), QStringLiteral("torque"),
                   QStringLiteral("torque_ref"), QStringLiteral("torque_dyno"),
                   QStringLiteral("temperature"), QStringLiteral("bus_voltage"),
                   QStringLiteral("bus_current")},
                  error)) {
        return false;
    }
    const PerfStageSpec &spec = recording.spec;
    RowThinner thinner(logRateHz);
    for (const TestSample &s : recording.samples) {
        if (!thinner.keep(s.t))
            continue;
        csv.addValue(s.t, 6);
        csv.addValue(performance::currentRef(spec, s.t));
        csv.addValue(performance::measuredCurrent(spec, s));
        csv.addValue(s.position);
        csv.addValue(s.velocity);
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

QString performanceStepFile(double brakeCurrent)
{
    return QString::fromLatin1(kPerformanceStepFilePrefix) + QString::number(brakeCurrent, 'f', 2)
            + QStringLiteral(".csv");
}

QString savePerformance(const QString &root, const PerformanceRecord &record,
                        const PerfRecordings &recordings, int logRateHz, QString *error)
{
    const QString folder =
            createTestFolder(root, TestType::Performance, record.testName, record.started, error);
    if (folder.isEmpty())
        return QString();
    const QDir dir(folder);
    bool ok = writeTextFile(dir.filePath(QStringLiteral("params.yaml")), paramsYaml(record), error)
            && writeSummary(dir.filePath(QString::fromLatin1(kPerformanceSummaryFile)),
                            record.analysis.noLoad, record.analysis.points, error);
    if (ok && recordings.noLoad && record.analysis.noLoad) {
        ok = writeVelocityStep(dir.filePath(QString::fromLatin1(kPerformanceNoLoadFile)),
                               *recordings.noLoad, 0, logRateHz, error);
    }
    if (recordings.loaded) {
        for (const PerfPoint &p : record.analysis.points) {
            if (!ok)
                break;
            ok = writeVelocityStep(dir.filePath(performanceStepFile(p.brakeCurrent)),
                                   *recordings.loaded, p.index, logRateHz, error);
        }
    }
    if (ok && recordings.stall && !recordings.stall->samples.empty()) {
        ok = writeStall(dir.filePath(QString::fromLatin1(kPerformanceStallFile)),
                        *recordings.stall, logRateHz, error);
    }
    if (!ok) {
        // A folder missing some of its files would show up as a broken test later.
        QDir(folder).removeRecursively();
        return QString();
    }
    return folder;
}

} // namespace storage
