#include "ui/get_kt_view.h"

#include "control/get_kt.h"
#include "storage/get_kt_files.h"
#include "ui/metric_names.h"
#include "ui/test_result_view.h"
#include "ui/traj_resp_view.h"

#include <QCoreApplication>
#include <QDir>
#include <QFileInfo>

#include <algorithm>
#include <cmath>
#include <limits>
#include <optional>

namespace get_kt_view {

namespace {

namespace view = traj_resp_view;
using Series = ResultPlotController::Series;
using Role = ResultPlotController::Role;

QString translated(const char *text)
{
    return QCoreApplication::translate("get_kt_view", text);
}

const QString kTorqueCurrentId = QStringLiteral("torque_current");
const QString kKtCurrentId = QStringLiteral("kt_current");
const QString kDeviationId = QStringLiteral("deviation");

QString forwardTag()
{
    return translated(QT_TRANSLATE_NOOP("get_kt_view", "CW"));
}

QString backwardTag()
{
    return translated(QT_TRANSLATE_NOOP("get_kt_view", "CCW"));
}

QString torqueLabel()
{
    return translated(QT_TRANSLATE_NOOP("get_kt_view", "Torque, N%1m")).arg(QChar(0x00B7));
}

std::optional<double> numResult(const storage::TestParams &params, const QString &path)
{
    for (const storage::ParamValue &value : params.numResults) {
        if (value.path == path)
            return value.number;
    }
    return std::nullopt;
}

bool anyFinite(const QVector<double> &values)
{
    for (double value : values) {
        if (std::isfinite(value))
            return true;
    }
    return false;
}

QVector<double> negated(QVector<double> values)
{
    for (double &value : values)
        value = -value;
    return values;
}

/// Points of `values` over `keys`, sorted by key; empty when there are none.
std::optional<Series> points(const QVector<double> &keys, const QVector<double> &values)
{
    const QVector<int> rows = view::sortedRows(keys);
    Series series;
    series.keys = view::pickRows(keys, rows);
    series.values = view::pickRows(values, rows);
    if (!anyFinite(series.values))
        return std::nullopt;
    series.markers = true;
    return series;
}

/// The current of `keys` furthest from zero.
std::optional<double> furthest(const QVector<double> &keys)
{
    std::optional<double> out;
    for (double key : keys) {
        if (std::isfinite(key) && (!out || std::abs(key) > std::abs(*out)))
            out = key;
    }
    return out;
}

class GetKtResultView final : public TestResultView
{
public:
    QString title() const override
    {
        return translated(QT_TRANSLATE_NOOP("get_kt_view", "Get k_t"));
    }

    QVector<storage::ParamValue> shownNumResults(const storage::TestParams &params) const override
    {
        // The regressions of each direction stay in params.yaml for reference; the
        // card shows the value the drive gets and how far it can be off.
        const QStringList dropped = {QStringLiteral("k_t.plus"), QStringLiteral("k_t.minus")};
        QVector<storage::ParamValue> results;
        for (const storage::ParamValue &value : params.numResults) {
            if (!dropped.contains(value.path))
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

    QVector<PlotKind> plotKinds(const storage::TestParams &params,
                                const QString &folder) const override
    {
        const QString summary = QString::fromLatin1(storage::kGetKtSummaryFile);
        QVector<PlotKind> kinds;
        const auto add = [&kinds](const QString &id, const QString &name, const QString &tag,
                                  const QString &file) {
            PlotKind kind;
            kind.id = id;
            kind.name = name;
            kind.fileTag = tag;
            kind.csvFile = file;
            kind.trajectory = false;
            kinds << kind;
        };
        // The first is the one a test opens on.
        add(kKtCurrentId, translated(QT_TRANSLATE_NOOP("get_kt_view", "k_t vs Current")),
            QStringLiteral("kt_vs_Current"), summary);
        add(kTorqueCurrentId, translated(QT_TRANSLATE_NOOP("get_kt_view", "Torque vs Current")),
            QStringLiteral("Torque_vs_Current"), summary);

        // The steps are numbered in the order the currents were run; a test cut short
        // has recordings of the steps it reached.
        const std::vector<double> currents = get_kt::currents(
                params.conditionNumber(QStringLiteral("first_current")).value_or(0.0),
                params.conditionNumber(QStringLiteral("last_current")).value_or(0.0),
                params.conditionNumber(QStringLiteral("step_current")).value_or(0.0));
        const QDir dir(folder);
        for (size_t i = 0; i < currents.size(); ++i) {
            const QString file = storage::getKtStepFile(static_cast<int>(i));
            if (!QFileInfo::exists(dir.filePath(file)))
                continue;
            const QString current = view::formatNumber(currents[i], 3);
            PlotKind step;
            // By the current rather than the number, so a comparison puts the same
            // current of both tests together.
            step.id = QStringLiteral("step:") + view::formatNumber(currents[i], 6);
            step.name = translated(QT_TRANSLATE_NOOP("get_kt_view", "Step %1 (%2 A)"))
                                .arg(i + 1)
                                .arg(current);
            step.fileTag = QStringLiteral("Step%1_%2A").arg(i + 1).arg(current);
            step.csvFile = file;
            kinds << step;
        }
        return kinds;
    }

    PlotPicture picture(const PlotKind &kind, const storage::CsvTable &table,
                        const storage::TestParams &params, PlotSignal signal,
                        AngleUnit unit) const override
    {
        if (kind.id == kTorqueCurrentId)
            return torqueCurrent(table, params);
        if (kind.id == kKtCurrentId)
            return ktCurrent(table, params);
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
    static PlotPicture currentPicture(const QString &yLabel)
    {
        PlotPicture picture;
        picture.xLabel = translated(QT_TRANSLATE_NOOP("get_kt_view", "Current, A"));
        picture.yLabels = {yLabel};
        picture.keyColumn = QStringLiteral("current_a");
        picture.xSuffix =
                QLatin1Char(' ') + metric_names::unitText(metric_names::Quantity::Current);
        return picture;
    }

    /// The DYN-200 torque over the measured current, a point per step and direction,
    /// with the line k_t * I of the mean k_t (REQ-UI-RESULTS-07). The backward
    /// direction is mirrored, current and torque both, to lie over the forward one.
    /// Tests saved before get_kt.csv had the backward columns show the forward
    /// direction alone.
    static PlotPicture torqueCurrent(const storage::CsvTable &table,
                                     const storage::TestParams &params)
    {
        PlotPicture picture = currentPicture(torqueLabel());
        struct Direction
        {
            QString currentColumn;
            QString torqueColumn;
            QString tag;
            Role role;
            QString csvSuffix;
            bool mirrored;
        };
        const Direction directions[] = {
                {QStringLiteral("current"), QStringLiteral("torque_dyno"), forwardTag(),
                 Role::Measured, QStringLiteral("plus"), false},
                {QStringLiteral("current_minus"), QStringLiteral("torque_minus"), backwardTag(),
                 Role::Auxiliary, QStringLiteral("minus"), true},
        };
        QVector<double> currents;
        for (const Direction &direction : directions) {
            QVector<double> current = table.column(direction.currentColumn);
            QVector<double> torque = table.column(direction.torqueColumn);
            if (direction.mirrored) {
                current = negated(current);
                torque = negated(torque);
            }
            std::optional<Series> measured = points(current, torque);
            if (!measured)
                continue;
            measured->name = direction.tag;
            measured->tag = direction.tag;
            measured->csvColumn = QStringLiteral("torque_%1_nm").arg(direction.csvSuffix);
            measured->role = direction.role;
            picture.series << *measured;
            currents << current;
        }

        // Through the origin out to the step furthest from it in either direction.
        const std::optional<double> kt = numResult(params, QStringLiteral("k_t.mean"));
        const std::optional<double> end = furthest(currents);
        if (!kt || !std::isfinite(*kt) || !end)
            return picture;
        Series fit;
        fit.name = translated(QT_TRANSLATE_NOOP("get_kt_view", "k_t %1 I")).arg(QChar(0x00B7));
        fit.tag = fit.name;
        fit.csvColumn = QStringLiteral("torque_approx_nm");
        fit.keys = *end < 0.0 ? QVector<double>{*end, 0.0} : QVector<double>{0.0, *end};
        fit.values = {fit.keys.first() * *kt, fit.keys.last() * *kt};
        fit.role = Role::Reference;
        picture.series << fit;
        return picture;
    }

    /// The k_t of each step over its current, each direction over its own current, the
    /// backward one mirrored, and both directions together over half the swing of the
    /// step's current, with the line of k_t.mean (REQ-UI-RESULTS-07). Tests saved
    /// before get_kt.csv had kt_step show the directions alone.
    static PlotPicture ktCurrent(const storage::CsvTable &table,
                                 const storage::TestParams &params)
    {
        PlotPicture picture = currentPicture(
                translated(QT_TRANSLATE_NOOP("get_kt_view", "k_t, N%1m/A")).arg(QChar(0x00B7)));
        const QVector<double> forward = table.column(QStringLiteral("current"));
        const QVector<double> backward = table.column(QStringLiteral("current_minus"));
        QVector<double> keys;
        if (std::optional<Series> plus = points(forward, table.column(QStringLiteral("kt_plus")))) {
            plus->name = forwardTag();
            plus->tag = forwardTag();
            plus->csvColumn = QStringLiteral("kt_plus");
            picture.series << *plus;
            keys << plus->keys;
        }
        if (std::optional<Series> minus =
                    points(anyFinite(backward) ? negated(backward) : forward,
                           table.column(QStringLiteral("kt_minus")))) {
            minus->name = backwardTag();
            minus->tag = backwardTag();
            minus->csvColumn = QStringLiteral("kt_minus");
            minus->role = Role::Auxiliary;
            picture.series << *minus;
            keys << minus->keys;
        }
        if (anyFinite(backward)) {
            QVector<double> swing = forward;
            for (int i = 0; i < swing.size() && i < backward.size(); ++i)
                swing[i] = (forward.at(i) - backward.at(i)) / 2.0;
            if (std::optional<Series> both =
                        points(swing, table.column(QStringLiteral("kt_step")))) {
                both->name = forwardTag() + QLatin1Char('+') + backwardTag();
                both->tag = both->name;
                both->csvColumn = QStringLiteral("kt_step");
                both->role = Role::Derived;
                picture.series << *both;
                keys << both->keys;
            }
        }

        // Across the currents of the steps.
        const std::optional<double> kt = numResult(params, QStringLiteral("k_t.mean"));
        double lo = std::numeric_limits<double>::infinity();
        double hi = -lo;
        for (double key : keys) {
            if (std::isfinite(key)) {
                lo = std::min(lo, key);
                hi = std::max(hi, key);
            }
        }
        if (!kt || !std::isfinite(*kt) || !(lo <= hi))
            return picture;
        Series line;
        line.name = QStringLiteral("k_t");
        line.tag = line.name;
        line.csvColumn = QStringLiteral("kt_mean");
        line.keys = {lo, hi};
        line.values = {*kt, *kt};
        line.role = Role::Reference;
        picture.series << line;
        return picture;
    }

    /// The torque of each direction over the current set-point (REQ-KT-11), with the
    /// commanded torque to read them against, as deviation.py draws it.
    static PlotPicture deviation(const storage::CsvTable &table)
    {
        PlotPicture picture = currentPicture(torqueLabel());
        picture.xLabel = translated(QT_TRANSLATE_NOOP("get_kt_view", "Current set-point, A"));
        picture.keyColumn = QStringLiteral("ref_current_a");
        const QVector<double> reference = table.column(QStringLiteral("ref_current"));
        if (anyFinite(reference)) {
            // The run holds kt at 1.0 in the drive, so the torque it is asked for is the
            // set-point itself.
            Series command;
            command.name = translated(QT_TRANSLATE_NOOP("get_kt_view", "Command"));
            command.tag = command.name;
            command.csvColumn = QStringLiteral("torque_command_nm");
            command.keys = view::pickRows(reference, view::sortedRows(reference));
            for (double key : command.keys)
                command.values << GetKtSpec::kRunKt * key;
            command.role = Role::Reference;
            picture.series << command;
        }
        if (std::optional<Series> plus =
                    points(reference, table.column(QStringLiteral("torque_plus")))) {
            plus->name = forwardTag();
            plus->tag = forwardTag();
            plus->csvColumn = QStringLiteral("torque_plus_nm");
            picture.series << *plus;
        }
        if (std::optional<Series> minus =
                    points(reference, table.column(QStringLiteral("torque_minus")))) {
            minus->name = backwardTag();
            minus->tag = backwardTag();
            minus->csvColumn = QStringLiteral("torque_minus_nm");
            minus->role = Role::Auxiliary;
            picture.series << *minus;
        }
        return picture;
    }
};

} // namespace

const TestResultView &resultView()
{
    static const GetKtResultView kView;
    return kView;
}

} // namespace get_kt_view
