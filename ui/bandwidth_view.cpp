#include "ui/bandwidth_view.h"

#include "storage/bandwidth_files.h"
#include "ui/freq_resp_view.h"
#include "ui/test_result_view.h"
#include "ui/traj_resp_view.h"

#include <QCoreApplication>
#include <QDir>
#include <QRegularExpression>

#include <algorithm>
#include <cmath>
#include <optional>

namespace bandwidth_view {

namespace {

namespace view = traj_resp_view;

QString translated(const char *text)
{
    return QCoreApplication::translate("bandwidth_view", text);
}

const QString kMapId = QStringLiteral("map");

/// A gain as the grid has it: rounded to nine decimals, the way
/// bandwidth::gainValues() makes them, so 0.1 + 2 * 0.1 is the 0.3 of a file name.
double roundedGain(double value)
{
    return std::round(value * 1e9) / 1e9;
}

std::optional<double> numResult(const storage::TestParams &params, const QString &path)
{
    for (const storage::ParamValue &value : params.numResults) {
        if (value.path == path)
            return value.number;
    }
    return std::nullopt;
}

/// The frequency response file of one pair, as the folder has it.
struct PairFile
{
    double kp = 0.0;
    double kd = 0.0;
    QString file;
};

/// The pairs with a file in `folder`, Kp outer and Kd inner as they were run. Read
/// from the file names rather than the conditions, so a test cut short lists the
/// pairs it reached and the prototype's examples list theirs.
QVector<PairFile> pairFiles(const QString &folder)
{
    static const QRegularExpression pattern(QStringLiteral("^freq_resp_kp(.+)_kd(.+)\\.csv$"));
    QVector<PairFile> pairs;
    const QStringList files =
            QDir(folder).entryList({QStringLiteral("freq_resp_kp*_kd*.csv")}, QDir::Files);
    for (const QString &file : files) {
        const QRegularExpressionMatch match = pattern.match(file);
        if (!match.hasMatch())
            continue;
        bool kpOk = false;
        bool kdOk = false;
        const double kp = match.captured(1).toDouble(&kpOk);
        const double kd = match.captured(2).toDouble(&kdOk);
        if (kpOk && kdOk && std::isfinite(kp) && std::isfinite(kd))
            pairs.push_back({roundedGain(kp), roundedGain(kd), file});
    }
    std::sort(pairs.begin(), pairs.end(), [](const PairFile &a, const PairFile &b) {
        return a.kp != b.kp ? a.kp < b.kp : a.kd < b.kd;
    });
    return pairs;
}

/// The different gains of `values`, ascending.
QVector<double> distinctGains(const QVector<double> &values)
{
    QVector<double> out;
    for (double value : values) {
        if (std::isfinite(value))
            out << roundedGain(value);
    }
    std::sort(out.begin(), out.end());
    out.erase(std::unique(out.begin(), out.end()), out.end());
    return out;
}

class BandwidthResultView final : public TestResultView
{
public:
    QString title() const override
    {
        return translated(QT_TRANSLATE_NOOP("bandwidth_view", "Bandwidth"));
    }

    QVector<PlotKind> plotKinds(const storage::TestParams &,
                                const QString &folder) const override
    {
        QVector<PlotKind> kinds;
        PlotKind map;
        map.id = kMapId;
        map.name = translated(QT_TRANSLATE_NOOP("bandwidth_view", "Bandwidth Map"));
        map.fileTag = QStringLiteral("BandwidthMap");
        map.csvFile = QString::fromLatin1(storage::kBandwidthSummaryFile);
        map.trajectory = false;
        kinds << map;

        for (const PairFile &pair : pairFiles(folder)) {
            const QString kp = view::formatNumber(pair.kp, 6);
            const QString kd = view::formatNumber(pair.kd, 6);
            PlotKind bode;
            // The same pair of another test has the same id in compare mode.
            bode.id = QStringLiteral("bode:%1:%2").arg(kp, kd);
            bode.name = translated(QT_TRANSLATE_NOOP("bandwidth_view", "Bode Kp %1 Kd %2"))
                                .arg(kp, kd);
            bode.fileTag = QStringLiteral("Bode_Kp%1_Kd%2").arg(kp, kd);
            bode.csvFile = pair.file;
            bode.trajectory = false;
            kinds << bode;
        }
        return kinds;
    }

    PlotPicture picture(const PlotKind &kind, const storage::CsvTable &table,
                        const storage::TestParams &params, PlotSignal,
                        AngleUnit unit) const override
    {
        if (kind.id == kMapId)
            return mapPicture(table, params);
        // A pair's file is the frequency response of a Frequency Response test under
        // other column names (REQ-BW-11).
        return freq_resp_view::bodePicture(table, unit, QStringLiteral("ampl_ratio"),
                                           QStringLiteral("phase_shift"));
    }

private:
    static PlotPicture mapPicture(const storage::CsvTable &table,
                                  const storage::TestParams &params)
    {
        PlotPicture picture;
        const QString kpLabel = QStringLiteral("Kp");
        const QString kdLabel = QStringLiteral("Kd");
        const QString bandwidthLabel =
                translated(QT_TRANSLATE_NOOP("bandwidth_view", "Bandwidth, Hz"));
        picture.xLabel = kpLabel;
        picture.yLabels = {kdLabel};
        picture.keyColumn = QStringLiteral("kp");
        // The gains have no unit.
        picture.xSuffix = QString();

        const QVector<double> kp = table.column(QStringLiteral("kp"));
        const QVector<double> kd = table.column(QStringLiteral("kd"));
        const QVector<double> bandwidth = table.column(QStringLiteral("bandwidth"));
        ResultPlotController::GridMap map;
        map.xs = distinctGains(kp);
        map.ys = distinctGains(kd);
        if (map.xs.isEmpty() || map.ys.isEmpty() || bandwidth.size() != kp.size()
            || kd.size() != kp.size()) {
            return picture;
        }
        map.xLabel = kpLabel;
        map.yLabel = kdLabel;
        map.valueLabel = bandwidthLabel;
        map.xColumn = QStringLiteral("kp");
        map.yColumn = QStringLiteral("kd");
        map.valueColumn = QStringLiteral("bandwidth");

        // Pairs the test did not get to, and pairs with no bandwidth, stay empty.
        const auto columns = static_cast<int>(map.xs.size());
        map.cells = QVector<double>(columns * map.ys.size(), qQNaN());
        for (int row = 0; row < kp.size(); ++row) {
            if (!std::isfinite(kp.at(row)) || !std::isfinite(kd.at(row)))
                continue;
            const auto x = static_cast<int>(map.xs.indexOf(roundedGain(kp.at(row))));
            const auto y = static_cast<int>(map.ys.indexOf(roundedGain(kd.at(row))));
            if (x >= 0 && y >= 0)
                map.cells[y * columns + x] = bandwidth.at(row);
        }

        // The pair the test found best (REQ-BW-07), outlined.
        const std::optional<double> bestKp = numResult(params, QStringLiteral("best_kp"));
        const std::optional<double> bestKd = numResult(params, QStringLiteral("best_kd"));
        if (bestKp && bestKd) {
            map.bestX = static_cast<int>(map.xs.indexOf(roundedGain(*bestKp)));
            map.bestY = static_cast<int>(map.ys.indexOf(roundedGain(*bestKd)));
            if (map.bestX < 0 || map.bestY < 0)
                map.bestX = map.bestY = -1;
        }
        picture.maps << map;
        return picture;
    }
};

} // namespace

const TestResultView &resultView()
{
    static const BandwidthResultView kView;
    return kView;
}

} // namespace bandwidth_view
