#include "ui/results_card_controller.h"

#include "core/units.h"
#include "storage/test_storage.h"
#include "storage/traj_resp_files.h"
#include "ui/metric_names.h"
#include "ui/plot_measurement.h"
#include "ui/result_plot_controller.h"

#include <QComboBox>
#include <QDir>
#include <QFileInfo>
#include <QHeaderView>
#include <QLabel>
#include <QRegularExpression>
#include <QScrollBar>
#include <QSignalBlocker>
#include <QTableWidget>
#include <QtConcurrent/QtConcurrentRun>

#include <cmath>

namespace {

const QString kNoValue = QStringLiteral("—");
const QString kSecondsSuffix = QStringLiteral(" s");

/// The quantities of a transient recording, in the order ResultsPlotDataComboBox
/// lists them (REQ-UI-RESULTS-08).
const PlotSignal kSignals[] = {PlotSignal::Position, PlotSignal::Velocity, PlotSignal::Torque,
                               PlotSignal::Temperature, PlotSignal::BusVoltage};

/// Untranslated signal name for file names, which are data rather than interface.
QString fileTag(PlotSignal signal)
{
    switch (signal) {
    case PlotSignal::Position:
        return QStringLiteral("Position");
    case PlotSignal::Velocity:
        return QStringLiteral("Velocity");
    case PlotSignal::Torque:
        return QStringLiteral("Torque");
    case PlotSignal::Temperature:
        return QStringLiteral("Temperature");
    case PlotSignal::BusVoltage:
        return QStringLiteral("Bus_Voltage");
    default:
        break;
    }
    return QStringLiteral("Signal");
}

/// Characters a file name cannot hold, and blanks, become underscores (REQ-SAVE-06).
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

void setupTable(QTableWidget *table)
{
    table->clear();
    table->setColumnCount(2);
    table->setRowCount(0);
    table->setEditTriggers(QAbstractItemView::NoEditTriggers);
    table->setSelectionMode(QAbstractItemView::NoSelection);
    table->setFocusPolicy(Qt::NoFocus);
    table->horizontalHeader()->setVisible(false);
    table->verticalHeader()->setVisible(false);
    table->horizontalHeader()->setSectionResizeMode(0, QHeaderView::Stretch);
    table->horizontalHeader()->setSectionResizeMode(1, QHeaderView::ResizeToContents);
}

/// Widest a table may ask the card to be; beyond that the names are elided.
constexpr int kMaxTableWidth = 330;

/// Widens `table` to show both columns in full, so the metric names are not
/// elided; the page layout gives the table group the room it asks for.
void fitTableWidth(QTableWidget *table)
{
    const QFontMetrics metrics(table->font());
    // Cell padding and the gap the style leaves around the text.
    const int padding = 2 * metrics.averageCharWidth();
    int columns[2] = {0, 0};
    for (int row = 0; row < table->rowCount(); ++row) {
        for (int column = 0; column < 2; ++column) {
            if (const QTableWidgetItem *item = table->item(row, column))
                columns[column] = qMax(columns[column], metrics.horizontalAdvance(item->text()));
        }
    }
    const int width = columns[0] + columns[1] + 2 * padding + 2 * table->frameWidth()
            + table->verticalScrollBar()->sizeHint().width();
    table->setMinimumWidth(qMin(width, kMaxTableWidth));
}

} // namespace

ResultsCardController::ResultsCardController(const Widgets &widgets, ResultPlotController *plot,
                                             QObject *parent)
    : QObject(parent)
    , m_ui(widgets)
    , m_plot(plot)
{
    // The .ui carries sample rows and items for the designer; they are no data.
    setupTable(m_ui.conditions);
    setupTable(m_ui.numResults);
    fillCombos();

    m_watcher = new QFutureWatcher<LoadResult>(this);
    connect(m_watcher, &QFutureWatcher<LoadResult>::finished, this,
            &ResultsCardController::onLoaded);

    connect(m_ui.plotData, &QComboBox::currentIndexChanged, this, [this] { refreshPlot(); });
    connect(m_plot, &ResultPlotController::measurementChanged, this,
            [this](const PlotMeasurement &measurement) {
                PlotMeasurementTool::showInLabels(measurement, m_ui.pointX, m_ui.pointY,
                                                  m_ui.distanceX, m_ui.distanceY,
                                                  kSecondsSuffix);
            });
    PlotMeasurementTool::showInLabels(PlotMeasurement{}, m_ui.pointX, m_ui.pointY,
                                      m_ui.distanceX, m_ui.distanceY, kSecondsSuffix);
}

// --- opening and closing ------------------------------------------------------------

void ResultsCardController::open(const storage::TestEntry &entry)
{
    m_entry = entry;
    m_hasTest = true;
    m_loaded = false;
    m_loadError.clear();
    m_table = storage::CsvTable{};
    m_params = storage::TestParams{};

    const QString paramsPath = QDir(entry.folder).filePath(QStringLiteral("params.yaml"));
    QString error;
    if (!storage::readTestParams(paramsPath, &m_params, &error)) {
        m_params = storage::TestParams{};
        m_params.testName = entry.testName;
        m_params.date = entry.date;
        m_params.time = entry.time;
        emit warning(error);
    } else if (m_params.schemaVersion != storage::kSchemaVersion) {
        // REQ-FS-11: shown anyway, with a warning.
        emit warning(tr("%1 was written in a format this version of the program does not "
                        "know (schema_version %2, expected %3). The values that could be read "
                        "are shown; some may be missing.")
                             .arg(QDir::toNativeSeparators(paramsPath))
                             .arg(m_params.schemaVersion > 0
                                          ? QString::number(m_params.schemaVersion)
                                          : tr("missing"))
                             .arg(storage::kSchemaVersion));
    }

    showHeader();
    fillTables();
    m_plot->clear();
    refreshPlot();

    const int generation = ++m_generation;
    const QString csvPath =
            QDir(entry.folder).filePath(QString::fromLatin1(storage::kTrajRespTransientFile));
    // A long run is a million rows; reading it must not freeze the window.
    m_watcher->setFuture(QtConcurrent::run([csvPath, generation] {
        LoadResult result;
        result.generation = generation;
        const QString file = QFileInfo(csvPath).fileName();
        // Said briefly: the text goes in the middle of the plot.
        if (!QFileInfo::exists(csvPath)) {
            result.error = tr("This test has no %1.").arg(file);
        } else {
            result.ok = storage::readCsv(csvPath, &result.table, &result.error);
            if (!result.ok)
                result.error = tr("%1 could not be read.").arg(file);
        }
        return result;
    }));
    emit stateChanged();
}

void ResultsCardController::onLoaded()
{
    LoadResult result = m_watcher->result();
    // Another test was opened, or the card closed, while this one was loading.
    if (result.generation != m_generation || !m_hasTest)
        return;
    if (result.ok) {
        m_table = std::move(result.table);
        m_loaded = true;
    } else {
        m_loadError = result.error;
    }
    refreshPlot();
    m_plot->resetView();
    emit stateChanged();
}

void ResultsCardController::close()
{
    ++m_generation;
    m_hasTest = false;
    m_loaded = false;
    m_loadError.clear();
    m_table = storage::CsvTable{};
    m_params = storage::TestParams{};
    m_entry = storage::TestEntry{};
    m_plot->setMessage(QString());
    m_plot->clear();
    emit stateChanged();
}

void ResultsCardController::updateEntry(const storage::TestEntry &entry)
{
    m_entry = entry;
    m_params.testName = entry.testName;
    showHeader();
}

// --- header and tables ----------------------------------------------------------------

void ResultsCardController::showHeader()
{
    QString title = tr("Trajectory Response");
    if (m_params.interrupted)
        title += QLatin1Char(' ') + tr("(interrupted)");
    m_ui.title->setText(title);

    const auto orDash = [](const QString &text) { return text.isEmpty() ? kNoValue : text; };
    m_ui.model->setText(orDash(m_params.deviceModel));
    m_ui.testName->setText(orDash(m_params.testName));
    m_ui.date->setText(orDash(m_params.date));
    m_ui.time->setText(orDash(m_params.time));
    m_ui.comment->setText(orDash(m_params.comment));
}

RefValue ResultsCardController::refValue() const
{
    const std::optional<double> code = m_params.conditionNumber(QStringLiteral("ref_value"));
    if (code && *code >= static_cast<int>(RefValue::Position)
        && *code <= static_cast<int>(RefValue::Torque)) {
        return static_cast<RefValue>(static_cast<int>(*code));
    }
    return RefValue::Position;
}

void ResultsCardController::fillTables()
{
    // The header shows these already (REQ-UI-RESULTS-04).
    fillTable(m_ui.conditions, m_params.conditions,
              {QStringLiteral("test_name"), QStringLiteral("comment"), QStringLiteral("date"),
               QStringLiteral("time"), QStringLiteral("device_model")});
    // Only the section of the waveform that was run counts (REQ-TR-09); older files
    // carry all three, with the others zeroed.
    QVector<storage::ParamValue> results;
    const std::optional<double> form = m_params.conditionNumber(QStringLiteral("traj_form"));
    const QString keep = !form ? QString()
            : *form == static_cast<int>(TrajForm::Square) ? QStringLiteral("square")
            : *form == static_cast<int>(TrajForm::Sine)   ? QStringLiteral("sine")
            : *form == static_cast<int>(TrajForm::Triangle) ? QStringLiteral("triangle")
                                                            : QString();
    for (const storage::ParamValue &value : std::as_const(m_params.numResults)) {
        const QString section = value.path.section(QLatin1Char('.'), 0, 0);
        const bool waveform = section == QLatin1String("square")
                || section == QLatin1String("sine") || section == QLatin1String("triangle");
        if (keep.isEmpty() || !waveform || section == keep)
            results.push_back(value);
    }
    fillTable(m_ui.numResults, results, {});
}

void ResultsCardController::fillTable(QTableWidget *table,
                                      const QVector<storage::ParamValue> &values,
                                      const QStringList &skip)
{
    table->setRowCount(0);
    for (const storage::ParamValue &value : values) {
        if (skip.contains(value.path))
            continue;
        const int row = table->rowCount();
        table->insertRow(row);
        auto *name = new QTableWidgetItem(metric_names::displayName(value.path));
        // In full, should the column elide it, with the file's own key for whoever
        // wants to find it in params.yaml.
        name->setToolTip(QStringLiteral("%1 (%2)").arg(name->text(), value.path));
        auto *text = new QTableWidgetItem(formatValue(value));
        text->setTextAlignment(Qt::AlignRight | Qt::AlignVCenter);
        table->setItem(row, 0, name);
        table->setItem(row, 1, text);
    }
    fitTableWidth(table);
}

QString ResultsCardController::formatNumber(double value) const
{
    // A value too small for the chosen decimals would show as zero; it keeps a few
    // significant digits instead.
    const double resolution = 0.5 * std::pow(10.0, -m_decimals);
    if (value != 0.0 && std::abs(value) < resolution)
        return QString::number(value, 'g', 3);
    // Trailing zeros carry nothing: 1.530 reads as 1.53 and 1.000 as 1.
    QString text = QString::number(value, 'f', m_decimals);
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

QString ResultsCardController::formatValue(const storage::ParamValue &value) const
{
    if (value.isNull)
        return kNoValue;
    if (!value.number)
        return value.text.isEmpty() ? kNoValue : value.text;

    const double number = *value.number;
    const QString enumText = metric_names::enumText(value.path, number);
    if (!enumText.isEmpty())
        return enumText;
    if (!std::isfinite(number))
        return kNoValue;
    if (metric_names::isInteger(value.path))
        return QString::number(std::llround(number));

    const metric_names::Quantity quantity = metric_names::quantityOf(value.path, refValue());
    QString text = formatNumber(metric_names::toDisplay(number, quantity, m_angleUnit));
    const QString unit = metric_names::unitText(quantity, m_angleUnit);
    if (!unit.isEmpty())
        text += QLatin1Char(' ') + unit;
    return text;
}

// --- plot -------------------------------------------------------------------------------

void ResultsCardController::fillCombos()
{
    {
        const QSignalBlocker blocker(m_ui.plotType);
        m_ui.plotType->clear();
        m_ui.plotType->addItem(tr("Transient Response"));
    }
    const QSignalBlocker blocker(m_ui.plotData);
    const int selected = m_ui.plotData->currentData().isValid()
            ? m_ui.plotData->currentData().toInt()
            : static_cast<int>(PlotSignal::Position);
    m_ui.plotData->clear();
    for (PlotSignal signal : kSignals) {
        m_ui.plotData->addItem(signalName(signal), static_cast<int>(signal));
    }
    const int index = m_ui.plotData->findData(selected);
    m_ui.plotData->setCurrentIndex(index >= 0 ? index : 0);
}

QString ResultsCardController::signalName(PlotSignal signal) const
{
    switch (signal) {
    case PlotSignal::Position:
        return tr("Position");
    case PlotSignal::Velocity:
        return tr("Velocity");
    case PlotSignal::Torque:
        return tr("Torque");
    case PlotSignal::Temperature:
        return tr("Temperature");
    case PlotSignal::BusVoltage:
        return tr("Bus Voltage");
    default:
        break;
    }
    return QString();
}

PlotSignal ResultsCardController::selectedSignal() const
{
    return static_cast<PlotSignal>(m_ui.plotData->currentData().toInt());
}

void ResultsCardController::refreshPlot()
{
    if (!m_hasTest) {
        m_plot->setMessage(QString());
        return;
    }
    if (!m_loadError.isEmpty()) {
        m_plot->clear();
        m_plot->setMessage(m_loadError);
        return;
    }
    if (!m_loaded) {
        m_plot->setMessage(tr("Loading..."));
        return;
    }
    showSignal(selectedSignal());
}

void ResultsCardController::showSignal(PlotSignal signal)
{
    const bool degrees = m_angleUnit == AngleUnit::Degrees;
    const RefValue ref = refValue();
    const bool haveRef = m_params.conditionNumber(QStringLiteral("ref_value")).has_value();
    const QVector<double> time = m_table.column(QStringLiteral("time"));

    QString measuredColumn;
    QString referenceColumn;
    QString name;
    QString csvName;
    QString yLabel;
    double scale = 1.0;
    // Only the set-point the test actually drove is a reference; the others are
    // recorded as zero and would draw a misleading flat line.
    bool commanded = false;
    switch (signal) {
    case PlotSignal::Position:
        measuredColumn = QStringLiteral("position");
        referenceColumn = QStringLiteral("position_ref");
        commanded = ref == RefValue::Position || ref == RefValue::PositionVelocity;
        name = tr("Position");
        csvName = degrees ? QStringLiteral("position_deg") : QStringLiteral("position_rad");
        yLabel = tr("Position, %1").arg(QString::fromLatin1(units::angleSuffix(m_angleUnit)));
        scale = units::fromRadians(1.0, m_angleUnit);
        break;
    case PlotSignal::Velocity:
        measuredColumn = QStringLiteral("velocity");
        referenceColumn = QStringLiteral("velocity_ref");
        commanded = ref == RefValue::PositionVelocity || ref == RefValue::Velocity;
        name = tr("Velocity");
        csvName = degrees ? QStringLiteral("velocity_deg_s") : QStringLiteral("velocity_rad_s");
        yLabel = tr("Velocity, %1")
                         .arg(QString::fromLatin1(units::angularVelocitySuffix(m_angleUnit)));
        scale = units::fromRadians(1.0, m_angleUnit);
        break;
    case PlotSignal::Torque:
        measuredColumn = QStringLiteral("torque");
        referenceColumn = QStringLiteral("torque_ref");
        commanded = ref == RefValue::Torque;
        name = tr("Torque");
        csvName = QStringLiteral("torque_nm");
        yLabel = tr("Torque, N%1m").arg(QChar(0x00B7));
        break;
    case PlotSignal::Temperature:
        measuredColumn = QStringLiteral("temperature");
        name = tr("Motor temperature");
        csvName = QStringLiteral("temperature_c");
        yLabel = tr("Temperature, %1C").arg(QChar(0x00B0));
        break;
    case PlotSignal::BusVoltage:
        measuredColumn = QStringLiteral("bus_voltage");
        name = tr("Bus voltage");
        csvName = QStringLiteral("bus_voltage_v");
        yLabel = tr("Bus voltage, V");
        break;
    default:
        break;
    }
    m_plot->setAxisLabels(tr("t, s"), yLabel, QStringLiteral("time_s"));

    const auto scaled = [scale](QVector<double> values) {
        if (scale != 1.0) {
            for (double &value : values)
                value *= scale;
        }
        return values;
    };

    QVector<ResultPlotController::Series> series;
    const QVector<double> measured = m_table.column(measuredColumn);
    if (!time.isEmpty() && anyFinite(measured)) {
        ResultPlotController::Series one;
        one.name = name;
        one.csvColumn = csvName;
        one.keys = time;
        one.values = scaled(measured);
        series << one;
    }
    const QVector<double> reference =
            referenceColumn.isEmpty() ? QVector<double>() : m_table.column(referenceColumn);
    // Without ref_value (an old file) the reference is drawn when it ever moved.
    if (!series.isEmpty() && (haveRef ? commanded : anyNonZero(reference))
        && anyFinite(reference)) {
        ResultPlotController::Series one;
        one.name = tr("Reference");
        one.csvColumn = csvName.isEmpty() ? QString() : csvName + QStringLiteral("_ref");
        one.keys = time;
        one.values = scaled(reference);
        one.role = ResultPlotController::Role::Reference;
        series << one;
    }
    if (signal == PlotSignal::Torque && !series.isEmpty()) {
        const QVector<double> dyno = m_table.column(QStringLiteral("torque_dyno"));
        if (anyFinite(dyno)) {
            ResultPlotController::Series one;
            one.name = tr("Torque (DYN-200)");
            one.csvColumn = QStringLiteral("torque_dyno_nm");
            one.keys = time;
            one.values = dyno;
            one.role = ResultPlotController::Role::Auxiliary;
            series << one;
        }
    }

    m_plot->setSeries(series);
    m_plot->setMessage(series.isEmpty()
                               ? tr("This test has no %1 data.").arg(signalName(signal))
                               : QString());
}

// --- settings -----------------------------------------------------------------------------

void ResultsCardController::setAngleUnit(AngleUnit unit)
{
    if (m_angleUnit == unit)
        return;
    m_angleUnit = unit;
    if (!m_hasTest)
        return;
    fillTables();
    refreshPlot();
}

void ResultsCardController::setDecimals(int decimals)
{
    if (m_decimals == decimals)
        return;
    m_decimals = decimals;
    if (m_hasTest)
        fillTables();
}

void ResultsCardController::retranslate()
{
    fillCombos();
    PlotMeasurementTool::showInLabels(m_plot->measurement(), m_ui.pointX, m_ui.pointY,
                                      m_ui.distanceX, m_ui.distanceY, kSecondsSuffix);
    if (!m_hasTest)
        return;
    showHeader();
    fillTables();
    // Series names and axis labels are plot elements, which the language change does
    // not reach, so the plot is rebuilt; the picked points go with it.
    refreshPlot();
    PlotMeasurementTool::showInLabels(m_plot->measurement(), m_ui.pointX, m_ui.pointY,
                                      m_ui.distanceX, m_ui.distanceY, kSecondsSuffix);
}

// --- saving -----------------------------------------------------------------------------

QString ResultsCardController::suggestedFileName() const
{
    return safeFileName(m_params.testName) + QStringLiteral("_Transient_Response_")
            + fileTag(selectedSignal());
}

QString ResultsCardController::allPlotsFolder(const QString &path) const
{
    const QFileInfo info(path);
    // A file name left in the field from Current Plot stands for its folder.
    if (!info.isDir() && !info.suffix().isEmpty())
        return info.absolutePath();
    return info.absoluteFilePath();
}

QStringList ResultsCardController::plannedFiles(const SaveFileDialog::Options &options) const
{
    if (options.scope == SaveFileDialog::Scope::CurrentPlot)
        return {options.path};
    const QDir folder(allPlotsFolder(options.path));
    const QString extension = extensionFor(options.format);
    QStringList files;
    for (PlotSignal signal : kSignals) {
        files << folder.filePath(safeFileName(m_params.testName)
                                 + QStringLiteral("_Transient_Response_") + fileTag(signal)
                                 + QLatin1Char('.') + extension);
    }
    return files;
}

bool ResultsCardController::save(const SaveFileDialog::Options &options, QString *error)
{
    if (!m_loaded) {
        if (error)
            *error = tr("The recording of this test is not loaded.");
        return false;
    }

    const auto saveCurrent = [this, &options, error](const QString &path) {
        switch (options.format) {
        case SaveFileDialog::Format::Csv:
            return m_plot->saveCsv(path, error);
        case SaveFileDialog::Format::Png:
            return m_plot->saveImage(path, plot_export::ImageFormat::Png, options.theme,
                                     options.dpi, error);
        case SaveFileDialog::Format::Jpg:
            return m_plot->saveImage(path, plot_export::ImageFormat::Jpg, options.theme,
                                     options.dpi, error);
        case SaveFileDialog::Format::Svg:
            return m_plot->saveImage(path, plot_export::ImageFormat::Svg, options.theme,
                                     options.dpi, error);
        }
        return false;
    };

    if (options.scope == SaveFileDialog::Scope::CurrentPlot)
        return saveCurrent(options.path);

    const QString folder = allPlotsFolder(options.path);
    if (!QDir().mkpath(folder)) {
        if (error)
            *error = tr("Could not create the folder %1.").arg(folder);
        return false;
    }
    // Every quantity is drawn in turn and saved; the one on screen comes back after.
    const QStringList files = plannedFiles(options);
    bool ok = true;
    for (int i = 0; ok && i < files.size(); ++i) {
        showSignal(kSignals[i]);
        ok = saveCurrent(files.at(i));
    }
    refreshPlot();
    return ok;
}
