#include "ui/results_card_controller.h"

#include "ui/metric_names.h"
#include "ui/plot_measurement.h"
#include "ui/result_plot_controller.h"
#include "ui/traj_resp_view.h"
#include "ui/transient_loader.h"

#include "storage/csv_reader.h"

#include <QApplication>
#include <QComboBox>
#include <QDir>
#include <QHeaderView>
#include <QLabel>
#include <QSignalBlocker>
#include <QTableWidget>

namespace view = traj_resp_view;

namespace {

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

} // namespace

ResultsCardController::ResultsCardController(const Widgets &widgets, ResultPlotController *plot,
                                             QObject *parent)
    : QObject(parent)
    , m_ui(widgets)
    , m_plot(plot)
{
    setupTable(m_ui.conditions);
    setupTable(m_ui.numResults);
    fillCombos();

    m_loader = new TransientLoader(this);
    connect(m_loader, &TransientLoader::finished, this, &ResultsCardController::onLoaded);

    // A plot per frequency swept: the combo grows to its longest name.
    m_ui.plotType->setSizeAdjustPolicy(QComboBox::AdjustToContents);
    connect(m_ui.plotType, &QComboBox::currentIndexChanged, this,
            &ResultsCardController::onPlotTypeChanged);
    connect(m_ui.plotData, &QComboBox::currentIndexChanged, this, [this] { refreshPlot(); });
    connect(m_plot, &ResultPlotController::measurementChanged, this,
            &ResultsCardController::showMeasurement);
    showMeasurement();
}

bool ResultsCardController::isLoaded() const
{
    return m_hasTest && m_loader->isLoaded();
}

// --- opening and closing ------------------------------------------------------------

void ResultsCardController::open(const storage::TestEntry &entry)
{
    m_entry = entry;
    m_hasTest = true;
    m_view = resultViewFor(entry.type);

    QString problem;
    view::readParams(entry, &m_params, &problem);
    if (!problem.isEmpty())
        emit warning(problem);

    m_kinds = m_view ? m_view->plotKinds(m_params, entry.folder) : QVector<PlotKind>();
    showHeader();
    fillTables();
    // Another test starts at its first plot.
    {
        const QSignalBlocker blocker(m_ui.plotType);
        m_ui.plotType->clear();
    }
    fillPlotTypes();
    fillPlotData();
    m_plot->clear();
    m_loader->cancel();
    loadCurrentKind();
    refreshPlot();
    emit stateChanged();
}

void ResultsCardController::onLoaded()
{
    if (!m_hasTest)
        return;
    refreshPlot();
    m_plot->resetView();
    emit stateChanged();
}

void ResultsCardController::close()
{
    m_loader->cancel();
    m_hasTest = false;
    m_view = nullptr;
    m_kinds.clear();
    m_params = storage::TestParams{};
    m_entry = storage::TestEntry{};
    fillPlotTypes();
    m_plot->setMessage(QString());
    m_plot->clear();
    emit stateChanged();
}

void ResultsCardController::updateEntry(const storage::TestEntry &entry)
{
    // The recording being read keeps its old path; it arrives all the same.
    m_entry = entry;
    m_params.testName = entry.testName;
    showHeader();
}

// --- header and tables ----------------------------------------------------------------

void ResultsCardController::showHeader()
{
    QString title = m_view ? m_view->title() : QString();
    if (m_params.interrupted)
        title += QLatin1Char(' ') + tr("(interrupted)");
    m_ui.title->setText(title);

    const auto orDash = [](const QString &text) { return text.isEmpty() ? view::noValue() : text; };
    m_ui.model->setText(orDash(m_params.deviceModel));
    m_ui.testName->setText(orDash(m_params.testName));
    m_ui.date->setText(orDash(m_params.date));
    m_ui.time->setText(orDash(m_params.time));
    m_ui.comment->setText(orDash(m_params.comment));
}

void ResultsCardController::fillTables()
{
    // The header shows these already (REQ-UI-RESULTS-04).
    fillTable(m_ui.conditions, m_params.conditions,
              {QStringLiteral("test_name"), QStringLiteral("comment"), QStringLiteral("date"),
               QStringLiteral("time"), QStringLiteral("device_model")});
    fillTable(m_ui.numResults,
              m_view ? m_view->shownNumResults(m_params) : m_params.numResults, {});
}

void ResultsCardController::fillTable(QTableWidget *table,
                                      const QVector<storage::ParamValue> &values,
                                      const QStringList &skip)
{
    const RefValue ref = view::refValue(m_params);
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
        auto *text = new QTableWidgetItem(view::formatValue(value, ref, m_angleUnit, m_decimals));
        text->setTextAlignment(Qt::AlignRight | Qt::AlignVCenter);
        table->setItem(row, 0, name);
        table->setItem(row, 1, text);
    }
    view::fitTableWidth(table, kMaxTableWidth);
}

// --- plot -------------------------------------------------------------------------------

void ResultsCardController::fillCombos()
{
    fillPlotTypes();
    fillPlotData();
}

void ResultsCardController::fillPlotData()
{
    const QSignalBlocker blocker(m_ui.plotData);
    const int selected = m_ui.plotData->currentData().isValid()
            ? m_ui.plotData->currentData().toInt()
            : static_cast<int>(PlotSignal::Position);
    m_ui.plotData->clear();
    for (PlotSignal signal : m_view ? m_view->plotSignals() : view::plotSignals())
        m_ui.plotData->addItem(view::signalName(signal), static_cast<int>(signal));
    const int index = m_ui.plotData->findData(selected);
    m_ui.plotData->setCurrentIndex(index >= 0 ? index : 0);
}

void ResultsCardController::fillPlotTypes()
{
    const QSignalBlocker blocker(m_ui.plotType);
    const QString selected = m_ui.plotType->currentData().toString();
    m_ui.plotType->clear();
    for (const PlotKind &kind : std::as_const(m_kinds))
        m_ui.plotType->addItem(kind.name, kind.id);
    const int index = m_ui.plotType->findData(selected);
    m_ui.plotType->setCurrentIndex(index >= 0 ? index : 0);
    // REQ-UI-RESULTS-09: only a recording over time shows the quantity picked.
    const PlotKind *kind = currentKind();
    m_ui.plotData->setEnabled(!kind || kind->trajectory);
}

void ResultsCardController::onPlotTypeChanged()
{
    const PlotKind *kind = currentKind();
    m_ui.plotData->setEnabled(!kind || kind->trajectory);
    if (!m_hasTest)
        return;
    loadCurrentKind();
    refreshPlot();
    emit stateChanged();
}

const PlotKind *ResultsCardController::currentKind() const
{
    const QString id = m_ui.plotType->currentData().toString();
    for (const PlotKind &kind : m_kinds) {
        if (kind.id == id)
            return &kind;
    }
    return nullptr;
}

PlotSignal ResultsCardController::selectedSignal() const
{
    return static_cast<PlotSignal>(m_ui.plotData->currentData().toInt());
}

void ResultsCardController::loadCurrentKind()
{
    const PlotKind *kind = currentKind();
    if (!kind) {
        m_loader->cancel();
        return;
    }
    const QString path = QDir(m_entry.folder).filePath(kind->csvFile);
    if (m_loader->path() != path)
        m_loader->load(path);
}

void ResultsCardController::refreshPlot()
{
    if (!m_hasTest) {
        m_plot->setMessage(QString());
        return;
    }
    const PlotKind *kind = currentKind();
    if (!kind) {
        m_plot->clear();
        m_plot->setMessage(tr("This test has nothing to plot."));
        return;
    }
    if (!m_loader->error().isEmpty()) {
        m_plot->clear();
        m_plot->setMessage(m_loader->error());
        return;
    }
    if (!m_loader->isLoaded()) {
        m_plot->setMessage(tr("Loading..."));
        return;
    }
    showPicture(*kind, m_loader->table(), selectedSignal());
}

void ResultsCardController::showPicture(const PlotKind &kind, const storage::CsvTable &table,
                                        PlotSignal signal)
{
    const PlotPicture picture = m_view->picture(kind, table, m_params, signal, m_angleUnit);
    m_xSuffix = picture.xSuffix;
    if (!picture.maps.isEmpty()) {
        m_plot->setMaps(picture.maps);
    } else {
        m_plot->setAxisLabels(picture.xLabel, picture.yLabels, picture.keyColumn);
        m_plot->setValueAxes(picture.axisLabels);
        m_plot->setValueScales(picture.valueScales);
        m_plot->setSeries(picture.series);
    }
    QString message;
    if (picture.series.isEmpty() && picture.maps.isEmpty()) {
        message = kind.trajectory
                ? tr("This test has no %1 data.").arg(view::signalName(signal))
                : tr("This test has no data for %1.").arg(kind.name);
    }
    m_plot->setMessage(message);
    showMeasurement();
}

void ResultsCardController::showMeasurement()
{
    PlotMeasurementTool::showInLabels(m_plot->measurement(), m_ui.pointX, m_ui.pointY,
                                      m_ui.distanceX, m_ui.distanceY, m_xSuffix);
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
    // The names of the plots are translated when they are made.
    if (m_hasTest && m_view)
        m_kinds = m_view->plotKinds(m_params, m_entry.folder);
    fillCombos();
    showMeasurement();
    if (!m_hasTest)
        return;
    showHeader();
    fillTables();
    // Series names and axis labels are plot elements, which the language change does
    // not reach, so the plot is rebuilt; the picked points go with it.
    refreshPlot();
}

// --- saving -----------------------------------------------------------------------------

QVector<ResultsCardController::PlotJob> ResultsCardController::allPlotJobs() const
{
    QVector<PlotJob> jobs;
    // A test of one plot saves it for every quantity; a test of many saves each of
    // them once, a recording with the quantity on screen.
    if (m_kinds.size() == 1 && m_kinds.first().trajectory) {
        for (PlotSignal signal : m_view->plotSignals())
            jobs.push_back({0, signal});
        return jobs;
    }
    for (int i = 0; i < m_kinds.size(); ++i)
        jobs.push_back({i, selectedSignal()});
    return jobs;
}

QString ResultsCardController::plotFileBase(const PlotKind &kind, PlotSignal signal) const
{
    QString name = view::safeFileName(m_params.testName) + QLatin1Char('_') + kind.fileTag;
    if (kind.trajectory)
        name += QLatin1Char('_') + view::fileTag(signal);
    return name;
}

QString ResultsCardController::suggestedFileName() const
{
    const PlotKind *kind = currentKind();
    return kind ? plotFileBase(*kind, selectedSignal()) : view::safeFileName(m_params.testName);
}

QStringList ResultsCardController::plannedFiles(const SaveFileDialog::Options &options) const
{
    if (options.scope == SaveFileDialog::Scope::CurrentPlot)
        return {options.path};
    const QDir folder(view::allPlotsFolder(options.path));
    const QString extension = view::extensionFor(options.format);
    QStringList files;
    for (const PlotJob &job : allPlotJobs()) {
        files << folder.filePath(plotFileBase(m_kinds.at(job.kind), job.signal) + QLatin1Char('.')
                                 + extension);
    }
    return files;
}

bool ResultsCardController::save(const SaveFileDialog::Options &options, QString *error)
{
    if (!isLoaded()) {
        if (error)
            *error = tr("The recording of this test is not loaded.");
        return false;
    }
    if (options.scope == SaveFileDialog::Scope::CurrentPlot)
        return m_plot->save(options.path, options, error);

    const QString folder = view::allPlotsFolder(options.path);
    if (!QDir().mkpath(folder)) {
        if (error)
            *error = tr("Could not create the folder %1.").arg(folder);
        return false;
    }
    // Every plot is drawn in turn and saved; the one on screen comes back after. The
    // files of plots not on screen are read here, which takes a moment.
    QApplication::setOverrideCursor(Qt::WaitCursor);
    const QStringList files = plannedFiles(options);
    const QVector<PlotJob> jobs = allPlotJobs();
    storage::CsvTable other;
    QString otherPath;
    bool ok = true;
    for (int i = 0; ok && i < files.size(); ++i) {
        const PlotKind &kind = m_kinds.at(jobs.at(i).kind);
        const QString path = QDir(m_entry.folder).filePath(kind.csvFile);
        const storage::CsvTable *table = &m_loader->table();
        if (path != m_loader->path()) {
            if (path != otherPath) {
                QString readError;
                other = storage::CsvTable{};
                otherPath.clear();
                if (!storage::readCsv(path, &other, &readError)) {
                    if (error)
                        *error = tr("%1 could not be read: %2")
                                         .arg(QDir::toNativeSeparators(path), readError);
                    ok = false;
                    break;
                }
                otherPath = path;
            }
            table = &other;
        }
        showPicture(kind, *table, jobs.at(i).signal);
        ok = m_plot->save(files.at(i), options, error);
    }
    refreshPlot();
    QApplication::restoreOverrideCursor();
    return ok;
}
