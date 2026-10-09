#include "ui/torque_deviation_view.h"

#include "control/torque_deviation.h"
#include "storage/torque_deviation_files.h"
#include "ui/metric_names.h"
#include "ui/test_result_view.h"
#include "ui/traj_resp_view.h"

#include <QCoreApplication>
#include <QDir>
#include <QFileInfo>

#include <cmath>
#include <optional>

namespace torque_deviation_view {

namespace {

namespace view = traj_resp_view;
using Series = ResultPlotController::Series;
using Role = ResultPlotController::Role;

QString translated(const char *text)
{
    return QCoreApplication::translate("torque_deviation_view", text);
}

const QString kDeviationId = QStringLiteral("deviation");

QString torqueUnit()
{
    return QStringLiteral("N%1m").arg(QChar(0x00B7));
}

bool anyFinite(const QVector<double> &values)
{
    for (double value : values) {
        if (std::isfinite(value))
            return true;
    }
    return false;
}

class TorqueDevResultView final : public TestResultView
{
public:
    QString title() const override
    {
        return translated(QT_TRANSLATE_NOOP("torque_deviation_view", "Torque Deviation"));
    }

    QVector<PlotSignal> plotSignals() const override
    {
        // The steps drive a torque; Torque also shows the DYN-200 reading.
        return {PlotSignal::Position, PlotSignal::Velocity, PlotSignal::Torque,
                PlotSignal::Temperature, PlotSignal::BusVoltage};
    }

    QVector<PlotKind> plotKinds(const storage::TestParams &params,
                                const QString &folder) const override
    {
        QVector<PlotKind> kinds;
        // The first is the one a test opens on.
        PlotKind deviation;
        deviation.id = kDeviationId;
        deviation.name = translated(QT_TRANSLATE_NOOP("torque_deviation_view", "Torque Deviation"));
        deviation.fileTag = QStringLiteral("Torque_Deviation");
        deviation.csvFile = QString::fromLatin1(storage::kTorqueDevSummaryFile);
        deviation.trajectory = false;
        kinds << deviation;

        // The steps are numbered in the order the torques were run; a test cut short
        // has recordings of the steps it reached.
        const std::vector<double> torques = torque_dev::torques(
                params.conditionNumber(QStringLiteral("first_torque")).value_or(0.0),
                params.conditionNumber(QStringLiteral("last_torque")).value_or(0.0),
                params.conditionNumber(QStringLiteral("step_torque")).value_or(0.0));
        const QDir dir(folder);
        for (size_t i = 0; i < torques.size(); ++i) {
            const QString file = storage::torqueDevStepFile(static_cast<int>(i));
            if (!QFileInfo::exists(dir.filePath(file)))
                continue;
            const QString torque = view::formatNumber(torques[i], 3);
            PlotKind step;
            // By the torque rather than the number, so a comparison puts the same
            // torque of both tests together.
            step.id = QStringLiteral("step:") + view::formatNumber(torques[i], 6);
            step.name = translated(QT_TRANSLATE_NOOP("torque_deviation_view", "Step %1 %2"))
                                .arg(torque, torqueUnit());
            step.fileTag = QStringLiteral("Step_%1Nm").arg(torque);
            step.csvFile = file;
            kinds << step;
        }
        return kinds;
    }

    PlotPicture picture(const PlotKind &kind, const storage::CsvTable &table,
                        const storage::TestParams &params, PlotSignal signal,
                        AngleUnit unit) const override
    {
        if (kind.id == kDeviationId)
            return deviation(table);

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
    /// The DYN-200 torque of each direction over the commanded torque, with the
    /// command itself to read them against, as deviation.py draws it. The backward
    /// torque is stored as a size, so both directions lie over the command line.
    static PlotPicture deviation(const storage::CsvTable &table)
    {
        PlotPicture picture;
        picture.xLabel = translated(QT_TRANSLATE_NOOP("torque_deviation_view",
                                                      "Commanded torque, %1"))
                                 .arg(torqueUnit());
        picture.yLabels = {translated(QT_TRANSLATE_NOOP("torque_deviation_view",
                                                        "Real torque, %1"))
                                   .arg(torqueUnit())};
        picture.keyColumn = QStringLiteral("ref_torque_nm");
        picture.xSuffix =
                QLatin1Char(' ') + metric_names::unitText(metric_names::Quantity::Torque);

        const QVector<double> reference = table.column(QStringLiteral("ref_torque"));
        const QVector<int> rows = view::sortedRows(reference);
        const QVector<double> keys = view::pickRows(reference, rows);
        if (keys.isEmpty())
            return picture;

        Series command;
        command.name = translated(QT_TRANSLATE_NOOP("torque_deviation_view", "Command"));
        command.tag = command.name;
        command.csvColumn = QStringLiteral("torque_command_nm");
        command.keys = keys;
        command.values = keys;
        command.role = Role::Reference;
        picture.series << command;

        struct Direction
        {
            const char *column;
            const char *tag;
            Role role;
        };
        const Direction directions[] = {
                {"torque_plus", QT_TRANSLATE_NOOP("torque_deviation_view", "CW"), Role::Measured},
                {"torque_minus", QT_TRANSLATE_NOOP("torque_deviation_view", "CCW"),
                 Role::Auxiliary},
        };
        for (const Direction &direction : directions) {
            const QString column = QString::fromLatin1(direction.column);
            Series measured;
            measured.keys = keys;
            measured.values = view::pickRows(table.column(column), rows);
            if (!anyFinite(measured.values))
                continue;
            measured.name = translated(direction.tag);
            measured.tag = measured.name;
            measured.csvColumn = column + QStringLiteral("_nm");
            measured.role = direction.role;
            measured.markers = true;
            picture.series << measured;
        }
        return picture;
    }
};

} // namespace

const TestResultView &resultView()
{
    static const TorqueDevResultView kView;
    return kView;
}

} // namespace torque_deviation_view
