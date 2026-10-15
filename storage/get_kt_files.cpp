#include "storage/get_kt_files.h"

#include "storage/test_storage.h"

#include <QDir>

#include <yaml-cpp/yaml.h>

#include <algorithm>

namespace storage {

namespace {

std::string paramsYaml(const GetKtRecord &record)
{
    YAML::Emitter out;
    beginParams(out, TestType::GetKt, record);

    out << YAML::Key << "conditions" << YAML::Value << YAML::BeginMap;
    emitHeaderConditions(out, record);
    emitNumber(out, "first_current", record.spec.firstCurrent);
    emitNumber(out, "last_current", record.spec.lastCurrent);
    emitNumber(out, "step_current", record.spec.stepCurrent);
    out << YAML::EndMap;

    const GetKtResults &r = record.analysis.results;
    out << YAML::Key << "num_results" << YAML::Value << YAML::BeginMap;
    out << YAML::Key << "k_t" << YAML::Value << YAML::BeginMap;
    emitNumber(out, "plus", r.ktPlus);
    emitNumber(out, "minus", r.ktMinus);
    emitNumber(out, "mean", r.ktMean);
    emitNumber(out, "max_rel_error", r.maxRelError);
    out << YAML::EndMap;
    out << YAML::EndMap;
    out << YAML::EndMap;
    return finishParams(out);
}

double valueOrNaN(const std::optional<double> &value)
{
    return value.value_or(TestSample::kNaN);
}

bool writeSummary(const QString &path, const GetKtAnalysis &analysis, QString *error)
{
    CsvWriter csv(path);
    if (!csv.open({QStringLiteral("current"), QStringLiteral("torque_dyno"),
                   QStringLiteral("kt_plus"), QStringLiteral("kt_minus"),
                   QStringLiteral("torque_approx"), QStringLiteral("current_minus"),
                   QStringLiteral("torque_minus"), QStringLiteral("kt_step")},
                  error)) {
        return false;
    }
    const std::optional<double> &kt = analysis.results.ktPlus;
    for (const GetKtStep &step : analysis.steps) {
        csv.addValue(valueOrNaN(step.iPlus));
        csv.addValue(valueOrNaN(step.tauPlus));
        csv.addValue(valueOrNaN(step.ktPlus));
        csv.addValue(valueOrNaN(step.ktMinus));
        csv.addValue(kt && step.iPlus ? *kt * *step.iPlus : TestSample::kNaN);
        // The backward half-wave as it was measured, signs and all, for the results
        // card to plot both directions.
        csv.addValue(valueOrNaN(step.iMinus));
        csv.addValue(valueOrNaN(step.tauMinus));
        csv.addValue(valueOrNaN(step.ktStep));
        csv.endRow();
    }
    return csv.commit(error);
}

bool writeDeviation(const QString &path, const GetKtAnalysis &analysis, QString *error)
{
    CsvWriter csv(path);
    if (!csv.open({QStringLiteral("ref_current"), QStringLiteral("torque_plus"),
                   QStringLiteral("torque_minus")},
                  error)) {
        return false;
    }
    for (const GetKtStep &step : analysis.steps) {
        csv.addValue(step.refCurrent);
        csv.addValue(valueOrNaN(step.tauPlus));
        // As deviation.py records it: the size of the backward torque, so that both
        // directions compare with the same set-point.
        csv.addValue(step.tauMinus ? -*step.tauMinus : TestSample::kNaN);
        csv.endRow();
    }
    return csv.commit(error);
}

bool writeStep(const QString &path, const GetKtSpec &spec, const GetKtStep &step,
               const TestSamples &samples, int logRateHz, QString *error)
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
    const double end = step.start + GetKtSpec::stepDuration();
    auto it = std::lower_bound(samples.begin(), samples.end(), step.start,
                               [](const TestSample &s, double t) { return s.t < t; });
    RowThinner thinner(logRateHz);
    for (; it != samples.end() && it->t < end; ++it) {
        const TestSample &s = *it;
        const double t = s.t - step.start;
        if (!thinner.keep(t))
            continue;
        csv.addValue(t, 6);
        csv.addValue(get_kt::currentRef(spec, s.t));
        csv.addValue(analysis::measuredCurrent(s));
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

QString getKtStepFile(int index)
{
    return QString::fromLatin1(kGetKtStepFilePrefix) + QString::number(index)
            + QStringLiteral(".csv");
}

QString saveGetKt(const QString &root, const GetKtRecord &record, const TestSamples &samples,
                  int logRateHz, QString *error)
{
    const QString folder =
            createTestFolder(root, TestType::GetKt, record.testName, record.started, error);
    if (folder.isEmpty())
        return QString();
    const QDir dir(folder);
    bool ok = writeTextFile(dir.filePath(QStringLiteral("params.yaml")), paramsYaml(record), error)
            && writeSummary(dir.filePath(QString::fromLatin1(kGetKtSummaryFile)),
                            record.analysis, error)
            && writeDeviation(dir.filePath(QString::fromLatin1(kGetKtDeviationFile)),
                              record.analysis, error);
    for (const GetKtStep &step : record.analysis.steps) {
        if (!ok)
            break;
        ok = writeStep(dir.filePath(getKtStepFile(step.index)), record.spec, step, samples,
                       logRateHz, error);
    }
    if (!ok) {
        // A folder missing some of its files would show up as a broken test later.
        QDir(folder).removeRecursively();
        return QString();
    }
    return folder;
}

} // namespace storage
