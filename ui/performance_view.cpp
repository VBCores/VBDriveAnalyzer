#include "ui/performance_view.h"

#include "core/units.h"
#include "storage/performance_files.h"
#include "ui/metric_names.h"
#include "ui/test_result_view.h"
#include "ui/traj_resp_view.h"

#include <QCoreApplication>
#include <QDir>
#include <QFileInfo>
#include <QRegularExpression>

#include <algorithm>
#include <cmath>

namespace performance_view {

namespace {

namespace view = traj_resp_view;

QString translated(const char *text)
{
    return QCoreApplication::translate("performance_view", text);
}

const QString kCurvesId = QStringLiteral("curves");

std::optional<double> numResult(const storage::TestParams &params, const QString &path)
{
    for (const storage::ParamValue &value : params.numResults) {
        if (value.path == path)
            return value.number;
    }
    return std::nullopt;
}

/// The recording of one Loaded step, as the folder has it.
struct BrakeFile
{
    double current = 0.0;
    QString file;
};

/// The Loaded steps with a recording in `folder`, by brake current. Read from the
/// file names, so a test cut short lists the steps it reached.
QVector<BrakeFile> brakeFiles(const QString &folder)
{
    static const QRegularExpression pattern(
            QStringLiteral("^%1(.+)\\.csv$")
                    .arg(QString::fromLatin1(storage::kPerformanceStepFilePrefix)));
    QVector<BrakeFile> steps;
    const QStringList files = QDir(folder).entryList(
            {QString::fromLatin1(storage::kPerformanceStepFilePrefix) + QStringLiteral("*.csv")},
            QDir::Files);
    for (const QString &file : files) {
        const QRegularExpressionMatch match = pattern.match(file);
        bool ok = false;
        const double current = match.hasMatch() ? match.captured(1).toDouble(&ok) : 0.0;
        if (ok && std::isfinite(current))
            steps.push_back({current, file});
    }
    std::sort(steps.begin(), steps.end(),
              [](const BrakeFile &a, const BrakeFile &b) { return a.current < b.current; });
    return steps;
}

class PerformanceResultView final : public TestResultView
{
public:
    QString title() const override
    {
        return translated(QT_TRANSLATE_NOOP("performance_view", "Performance"));
    }

    QVector<storage::ParamValue> shownNumResults(const storage::TestParams &params) const override
    {
        // Whether a stage ran shows in its values: a dash for each one it did not.
        QVector<storage::ParamValue> results;
        for (const storage::ParamValue &value : params.numResults) {
            if (value.path.section(QLatin1Char('.'), -1) != QLatin1String("available"))
                results << value;
        }
        return results;
    }

    QVector<PlotSignal> plotSignals() const override
    {
        // The bus current is recorded with every step.
        return {PlotSignal::Position, PlotSignal::Velocity, PlotSignal::Torque,
                PlotSignal::BusCurrent, PlotSignal::Temperature, PlotSignal::BusVoltage};
    }

    QVector<PlotKind> plotKinds(const storage::TestParams &,
                                const QString &folder) const override
    {
        QVector<PlotKind> kinds;
        PlotKind curves;
        curves.id = kCurvesId;
        curves.name = translated(QT_TRANSLATE_NOOP("performance_view", "Performance Curves"));
        curves.fileTag = QStringLiteral("Performance_Curves");
        curves.csvFile = QString::fromLatin1(storage::kPerformanceSummaryFile);
        curves.trajectory = false;
        kinds << curves;

        // The recordings in the order the stages run; a stage that was skipped has
        // none.
        const QDir dir(folder);
        const auto addStage = [&kinds, &dir](const char *file, const QString &id,
                                             const QString &name, const QString &tag) {
            if (!QFileInfo::exists(dir.filePath(QString::fromLatin1(file))))
                return;
            PlotKind stage;
            stage.id = id;
            stage.name = name;
            stage.fileTag = tag;
            stage.csvFile = QString::fromLatin1(file);
            kinds << stage;
        };
        addStage(storage::kPerformanceNoLoadFile, QStringLiteral("no_load"),
                 translated(QT_TRANSLATE_NOOP("performance_view", "No-load")),
                 QStringLiteral("No_load"));
        for (const BrakeFile &step : brakeFiles(folder)) {
            const QString current = view::formatNumber(step.current, 3);
            PlotKind brake;
            // The same brake current of another test has the same id in compare mode.
            brake.id = QStringLiteral("brake:") + view::formatNumber(step.current, 6);
            brake.name = translated(QT_TRANSLATE_NOOP("performance_view", "Brake %1 A"))
                                 .arg(current);
            brake.fileTag = QStringLiteral("Brake%1A").arg(current);
            brake.csvFile = step.file;
            kinds << brake;
        }
        addStage(storage::kPerformanceStallFile, QStringLiteral("stall"),
                 translated(QT_TRANSLATE_NOOP("performance_view", "Stall")),
                 QStringLiteral("Stall"));
        return kinds;
    }

    PlotPicture picture(const PlotKind &kind, const storage::CsvTable &table,
                        const storage::TestParams &params, PlotSignal signal,
                        AngleUnit unit) const override
    {
        if (kind.id == kCurvesId)
            return curvesPicture(table, params, unit);
        const view::SignalPlot plot = view::signalPlot(table, params, signal, unit);
        PlotPicture picture;
        picture.xLabel = plot.xLabel;
        picture.yLabels = {plot.yLabel};
        picture.keyColumn = plot.keyColumn;
        picture.xSuffix = QLatin1Char(' ') + metric_names::unitText(metric_names::Quantity::Time);
        picture.series = plot.series;
        return picture;
    }

private:
    /// Velocity, current, mechanical power and efficiency over the DYN-200 torque, a
    /// point per Loaded step, the No-load point and the Stall point, each against a Y axis
    /// of its own as in performance.py (REQ-UI-RESULTS-07).
    static PlotPicture curvesPicture(const storage::CsvTable &table,
                                     const storage::TestParams &params, AngleUnit unit)
    {
        PlotPicture picture;
        const QChar dot(0x00B7);
        picture.xLabel = translated(QT_TRANSLATE_NOOP("performance_view", "Torque, N%1m")).arg(dot);
        picture.keyColumn = QStringLiteral("torque_nm");
        picture.xSuffix = QLatin1Char(' ') + metric_names::unitText(metric_names::Quantity::Torque);

        struct Quantity
        {
            QString column;
            QString name;
            QString label;
            QString csvColumn;
            double scale;
        };
        const bool degrees = unit == AngleUnit::Degrees;
        const Quantity quantities[] = {
                {QStringLiteral("velocity"),
                 translated(QT_TRANSLATE_NOOP("performance_view", "Velocity")),
                 translated(QT_TRANSLATE_NOOP("performance_view", "Velocity, %1"))
                         .arg(units::angularVelocityUnitText(unit)),
                 degrees ? QStringLiteral("velocity_deg_s") : QStringLiteral("velocity_rad_s"),
                 units::fromRadians(1.0, unit)},
                {QStringLiteral("phase_current"),
                 translated(QT_TRANSLATE_NOOP("performance_view", "Phase Current")),
                 translated(QT_TRANSLATE_NOOP("performance_view", "Phase Current, A")),
                 QStringLiteral("phase_current_a"), 1.0},
                {QStringLiteral("mech_power"),
                 translated(QT_TRANSLATE_NOOP("performance_view", "Mechanical power")),
                 translated(QT_TRANSLATE_NOOP("performance_view", "Mechanical power, W")),
                 QStringLiteral("mech_power_w"), 1.0},
                {QStringLiteral("efficiency"),
                 translated(QT_TRANSLATE_NOOP("performance_view", "Efficiency")),
                 translated(QT_TRANSLATE_NOOP("performance_view", "Efficiency, %")),
                 QStringLiteral("efficiency_pct"), 1.0},
        };

        QVector<double> torque = table.column(QStringLiteral("torque"));
        QVector<double> columns[4];
        for (int axis = 0; axis < 4; ++axis)
            columns[axis] = table.column(quantities[axis].column);
        // Tests written before the rename hold the phase current as "current".
        if (table.indexOf(quantities[1].column) < 0)
            columns[1] = table.column(QStringLiteral("current"));
        // The curves end where the shaft stands: the stall torque and current, with no
        // speed, power or efficiency. performance.csv has only the turning steps.
        const std::optional<double> stallTorque =
                numResult(params, QStringLiteral("stall.stall_torque"));
        const std::optional<double> stallCurrent =
                numResult(params, QStringLiteral("stall.stall_current"));
        if (stallTorque && stallCurrent && std::isfinite(*stallTorque)
            && std::isfinite(*stallCurrent)) {
            // Tables shorter than the torque column read as NaN in pickRows().
            for (QVector<double> &column : columns)
                column.resize(torque.size(), qQNaN());
            torque << std::abs(*stallTorque);
            columns[0] << 0.0;
            columns[1] << std::abs(*stallCurrent);
            columns[2] << 0.0;
            columns[3] << 0.0;
        }
        const QVector<int> rows = view::sortedRows(torque);
        if (rows.isEmpty())
            return picture;
        const QVector<double> keys = view::pickRows(torque, rows);
        for (int axis = 0; axis < 4; ++axis) {
            const Quantity &quantity = quantities[axis];
            picture.axisLabels << quantity.label;
            QVector<double> values = view::pickRows(columns[axis], rows);
            for (double &value : values)
                value *= quantity.scale;
            ResultPlotController::Series series;
            series.name = quantity.name;
            series.csvColumn = quantity.csvColumn;
            series.keys = keys;
            series.values = values;
            series.markers = true;
            series.axis = axis;
            // The axes name the quantities; the legend lists a test once, and its
            // other curves are shown and hidden with the first.
            series.inLegend = axis == 0;
            picture.series << series;
        }
        picture.yLabels = {picture.axisLabels.first()};
        return picture;
    }
};

} // namespace

const TestResultView &resultView()
{
    static const PerformanceResultView kView;
    return kView;
}

} // namespace performance_view
