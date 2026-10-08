#include "ui/freq_resp_view.h"

#include "analysis/freq_resp_analysis.h"
#include "control/freq_response.h"
#include "core/units.h"
#include "storage/freq_resp_files.h"
#include "ui/metric_names.h"
#include "ui/test_result_view.h"
#include "ui/traj_resp_view.h"

#include <QCoreApplication>
#include <QDir>
#include <QFileInfo>

#include <cmath>

namespace freq_resp_view {

namespace {

namespace view = traj_resp_view;

QString translated(const char *text)
{
    return QCoreApplication::translate("freq_resp_view", text);
}

const QString kBodeId = QStringLiteral("bode");

/// The finite range of `values`; false when there is none.
bool finiteRange(const QVector<double> &values, double *lowest, double *highest)
{
    bool found = false;
    for (double value : values) {
        if (!std::isfinite(value))
            continue;
        *lowest = found ? std::min(*lowest, value) : value;
        *highest = found ? std::max(*highest, value) : value;
        found = true;
    }
    return found;
}

class FreqRespResultView final : public TestResultView
{
public:
    QString title() const override
    {
        return translated(QT_TRANSLATE_NOOP("freq_resp_view", "Frequency Response"));
    }

    QVector<storage::ParamValue> shownNumResults(const storage::TestParams &params) const override
    {
        // Older tests still hold these in params.yaml; they are no longer computed.
        const QStringList dropped = {QStringLiteral("phase_margin"), QStringLiteral("freq_90"),
                                     QStringLiteral("freq_at_minus_90")};
        QVector<storage::ParamValue> results;
        for (const storage::ParamValue &value : params.numResults) {
            if (!dropped.contains(value.path))
                results << value;
        }
        return results;
    }

    QVector<PlotKind> plotKinds(const storage::TestParams &params,
                                const QString &folder) const override
    {
        QVector<PlotKind> kinds;
        PlotKind bode;
        bode.id = kBodeId;
        bode.name = translated(QT_TRANSLATE_NOOP("freq_resp_view", "Bode"));
        bode.fileTag = QStringLiteral("Bode");
        bode.csvFile = QString::fromLatin1(storage::kFreqRespSummaryFile);
        bode.trajectory = false;
        kinds << bode;

        // The steps are numbered in the order the frequencies were swept; a test cut
        // short has recordings of the steps it reached.
        const std::vector<double> frequencies = freq_response::frequencies(
                params.conditionNumber(QStringLiteral("first_freq")).value_or(0.0),
                params.conditionNumber(QStringLiteral("last_freq")).value_or(0.0),
                params.conditionNumber(QStringLiteral("step_freq")).value_or(0.0));
        const QDir dir(folder);
        for (size_t i = 0; i < frequencies.size(); ++i) {
            const QString file = storage::freqRespStepFile(static_cast<int>(i));
            if (!QFileInfo::exists(dir.filePath(file)))
                continue;
            const double frequency = frequencies[i];
            PlotKind sine;
            // Rounded, so 0.1 + 2 * 0.1 matches 0.3 of another test.
            sine.id = QStringLiteral("sin:") + view::formatNumber(frequency, 6);
            sine.name = translated(QT_TRANSLATE_NOOP("freq_resp_view", "Sin %1 Hz"))
                                .arg(view::formatNumber(frequency, 3));
            sine.fileTag = QStringLiteral("Sin%1Hz").arg(view::formatNumber(frequency, 3));
            sine.csvFile = file;
            kinds << sine;
        }
        return kinds;
    }

    PlotPicture picture(const PlotKind &kind, const storage::CsvTable &table,
                        const storage::TestParams &params, PlotSignal signal,
                        AngleUnit unit) const override
    {
        if (kind.id != kBodeId) {
            // A step is a recording over time like a Trajectory Response test.
            const view::SignalPlot plot = view::signalPlot(table, params, signal, unit);
            PlotPicture picture;
            picture.xLabel = plot.xLabel;
            picture.yLabels = {plot.yLabel};
            picture.keyColumn = plot.keyColumn;
            picture.xSuffix =
                    QLatin1Char(' ') + metric_names::unitText(metric_names::Quantity::Time);
            picture.series = plot.series;
            return picture;
        }
        return bodePicture(table, unit, QStringLiteral("amp"), QStringLiteral("phase"));
    }
};

} // namespace

const TestResultView &resultView()
{
    static const FreqRespResultView kView;
    return kView;
}

PlotPicture bodePicture(const storage::CsvTable &table, AngleUnit unit,
                        const QString &amplitudeColumn, const QString &phaseColumn)
{
    PlotPicture picture;
    picture.xLabel = translated(QT_TRANSLATE_NOOP("freq_resp_view", "f, Hz"));
    picture.yLabels = {translated(QT_TRANSLATE_NOOP("freq_resp_view", "Amplitude ratio")),
                       translated(QT_TRANSLATE_NOOP("freq_resp_view", "Phase, %1"))
                               .arg(units::angleUnitText(unit))};
    picture.keyColumn = QStringLiteral("freq_hz");
    picture.xSuffix = QLatin1Char(' ') + metric_names::unitText(metric_names::Quantity::Frequency);
    // The amplitude from zero to just over its peak; the phase over a half turn of lag.
    ResultPlotController::ValueScale ratioScale;
    ratioScale.lower = 0.0;
    ratioScale.margin = 0.1;
    ResultPlotController::ValueScale phaseScale;
    phaseScale.lower = units::fromRadians(-units::kPi, unit);
    phaseScale.upper = 0.0;
    picture.valueScales = {ratioScale, phaseScale};

    const QVector<double> frequency = table.column(QStringLiteral("freq"));
    const QVector<double> amplitude = table.column(amplitudeColumn);
    QVector<double> phase = table.column(phaseColumn);
    double lowest = 0.0;
    double highest = 0.0;
    if (frequency.isEmpty() || !finiteRange(amplitude, &lowest, &highest))
        return picture;

    ResultPlotController::Series ratio;
    ratio.name = translated(QT_TRANSLATE_NOOP("freq_resp_view", "Amplitude ratio"));
    ratio.csvColumn = QStringLiteral("amp");
    ratio.keys = frequency;
    ratio.values = amplitude;
    ratio.markers = true;
    picture.series << ratio;

    // The -3 dB level the bandwidth is read at (REQ-FR-06).
    if (finiteRange(frequency, &lowest, &highest)) {
        ResultPlotController::Series level;
        level.name = QStringLiteral("0.7071");
        level.keys = {lowest, highest};
        level.values = {analysis::kBandwidthLevel, analysis::kBandwidthLevel};
        level.guide = true;
        picture.series << level;
    }

    if (finiteRange(phase, &lowest, &highest)) {
        for (double &value : phase)
            value = units::fromRadians(value, unit);
        ResultPlotController::Series shift;
        shift.name = translated(QT_TRANSLATE_NOOP("freq_resp_view", "Phase"));
        shift.csvColumn = unit == AngleUnit::Degrees ? QStringLiteral("phase_deg")
                                                     : QStringLiteral("phase_rad");
        shift.keys = frequency;
        shift.values = phase;
        shift.markers = true;
        shift.panel = 1;
        // Shown and hidden with the amplitude of its test.
        shift.inLegend = false;
        picture.series << shift;
    }
    return picture;
}

} // namespace freq_resp_view
