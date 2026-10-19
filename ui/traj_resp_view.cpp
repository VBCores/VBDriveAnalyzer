#include "ui/traj_resp_view.h"

#include "core/units.h"
#include "storage/test_storage.h"
#include "storage/traj_resp_files.h"
#include "ui/metric_names.h"
#include "ui/test_result_view.h"

#include <QCoreApplication>
#include <QDir>
#include <QFileInfo>
#include <QHeaderView>
#include <QRegularExpression>
#include <QScrollBar>
#include <QTableWidget>

#include <algorithm>
#include <cmath>

namespace traj_resp_view {

namespace {

QString translated(const char *text)
{
    return QCoreApplication::translate("traj_resp_view", text);
}

bool anyFinite(const QVector<double> &values)
{
    for (double value : values) {
        if (std::isfinite(value))
            return true;
    }
    return false;
}

bool anyNonZero(const QVector<double> &values)
{
    for (double value : values) {
        if (std::isfinite(value) && value != 0.0)
            return true;
    }
    return false;
}

} // namespace

const QVector<PlotSignal> &plotSignals()
{
    static const QVector<PlotSignal> kSignals = {PlotSignal::Position, PlotSignal::Velocity,
                                                 PlotSignal::Torque, PlotSignal::Temperature,
                                                 PlotSignal::BusVoltage};
    return kSignals;
}

QString signalName(PlotSignal signal)
{
    switch (signal) {
    case PlotSignal::Position:
        return translated(QT_TRANSLATE_NOOP("traj_resp_view", "Position"));
    case PlotSignal::Velocity:
        return translated(QT_TRANSLATE_NOOP("traj_resp_view", "Velocity"));
    case PlotSignal::Torque:
        return translated(QT_TRANSLATE_NOOP("traj_resp_view", "Torque"));
    case PlotSignal::BusCurrent:
        return translated(QT_TRANSLATE_NOOP("traj_resp_view", "Bus Current"));
    case PlotSignal::Temperature:
        return translated(QT_TRANSLATE_NOOP("traj_resp_view", "Temperature"));
    case PlotSignal::BusVoltage:
        return translated(QT_TRANSLATE_NOOP("traj_resp_view", "Bus Voltage"));
    default:
        break;
    }
    return QString();
}

QString fileTag(PlotSignal signal)
{
    switch (signal) {
    case PlotSignal::Position:
        return QStringLiteral("Position");
    case PlotSignal::Velocity:
        return QStringLiteral("Velocity");
    case PlotSignal::Torque:
        return QStringLiteral("Torque");
    case PlotSignal::BusCurrent:
        return QStringLiteral("Bus_Current");
    case PlotSignal::Temperature:
        return QStringLiteral("Temperature");
    case PlotSignal::BusVoltage:
        return QStringLiteral("Bus_Voltage");
    default:
        break;
    }
    return QStringLiteral("Signal");
}

QString plotTypeName()
{
    return translated(QT_TRANSLATE_NOOP("traj_resp_view", "Transient Response"));
}

QString plotTypeTag()
{
    return QStringLiteral("Transient_Response");
}

QString safeFileName(const QString &text)
{
    static const QRegularExpression invalid(QStringLiteral("[/\\\\:*?\"<>|\\s\\x00-\\x1F\\x7F]"));
    QString name = text;
    name.replace(invalid, QStringLiteral("_"));
    return name.isEmpty() ? QStringLiteral("test") : name;
}

QString extensionFor(SaveFileDialog::Format format)
{
    switch (format) {
    case SaveFileDialog::Format::Png:
        return QStringLiteral("png");
    case SaveFileDialog::Format::Jpg:
        return QStringLiteral("jpg");
    case SaveFileDialog::Format::Svg:
        return QStringLiteral("svg");
    case SaveFileDialog::Format::Csv:
        return QStringLiteral("csv");
    }
    return QStringLiteral("png");
}

QString allPlotsFolder(const QString &path)
{
    const QFileInfo info(path);
    // A file name left in the field from Current Plot stands for its folder.
    if (!info.isDir() && !info.suffix().isEmpty())
        return info.absolutePath();
    return info.absoluteFilePath();
}

void readParams(const storage::TestEntry &entry, storage::TestParams *out, QString *warning)
{
    warning->clear();
    *out = storage::TestParams{};
    const QString paramsPath = QDir(entry.folder).filePath(QStringLiteral("params.yaml"));
    if (!storage::readTestParams(paramsPath, out, warning)) {
        *out = storage::TestParams{};
        out->testName = entry.testName;
        out->date = entry.date;
        out->time = entry.time;
        out->interrupted = entry.interrupted;
    } else if (out->schemaVersion != storage::kSchemaVersion) {
        *warning = translated(QT_TRANSLATE_NOOP(
                               "traj_resp_view",
                               "%1 was written in a format this version of the program does not "
                               "know (schema_version %2, expected %3). The values that could be "
                               "read are shown; some may be missing."))
                           .arg(QDir::toNativeSeparators(paramsPath))
                           .arg(out->schemaVersion > 0
                                        ? QString::number(out->schemaVersion)
                                        : translated(QT_TRANSLATE_NOOP("traj_resp_view", "missing")))
                           .arg(storage::kSchemaVersion);
    }
}

void fitTableWidth(QTableWidget *table, int maxWidth)
{
    const QFontMetrics metrics(table->font());
    // Cell padding and the gap the style leaves around the text.
    const int padding = 2 * metrics.averageCharWidth();
    int width = 2 * table->frameWidth() + table->verticalScrollBar()->sizeHint().width();
    for (int column = 0; column < table->columnCount(); ++column) {
        int widest = 0;
        if (table->horizontalHeader()->isVisible()) {
            if (const QTableWidgetItem *item = table->horizontalHeaderItem(column))
                widest = metrics.horizontalAdvance(item->text());
        }
        for (int row = 0; row < table->rowCount(); ++row) {
            if (const QTableWidgetItem *item = table->item(row, column)) {
                QFontMetrics itemMetrics(item->font());
                widest = qMax(widest, itemMetrics.horizontalAdvance(item->text()));
            }
        }
        width += widest + padding;
    }
    table->setMinimumWidth(qMin(width, maxWidth));
}

RefValue refValue(const storage::TestParams &params)
{
    const std::optional<double> code = params.conditionNumber(QStringLiteral("ref_value"));
    if (code && *code >= static_cast<int>(RefValue::Position)
        && *code <= static_cast<int>(RefValue::Torque)) {
        return static_cast<RefValue>(static_cast<int>(*code));
    }
    return RefValue::Position;
}

std::optional<TrajForm> trajForm(const storage::TestParams &params)
{
    const std::optional<double> code = params.conditionNumber(QStringLiteral("traj_form"));
    if (code && *code >= static_cast<int>(TrajForm::Square)
        && *code <= static_cast<int>(TrajForm::Triangle) && *code == std::floor(*code)) {
        return static_cast<TrajForm>(static_cast<int>(*code));
    }
    return std::nullopt;
}

QVector<storage::ParamValue> shownNumResults(const storage::TestParams &params)
{
    const std::optional<TrajForm> form = trajForm(params);
    const QString keep = !form                        ? QString()
            : *form == TrajForm::Square ? QStringLiteral("square")
            : *form == TrajForm::Sine   ? QStringLiteral("sine")
                                        : QStringLiteral("triangle");
    QVector<storage::ParamValue> results;
    for (const storage::ParamValue &value : params.numResults) {
        const QString section = value.path.section(QLatin1Char('.'), 0, 0);
        const bool waveform = section == QLatin1String("square")
                || section == QLatin1String("sine") || section == QLatin1String("triangle");
        if (keep.isEmpty() || !waveform || section == keep)
            results.push_back(value);
    }
    return results;
}

QString noValue()
{
    return QStringLiteral("—");
}

QString formatNumber(double value, int decimals)
{
    const double resolution = 0.5 * std::pow(10.0, -decimals);
    if (value != 0.0 && std::abs(value) < resolution)
        return QString::number(value, 'g', 3);
    // Trailing zeros carry nothing: 1.530 reads as 1.53 and 1.000 as 1.
    QString text = QString::number(value, 'f', decimals);
    if (text.contains(QLatin1Char('.'))) {
        while (text.endsWith(QLatin1Char('0')))
            text.chop(1);
        if (text.endsWith(QLatin1Char('.')))
            text.chop(1);
    }
    // A negative value rounded to zero would otherwise read as "-0".
    if (text == QLatin1String("-0"))
        text = QStringLiteral("0");
    return text;
}

QString formatValue(const storage::ParamValue &value, RefValue ref, AngleUnit unit, int decimals)
{
    if (value.isNull)
        return noValue();
    if (!value.number) {
        // The flags of params.yaml, e.g. the stages of a Performance test.
        if (value.text == QLatin1String("true"))
            return translated(QT_TRANSLATE_NOOP("traj_resp_view", "Yes"));
        if (value.text == QLatin1String("false"))
            return translated(QT_TRANSLATE_NOOP("traj_resp_view", "No"));
        return value.text.isEmpty() ? noValue() : value.text;
    }

    const double number = *value.number;
    const QString enumText = metric_names::enumText(value.path, number);
    if (!enumText.isEmpty())
        return enumText;
    if (!std::isfinite(number))
        return noValue();
    if (metric_names::isInteger(value.path))
        return QString::number(std::llround(number));

    const metric_names::Quantity quantity = metric_names::quantityOf(value.path, ref);
    QString text = formatNumber(metric_names::toDisplay(number, quantity, unit), decimals);
    const QString unitText = metric_names::unitText(quantity, unit);
    if (!unitText.isEmpty())
        text += QLatin1Char(' ') + unitText;
    return text;
}

QVector<int> sortedRows(const QVector<double> &keys)
{
    QVector<int> rows;
    for (int row = 0; row < keys.size(); ++row) {
        if (std::isfinite(keys.at(row)))
            rows << row;
    }
    std::stable_sort(rows.begin(), rows.end(),
                     [&keys](int a, int b) { return keys.at(a) < keys.at(b); });
    return rows;
}

QVector<double> pickRows(const QVector<double> &column, const QVector<int> &rows)
{
    QVector<double> out;
    out.reserve(rows.size());
    for (int row : rows)
        out << (row < column.size() ? column.at(row) : qQNaN());
    return out;
}

SignalPlot signalPlot(const storage::CsvTable &table, const storage::TestParams &params,
                      PlotSignal signal, AngleUnit unit)
{
    const bool degrees = unit == AngleUnit::Degrees;
    const RefValue ref = refValue(params);
    const bool haveRef = params.conditionNumber(QStringLiteral("ref_value")).has_value();
    const QVector<double> time = table.column(QStringLiteral("time"));

    SignalPlot plot;
    plot.xLabel = translated(QT_TRANSLATE_NOOP("traj_resp_view", "t, s"));
    plot.keyColumn = QStringLiteral("time_s");

    QString measuredColumn;
    QString referenceColumn;
    QString name;
    QString csvName;
    double scale = 1.0;
    // Only the set-point the test actually drove is a reference; the others are
    // recorded as zero and would draw a misleading flat line.
    bool commanded = false;
    switch (signal) {
    case PlotSignal::Position:
        measuredColumn = QStringLiteral("position");
        referenceColumn = QStringLiteral("position_ref");
        commanded = ref == RefValue::Position || ref == RefValue::PositionVelocity;
        name = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Position"));
        csvName = degrees ? QStringLiteral("position_deg") : QStringLiteral("position_rad");
        plot.yLabel = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Position, %1"))
                              .arg(units::angleUnitText(unit));
        scale = units::fromRadians(1.0, unit);
        break;
    case PlotSignal::Velocity:
        measuredColumn = QStringLiteral("velocity");
        referenceColumn = QStringLiteral("velocity_ref");
        commanded = ref == RefValue::PositionVelocity || ref == RefValue::Velocity;
        name = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Velocity"));
        csvName = degrees ? QStringLiteral("velocity_deg_s") : QStringLiteral("velocity_rad_s");
        plot.yLabel = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Velocity, %1"))
                              .arg(units::angularVelocityUnitText(unit));
        scale = units::fromRadians(1.0, unit);
        break;
    case PlotSignal::Torque:
        measuredColumn = QStringLiteral("torque");
        referenceColumn = QStringLiteral("torque_ref");
        commanded = ref == RefValue::Torque;
        name = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Torque"));
        csvName = QStringLiteral("torque_nm");
        plot.yLabel = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Torque, N%1m")).arg(QChar(0x00B7));
        break;
    case PlotSignal::BusCurrent:
        measuredColumn = QStringLiteral("bus_current");
        name = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Bus current"));
        csvName = QStringLiteral("bus_current_a");
        plot.yLabel = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Bus current, A"));
        break;
    case PlotSignal::Temperature:
        measuredColumn = QStringLiteral("temperature");
        name = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Motor temperature"));
        csvName = QStringLiteral("temperature_c");
        plot.yLabel = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Temperature, %1C"))
                              .arg(QChar(0x00B0));
        break;
    case PlotSignal::BusVoltage:
        measuredColumn = QStringLiteral("bus_voltage");
        name = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Bus voltage"));
        csvName = QStringLiteral("bus_voltage_v");
        plot.yLabel = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Bus voltage, V"));
        break;
    default:
        break;
    }

    const auto scaled = [scale](QVector<double> values) {
        if (scale != 1.0) {
            for (double &value : values)
                value *= scale;
        }
        return values;
    };

    const QVector<double> measured = table.column(measuredColumn);
    if (!time.isEmpty() && anyFinite(measured)) {
        ResultPlotController::Series one;
        one.name = name;
        one.csvColumn = csvName;
        one.keys = time;
        one.values = scaled(measured);
        plot.series << one;
    }
    const QVector<double> reference =
            referenceColumn.isEmpty() ? QVector<double>() : table.column(referenceColumn);
    // Without ref_value (an old file) the reference is drawn when it ever moved.
    if (!plot.series.isEmpty() && (haveRef ? commanded : anyNonZero(reference))
        && anyFinite(reference)) {
        ResultPlotController::Series one;
        one.name = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Reference"));
        one.csvColumn = csvName.isEmpty() ? QString() : csvName + QStringLiteral("_ref");
        one.keys = time;
        one.values = scaled(reference);
        one.role = ResultPlotController::Role::Reference;
        plot.series << one;
    }
    if (signal == PlotSignal::Torque && !plot.series.isEmpty()) {
        const QVector<double> dyno = table.column(QStringLiteral("torque_dyno"));
        if (anyFinite(dyno)) {
            ResultPlotController::Series one;
            one.name = translated(QT_TRANSLATE_NOOP("traj_resp_view", "Torque (DYN-200)"));
            one.csvColumn = QStringLiteral("torque_dyno_nm");
            one.keys = time;
            one.values = dyno;
            one.role = ResultPlotController::Role::Auxiliary;
            plot.series << one;
        }
    }
    return plot;
}

namespace {

class TrajRespResultView final : public TestResultView
{
public:
    QString title() const override
    {
        return translated(QT_TRANSLATE_NOOP("traj_resp_view", "Trajectory Response"));
    }

    QVector<storage::ParamValue> shownNumResults(const storage::TestParams &params) const override
    {
        return traj_resp_view::shownNumResults(params);
    }

    /// The default list plus the bus current: Frequency Response and Bandwidth share
    /// that list but do not record it.
    QVector<PlotSignal> plotSignals() const override
    {
        return {PlotSignal::Position,   PlotSignal::Velocity,    PlotSignal::Torque,
                PlotSignal::BusCurrent, PlotSignal::Temperature, PlotSignal::BusVoltage};
    }

    QVector<PlotKind> plotKinds(const storage::TestParams &, const QString &) const override
    {
        PlotKind kind;
        kind.id = QStringLiteral("transient");
        kind.name = plotTypeName();
        kind.fileTag = plotTypeTag();
        kind.csvFile = QString::fromLatin1(storage::kTrajRespTransientFile);
        return {kind};
    }

    PlotPicture picture(const PlotKind &, const storage::CsvTable &table,
                        const storage::TestParams &params, PlotSignal signal,
                        AngleUnit unit) const override
    {
        const SignalPlot plot = signalPlot(table, params, signal, unit);
        PlotPicture picture;
        picture.xLabel = plot.xLabel;
        picture.yLabels = {plot.yLabel};
        picture.keyColumn = plot.keyColumn;
        picture.xSuffix = QLatin1Char(' ') + metric_names::unitText(metric_names::Quantity::Time);
        picture.series = plot.series;
        return picture;
    }

    bool canCompare(const storage::TestEntry &main, const storage::TestEntry &other,
                    QString *reason) const override
    {
        // REQ-TR-09: square, sine and triangle tests have different results.
        if (main.trajForm && other.trajForm != main.trajForm) {
            *reason = translated(QT_TRANSLATE_NOOP(
                                         "traj_resp_view",
                                         "Only tests with the same waveform (%1) can be compared."))
                              .arg(metric_names::enumText(QStringLiteral("traj_form"),
                                                          static_cast<int>(*main.trajForm)));
            return false;
        }
        return true;
    }
};

} // namespace

const TestResultView &resultView()
{
    static const TrajRespResultView kView;
    return kView;
}

} // namespace traj_resp_view
