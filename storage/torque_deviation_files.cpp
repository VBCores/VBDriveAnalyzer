#include "storage/torque_deviation_files.h"

#include "storage/test_storage.h"

#include <QDir>

#include <yaml-cpp/yaml.h>

#include <algorithm>

namespace storage {

namespace {

std::string paramsYaml(const TorqueDevRecord &record)
{
    YAML::Emitter out;
    beginParams(out, TestType::TorqueDeviation, record);

    out << YAML::Key << "conditions" << YAML::Value << YAML::BeginMap;
    emitHeaderConditions(out, record);
    emitNumber(out, "first_torque", record.spec.firstTorque);
    emitNumber(out, "last_torque", record.spec.lastTorque);
    emitNumber(out, "step_torque", record.spec.stepTorque);
    out << YAML::EndMap;

    const TorqueDevResults &r = record.analysis.results;
    out << YAML::Key << "num_results" << YAML::Value << YAML::BeginMap;
    out << YAML::Key << "max_abs_deviation" << YAML::Value << YAML::BeginMap;
    emitNumber(out, "plus", r.maxAbsPlus);
    emitNumber(out, "minus", r.maxAbsMinus);
    out << YAML::EndMap;
    out << YAML::Key << "max_rel_deviation" << YAML::Value << YAML::BeginMap;
    emitNumber(out, "plus", r.maxRelPlus);
    emitNumber(out, "minus", r.maxRelMinus);
    out << YAML::EndMap;
    out << YAML::EndMap;
    out << YAML::EndMap;
    return finishParams(out);
}

bool writeSummary(const QString &path, const TorqueDevAnalysis &analysis, QString *error)
{
    CsvWriter csv(path);
    if (!csv.open({QStringLiteral("ref_torque"), QStringLiteral("torque_plus"),
                   QStringLiteral("torque_minus")},
                  error)) {
        return false;
    }
    for (const TorqueDevStep &step : analysis.steps) {
        csv.addValue(step.refTorque);
        csv.addValue(step.tauPlus.value_or(TestSample::kNaN));
        csv.addValue(step.tauMinus.value_or(TestSample::kNaN));
        csv.endRow();
    }
    return csv.commit(error);
}

bool writeStep(const QString &path, const TorqueDevStep &step, const TestSamples &samples,
               int logRateHz, QString *error)
{
    CsvWriter csv(path);
    if (!csv.open({QStringLiteral("time"), QStringLiteral("position"),
                   QStringLiteral("velocity"), QStringLiteral("torque"),
                   QStringLiteral("torque_ref"), QStringLiteral("torque_dyno"),
                   QStringLiteral("temperature"), QStringLiteral("bus_voltage"),
                   QStringLiteral("bus_current")},
                  error)) {
        return false;
    }
    const double end = step.start + TorqueDevSpec::stepDuration();
    auto it = std::lower_bound(samples.begin(), samples.end(), step.start,
                               [](const TestSample &s, double t) { return s.t < t; });
    RowThinner thinner(logRateHz);
    for (; it != samples.end() && it->t < end; ++it) {
        const TestSample &s = *it;
        const double t = s.t - step.start;
        if (!thinner.keep(t))
            continue;
        csv.addValue(t, 6);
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

QString torqueDevStepFile(int index)
{
    return QString::fromLatin1(kTorqueDevStepFilePrefix) + QString::number(index)
            + QStringLiteral(".csv");
}

QString saveTorqueDeviation(const QString &root, const TorqueDevRecord &record,
                            const TestSamples &samples, int logRateHz, QString *error)
{
    const QString folder = createTestFolder(root, TestType::TorqueDeviation, record.testName,
                                            record.started, error);
    if (folder.isEmpty())
        return QString();
    const QDir dir(folder);
    bool ok = writeTextFile(dir.filePath(QStringLiteral("params.yaml")), paramsYaml(record), error)
            && writeSummary(dir.filePath(QString::fromLatin1(kTorqueDevSummaryFile)),
                            record.analysis, error);
    for (const TorqueDevStep &step : record.analysis.steps) {
        if (!ok)
            break;
        ok = writeStep(dir.filePath(torqueDevStepFile(step.index)), step, samples, logRateHz,
                       error);
    }
    if (!ok) {
        // A folder missing some of its files would show up as a broken test later.
        QDir(folder).removeRecursively();
        return QString();
    }
    return folder;
}

} // namespace storage
