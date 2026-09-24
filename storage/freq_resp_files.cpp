#include "storage/freq_resp_files.h"

#include "storage/test_storage.h"

#include <QDir>

#include <yaml-cpp/yaml.h>

namespace storage {

namespace {

std::string paramsYaml(const FreqRespRecord &record)
{
    YAML::Emitter out;
    beginParams(out, TestType::FreqResp, record);

    out << YAML::Key << "conditions" << YAML::Value << YAML::BeginMap;
    emitHeaderConditions(out, record);
    out << YAML::Key << "ref_value" << YAML::Value << static_cast<int>(record.spec.ref);
    emitNumber(out, "amplitude", record.spec.amplitude);
    emitNumber(out, "first_freq", record.spec.firstFreq);
    emitNumber(out, "last_freq", record.spec.lastFreq);
    emitNumber(out, "step_freq", record.spec.stepFreq);
    emitNumber(out, "kp", record.spec.kp);
    emitNumber(out, "kd", record.spec.kd);
    out << YAML::EndMap;

    const FreqRespResults &r = record.results;
    out << YAML::Key << "num_results" << YAML::Value << YAML::BeginMap;
    emitNumber(out, "bandwidth", r.bandwidth);
    emitNumber(out, "resonant_freq", r.resonantFreq);
    emitNumber(out, "resonant_peak", r.resonantPeak);
    emitNumber(out, "phase_margin", r.phaseMargin);
    emitNumber(out, "freq_90", r.freq90);
    out << YAML::EndMap;
    out << YAML::EndMap;
    return finishParams(out);
}

bool writeSummary(const QString &path, const std::vector<FreqRespStep> &steps, QString *error)
{
    CsvWriter csv(path);
    if (!csv.open({QStringLiteral("freq"), QStringLiteral("amp"), QStringLiteral("phase")},
                  error)) {
        return false;
    }
    for (const FreqRespStep &step : steps) {
        if (step.partial)
            continue;
        csv.addValue(step.frequency);
        csv.addValue(step.point.amplitudeRatio.value_or(TestSample::kNaN));
        csv.addValue(step.point.phase.value_or(TestSample::kNaN));
        csv.endRow();
    }
    return csv.commit(error);
}

bool writeStep(const QString &path, RefValue ref, const FreqRespStep &step, int logRateHz,
               QString *error)
{
    CsvWriter csv(path);
    // ref and real repeat the pair of the quantity the test drives, as the prototype's
    // files hold them; the full set follows (REQ-FR-10).
    if (!csv.open({QStringLiteral("time"), QStringLiteral("ref"), QStringLiteral("real"),
                   QStringLiteral("position"), QStringLiteral("position_ref"),
                   QStringLiteral("velocity"), QStringLiteral("velocity_ref"),
                   QStringLiteral("torque"), QStringLiteral("torque_ref"),
                   QStringLiteral("torque_dyno"), QStringLiteral("temperature"),
                   QStringLiteral("bus_voltage")},
                  error)) {
        return false;
    }
    RowThinner thinner(logRateHz);
    for (const TestSample &s : step.samples) {
        // Only the sine is kept, timed from its start, as freq_response.py records it.
        if (s.t <= FreqRespSpec::kIdleS)
            continue;
        const double t = s.t - FreqRespSpec::kIdleS;
        if (!thinner.keep(t))
            continue;
        csv.addValue(t, 6);
        csv.addValue(test_recording::commanded(ref, s));
        csv.addValue(test_recording::measured(ref, s));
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

QString freqRespStepFile(int index)
{
    return QString::fromLatin1(kFreqRespStepFilePrefix) + QString::number(index)
            + QStringLiteral(".csv");
}

QString saveFreqResp(const QString &root, const FreqRespRecord &record,
                     const std::vector<FreqRespStep> &steps, int logRateHz, QString *error)
{
    const QString folder =
            createTestFolder(root, TestType::FreqResp, record.testName, record.started, error);
    if (folder.isEmpty())
        return QString();
    const QDir dir(folder);
    bool ok = writeTextFile(dir.filePath(QStringLiteral("params.yaml")), paramsYaml(record), error)
            && writeSummary(dir.filePath(QString::fromLatin1(kFreqRespSummaryFile)), steps, error);
    for (size_t i = 0; ok && i < steps.size(); ++i) {
        ok = writeStep(dir.filePath(freqRespStepFile(static_cast<int>(i))), record.spec.ref,
                       steps[i], logRateHz, error);
    }
    if (!ok) {
        // A folder missing some of its files would show up as a broken test later.
        QDir(folder).removeRecursively();
        return QString();
    }
    return folder;
}

} // namespace storage
