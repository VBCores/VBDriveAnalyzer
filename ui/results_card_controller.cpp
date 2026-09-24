#include "ui/results_card_controller.h"

#include "ui/metric_names.h"
#include "ui/plot_measurement.h"
#include "ui/result_plot_controller.h"
#include "ui/traj_resp_view.h"
#include "ui/transient_loader.h"

#include <QComboBox>
#include <QDir>
#include <QHeaderView>
#include <QLabel>
#include <QSignalBlocker>
#include <QTableWidget>

namespace view = traj_resp_view;

namespace {

const QString kSecondsSuffix = QStringLiteral(" s");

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

bool ResultsCardController::isLoaded() const
{
    return m_hasTest && m_loader->isLoaded();
}

// --- opening and closing ------------------------------------------------------------

void ResultsCardController::open(const storage::TestEntry &entry)
{
    m_entry = entry;
    m_hasTest = true;

    QString problem;
    view::readParams(entry, &m_params, &problem);
    if (!problem.isEmpty())
        emit warning(problem);

    showHeader();
    fillTables();
    m_plot->clear();
    m_loader->load(entry.folder);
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
    fillTable(m_ui.numResults, view::shownNumResults(m_params), {});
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
    {
        const QSignalBlocker blocker(m_ui.plotType);
        m_ui.plotType->clear();
        m_ui.plotType->addItem(view::plotTypeName());
    }
    const QSignalBlocker blocker(m_ui.plotData);
    const int selected = m_ui.plotData->currentData().isValid()
            ? m_ui.plotData->currentData().toInt()
            : static_cast<int>(PlotSignal::Position);
    m_ui.plotData->clear();
    for (PlotSignal signal : view::plotSignals())
        m_ui.plotData->addItem(view::signalName(signal), static_cast<int>(signal));
    const int index = m_ui.plotData->findData(selected);
    m_ui.plotData->setCurrentIndex(index >= 0 ? index : 0);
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
    if (!m_loader->error().isEmpty()) {
        m_plot->clear();
        m_plot->setMessage(m_loader->error());
        return;
    }
    if (!m_loader->isLoaded()) {
        m_plot->setMessage(tr("Loading..."));
        return;
    }
    showSignal(selectedSignal());
}

void ResultsCardController::showSignal(PlotSignal signal)
{
    const view::SignalPlot plot = view::signalPlot(m_loader->table(), m_params, signal, m_angleUnit);
    m_plot->setAxisLabels(plot.xLabel, plot.yLabel, plot.keyColumn);
    m_plot->setSeries(plot.series);
    m_plot->setMessage(plot.series.isEmpty()
                               ? tr("This test has no %1 data.").arg(view::signalName(signal))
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
    return view::safeFileName(m_params.testName) + QLatin1Char('_') + view::plotTypeTag()
            + QLatin1Char('_') + view::fileTag(selectedSignal());
}

QStringList ResultsCardController::plannedFiles(const SaveFileDialog::Options &options) const
{
    if (options.scope == SaveFileDialog::Scope::CurrentPlot)
        return {options.path};
    const QDir folder(view::allPlotsFolder(options.path));
    const QString extension = view::extensionFor(options.format);
    QStringList files;
    for (PlotSignal signal : view::plotSignals()) {
        files << folder.filePath(view::safeFileName(m_params.testName) + QLatin1Char('_')
                                 + view::plotTypeTag() + QLatin1Char('_') + view::fileTag(signal)
                                 + QLatin1Char('.') + extension);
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
    // Every quantity is drawn in turn and saved; the one on screen comes back after.
    const QStringList files = plannedFiles(options);
    const QVector<PlotSignal> &signalList = view::plotSignals();
    bool ok = true;
    for (int i = 0; ok && i < files.size(); ++i) {
        showSignal(signalList.at(i));
        ok = m_plot->save(files.at(i), options, error);
    }
    refreshPlot();
    return ok;
}
