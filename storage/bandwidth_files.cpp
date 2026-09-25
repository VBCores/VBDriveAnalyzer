#include "storage/bandwidth_files.h"

#include "storage/test_storage.h"

#include <QDir>

#include <yaml-cpp/yaml.h>

#include <cmath>

namespace storage {

namespace {

/// A gain as a file name carries it: up to six decimals, trailing zeros dropped but
/// one kept, so 10 is "10.0" and 0.025 is "0.025".
QString gainText(double value)
{
    QString text = QString::number(value, 'f', 6);
    while (text.endsWith(QLatin1Char('0')) && !text.endsWith(QLatin1String(".0")))
        text.chop(1);
    return text;
}

std::string paramsYaml(const BandwidthRecord &record)
{
    YAML::Emitter out;
    beginParams(out, TestType::Bandwidth, record);

    const BandwidthSpec &spec = record.spec;
    out << YAML::Key << "conditions" << YAML::Value << YAML::BeginMap;
    emitHeaderConditions(out, record);
    out << YAML::Key << "ref_value" << YAML::Value << static_cast<int>(spec.ref);
    emitNumber(out, "amplitude", spec.amplitude);
    emitNumber(out, "first_freq", spec.firstFreq);
    emitNumber(out, "last_freq", spec.lastFreq);
    emitNumber(out, "step_freq", spec.stepFreq);
    emitNumber(out, "first_kp", spec.firstKp);
    emitNumber(out, "last_kp", spec.lastKp);
    emitNumber(out, "step_kp", spec.stepKp);
    emitNumber(out, "first_kd", spec.firstKd);
    emitNumber(out, "last_kd", spec.lastKd);
    emitNumber(out, "step_kd", spec.stepKd);
    out << YAML::EndMap;

    const BandwidthResults &r = record.results;
    out << YAML::Key << "num_results" << YAML::Value << YAML::BeginMap;
    emitNumber(out, "best_kp", r.bestKp);
    emitNumber(out, "best_kd", r.bestKd);
    emitNumber(out, "best_bandwidth", r.bestBandwidth);
    out << YAML::EndMap;
    out << YAML::EndMap;
    return finishParams(out);
}

bool writeSummary(const QString &path, const std::vector<BandwidthPair> &pairs, QString *error)
{
    CsvWriter csv(path);
    if (!csv.open({QStringLiteral("kp"), QStringLiteral("kd"), QStringLiteral("bandwidth")},
                  error)) {
        return false;
    }
    for (const BandwidthPair &pair : pairs) {
        csv.addValue(pair.kp);
        csv.addValue(pair.kd);
        csv.addValue(pair.bandwidth.value_or(TestSample::kNaN));
        csv.endRow();
    }
    return csv.commit(error);
}

bool writePair(const QString &path, const BandwidthPair &pair, QString *error)
{
    CsvWriter csv(path);
    if (!csv.open({QStringLiteral("freq"), QStringLiteral("ampl_ratio"),
                   QStringLiteral("phase_shift")},
                  error)) {
        return false;
    }
    for (const FreqRespPoint &point : pair.points) {
        csv.addValue(point.frequency);
        csv.addValue(point.amplitudeRatio.value_or(TestSample::kNaN));
        csv.addValue(point.phase.value_or(TestSample::kNaN));
        csv.endRow();
    }
    return csv.commit(error);
}

} // namespace

QString bandwidthPairFile(double kp, double kd)
{
    return QStringLiteral("freq_resp_kp") + gainText(kp) + QStringLiteral("_kd") + gainText(kd)
            + QStringLiteral(".csv");
}

QString saveBandwidth(const QString &root, const BandwidthRecord &record,
                      const std::vector<BandwidthPair> &pairs, QString *error)
{
    const QString folder =
            createTestFolder(root, TestType::Bandwidth, record.testName, record.started, error);
    if (folder.isEmpty())
        return QString();
    const QDir dir(folder);
    bool ok = writeTextFile(dir.filePath(QStringLiteral("params.yaml")), paramsYaml(record), error)
            && writeSummary(dir.filePath(QString::fromLatin1(kBandwidthSummaryFile)), pairs,
                            error);
    for (size_t i = 0; ok && i < pairs.size(); ++i)
        ok = writePair(dir.filePath(bandwidthPairFile(pairs[i].kp, pairs[i].kd)), pairs[i], error);
    if (!ok) {
        // A folder missing some of its files would show up as a broken test later.
        QDir(folder).removeRecursively();
        return QString();
    }
    return folder;
}

} // namespace storage
