#include "ui/compare_controller.h"

#include "ui/metric_names.h"
#include "ui/plot_measurement.h"
#include "ui/resizable_columns.h"
#include "ui/result_plot_controller.h"
#include "ui/traj_resp_view.h"
#include "ui/transient_loader.h"

#include <QComboBox>
#include <QDir>
#include <QHeaderView>
#include <QLabel>
#include <QSignalBlocker>
#include <QTableWidget>

#include <cmath>

namespace view = traj_resp_view;

namespace {

const QString kSecondsSuffix = QStringLiteral(" s");

/// Widest a table may ask the page to be; the two tables share its width.
constexpr int kMaxTableWidth = 560;

void setupTable(QTableWidget *table)
{
    table->clear();
    table->setColumnCount(4);
    table->setRowCount(0);
    table->setEditTriggers(QAbstractItemView::NoEditTriggers);
    table->setSelectionMode(QAbstractItemView::NoSelection);
    table->setFocusPolicy(Qt::NoFocus);
    table->horizontalHeader()->setVisible(true);
    table->verticalHeader()->setVisible(false);
}

const storage::ParamValue *findValue(const QVector<storage::ParamValue> &values,
                                     const QString &path)
{
    for (const storage::ParamValue &value : values) {
        if (value.path == path)
            return &value;
    }
    return nullptr;
}

/// Nothing to compare: missing, null or not a number at all.
bool isEmptyValue(const storage::ParamValue *value)
{
    return !value || value->isNull
            || (!value->number && value->text.isEmpty())
            || (value->number && !std::isfinite(*value->number));
}

/// A signed number, so a difference reads as a change: +0.35, -0.35, 0.
QString signedText(const QString &text)
{
    if (text.startsWith(QLatin1Char('-')) || text == QLatin1String("0"))
        return text;
    return QLatin1Char('+') + text;
}

} // namespace

CompareController::CompareController(const Widgets &widgets, ResultPlotController *plot,
                                     QObject *parent)
    : QObject(parent)
    , m_ui(widgets)
    , m_plot(plot)
{
    setupTable(m_ui.conditions);
    setupTable(m_ui.numResults);
    // The metric names get what the values leave; the dividers can be dragged.
    m_conditionsColumns =
            new ResizableColumns(m_ui.conditions, m_ui.conditions->horizontalHeader(), 0);
    m_numResultsColumns =
            new ResizableColumns(m_ui.numResults, m_ui.numResults->horizontalHeader(), 0);
    fillCombos();
    m_plot->setComparison(true);

    for (Test &test : m_tests) {
        test.loader = new TransientLoader(this);
        connect(test.loader, &TransientLoader::finished, this, &CompareController::onLoaded);
    }

    connect(m_ui.plotData, &QComboBox::currentIndexChanged, this, [this] { refreshPlot(); });
    connect(m_plot, &ResultPlotController::measurementChanged, this,
            [this](const PlotMeasurement &measurement) {
                PlotMeasurementTool::showInLabels(measurement, m_ui.pointX, m_ui.pointY,
                                                  m_ui.distanceX, m_ui.distanceY,
                                                  kSecondsSuffix);
            });
    PlotMeasurementTool::showInLabels(PlotMeasurement{}, m_ui.pointX, m_ui.pointY,
                                      m_ui.distanceX, m_ui.distanceY, kSecondsSuffix);
    showHeader();
}

// --- opening and closing ------------------------------------------------------------

void CompareController::load(int index, const storage::TestEntry &entry)
{
    Test &test = m_tests[index];
    test.entry = entry;
    test.present = true;
    QString problem;
    view::readParams(entry, &test.params, &problem);
    if (!problem.isEmpty())
        emit warning(problem);
    test.loader->load(entry.folder);
}

void CompareController::open(const storage::TestEntry &entry)
{
    m_tests[1].loader->cancel();
    m_tests[1] = Test{storage::TestEntry{}, storage::TestParams{}, m_tests[1].loader, false};
    load(0, entry);
    m_plot->clear();
    // Widths the user set for the previous comparison do not fit this one.
    m_conditionsColumns->reset();
    m_numResultsColumns->reset();
    refreshAll();
    emit stateChanged();
}

void CompareController::setSecond(const storage::TestEntry &entry)
{
    if (!isOpen())
        return;
    load(1, entry);
    refreshAll();
    emit stateChanged();
}

void CompareController::clearSecond()
{
    m_tests[1].loader->cancel();
    m_tests[1] = Test{storage::TestEntry{}, storage::TestParams{}, m_tests[1].loader, false};
    if (!isOpen())
        return;
    refreshAll();
    emit stateChanged();
}

void CompareController::close()
{
    for (Test &test : m_tests) {
        test.loader->cancel();
        test = Test{storage::TestEntry{}, storage::TestParams{}, test.loader, false};
    }
    m_ui.conditions->setRowCount(0);
    m_ui.numResults->setRowCount(0);
    m_plot->setMessage(QString());
    m_plot->clear();
    showHeader();
    emit stateChanged();
}

void CompareController::updateEntry(const QString &oldFolder, const storage::TestEntry &renamed)
{
    bool changed = false;
    for (Test &test : m_tests) {
        if (test.present && test.entry.folder == oldFolder) {
            test.entry = renamed;
            test.params.testName = renamed.testName;
            changed = true;
        }
    }
    // The names are in the header, the column titles and the legend.
    if (changed)
        refreshAll();
}

void CompareController::onLoaded()
{
    if (!isOpen())
        return;
    refreshPlot();
    emit stateChanged();
}

std::optional<TrajForm> CompareController::trajForm() const
{
    return isOpen() ? view::trajForm(m_tests[0].params) : std::nullopt;
}

bool CompareController::isLoaded() const
{
    if (!isOpen() || !m_tests[0].loader->isLoaded())
        return false;
    return !hasSecond() || !m_tests[1].loader->isLoading();
}

void CompareController::refreshAll()
{
    showHeader();
    fillTables();
    refreshPlot();
}

// --- header and tables ----------------------------------------------------------------

QString CompareController::displayName(const Test &test) const
{
    return test.params.testName.isEmpty() ? test.entry.testName : test.params.testName;
}

void CompareController::showHeader()
{
    m_ui.title->setText(tr("Compare · %1").arg(tr("Trajectory Response")));
    showHeader(m_ui.test1, m_tests[0]);
    if (hasSecond()) {
        showHeader(m_ui.test2, m_tests[1]);
    } else {
        // REQ-UI-CMP-03: the right half waits for a click in the list.
        m_ui.test2.name->setText(isOpen() ? tr("Select a test in the list to compare")
                                          : QString());
        m_ui.test2.date->clear();
        m_ui.test2.time->clear();
        m_ui.test2.comment->clear();
    }
}

void CompareController::showHeader(const HeaderWidgets &labels, const Test &test)
{
    if (!test.present) {
        labels.name->clear();
        labels.date->clear();
        labels.time->clear();
        labels.comment->clear();
        return;
    }
    const auto orDash = [](const QString &text) { return text.isEmpty() ? view::noValue() : text; };
    QString name = orDash(displayName(test));
    if (test.params.interrupted)
        name += QLatin1Char(' ') + tr("(interrupted)");
    labels.name->setText(name);
    labels.date->setText(orDash(test.params.date));
    labels.time->setText(orDash(test.params.time));
    labels.comment->setText(orDash(test.params.comment));
}

void CompareController::fillTables()
{
    if (!isOpen()) {
        m_ui.conditions->setRowCount(0);
        m_ui.numResults->setRowCount(0);
        return;
    }
    // The header shows these already (REQ-UI-CMP-02). The model stays: page3 has no
    // label of its own for it, and two actuators are a difference worth seeing.
    const QStringList skip = {QStringLiteral("test_name"), QStringLiteral("comment"),
                              QStringLiteral("date"), QStringLiteral("time")};
    fillTable(m_ui.conditions, m_tests[0].params.conditions,
              hasSecond() ? m_tests[1].params.conditions : QVector<storage::ParamValue>(), skip);
    fillTable(m_ui.numResults, view::shownNumResults(m_tests[0].params),
              hasSecond() ? view::shownNumResults(m_tests[1].params)
                          : QVector<storage::ParamValue>(),
              {});
}

void CompareController::fillTable(QTableWidget *table, const QVector<storage::ParamValue> &first,
                                  const QVector<storage::ParamValue> &second,
                                  const QStringList &skip)
{
    const bool haveSecond = hasSecond();
    // REQ-UI-CMP-04: the tests' own names instead of "Test 1" and "Test 2".
    table->setHorizontalHeaderLabels({tr("Metric"), displayName(m_tests[0]),
                                      haveSecond ? displayName(m_tests[1]) : QString(),
                                      tr("Difference")});

    // The rows of the main test in its order, then whatever only the second has.
    QStringList paths;
    for (const storage::ParamValue &value : first) {
        if (!skip.contains(value.path) && !paths.contains(value.path))
            paths << value.path;
    }
    for (const storage::ParamValue &value : second) {
        if (!skip.contains(value.path) && !paths.contains(value.path))
            paths << value.path;
    }

    const RefValue ref1 = view::refValue(m_tests[0].params);
    const RefValue ref2 = view::refValue(m_tests[1].params);
    table->setRowCount(0);
    for (const QString &path : std::as_const(paths)) {
        const storage::ParamValue *one = findValue(first, path);
        const storage::ParamValue *two = haveSecond ? findValue(second, path) : nullptr;

        const int row = table->rowCount();
        table->insertRow(row);
        QTableWidgetItem *items[4] = {
            new QTableWidgetItem(metric_names::displayName(path)),
            new QTableWidgetItem(one ? view::formatValue(*one, ref1, m_angleUnit, m_decimals)
                                     : view::noValue()),
            new QTableWidgetItem(!haveSecond ? QString()
                                         : two ? view::formatValue(*two, ref2, m_angleUnit,
                                                                   m_decimals)
                                               : view::noValue()),
            new QTableWidgetItem(haveSecond ? difference(path, one, two) : QString()),
        };
        items[0]->setToolTip(QStringLiteral("%1 (%2)").arg(items[0]->text(), path));
        // REQ-UI-CMP-07: the whole row stands out when the tests differ.
        const bool bold = haveSecond && differs(path, one, two);
        for (int column = 0; column < 4; ++column) {
            if (column > 0)
                items[column]->setTextAlignment(Qt::AlignRight | Qt::AlignVCenter);
            if (bold) {
                QFont font = items[column]->font();
                font.setBold(true);
                items[column]->setFont(font);
            }
            table->setItem(row, column, items[column]);
        }
    }
    view::fitTableWidth(table, kMaxTableWidth);
    (table == m_ui.conditions ? m_conditionsColumns : m_numResultsColumns)->fit();
}

bool CompareController::differs(const QString &path, const storage::ParamValue *first,
                                const storage::ParamValue *second) const
{
    const bool firstEmpty = isEmptyValue(first);
    const bool secondEmpty = isEmptyValue(second);
    if (firstEmpty || secondEmpty)
        return firstEmpty != secondEmpty;
    if (first->number && second->number) {
        // The same number in another unit, e.g. an amplitude in rad against one in
        // N·m, is a different value.
        const RefValue ref1 = view::refValue(m_tests[0].params);
        const RefValue ref2 = view::refValue(m_tests[1].params);
        return *first->number != *second->number
                || metric_names::quantityOf(path, ref1) != metric_names::quantityOf(path, ref2);
    }
    return first->text != second->text;
}

QString CompareController::difference(const QString &path, const storage::ParamValue *first,
                                      const storage::ParamValue *second) const
{
    // REQ-UI-CMP-06: empty for anything that is not a plain number.
    if (isEmptyValue(first) || isEmptyValue(second) || !first->number || !second->number)
        return QString();
    const double a = *first->number;
    const double b = *second->number;
    if (!metric_names::enumText(path, a).isEmpty() || !metric_names::enumText(path, b).isEmpty())
        return QString();
    const metric_names::Quantity quantity =
            metric_names::quantityOf(path, view::refValue(m_tests[0].params));
    if (quantity != metric_names::quantityOf(path, view::refValue(m_tests[1].params)))
        return QString();

    const double shownA = metric_names::toDisplay(a, quantity, m_angleUnit);
    const double shownB = metric_names::toDisplay(b, quantity, m_angleUnit);
    const double delta = shownB - shownA;
    QString text = metric_names::isInteger(path) ? QString::number(std::llround(delta))
                                                 : view::formatNumber(delta, m_decimals);
    // No change needs no unit either.
    if (text == QLatin1String("0"))
        return text;
    text = signedText(text);
    const QString unit = metric_names::unitText(quantity, m_angleUnit);
    if (!unit.isEmpty())
        text += QLatin1Char(' ') + unit;
    // Of Test 1, and only where Test 1 is not zero.
    if (shownA != 0.0 && delta != 0.0) {
        const double percent = delta / std::abs(shownA) * 100.0;
        text += QStringLiteral(" (%1 %)").arg(signedText(view::formatNumber(percent, 1)));
    }
    return text;
}

// --- plot -------------------------------------------------------------------------------

void CompareController::fillCombos()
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

PlotSignal CompareController::selectedSignal() const
{
    return static_cast<PlotSignal>(m_ui.plotData->currentData().toInt());
}

void CompareController::refreshPlot()
{
    if (!isOpen()) {
        m_plot->setMessage(QString());
        return;
    }
    showSignal(selectedSignal());
}

void CompareController::showSignal(PlotSignal signal)
{
    QVector<ResultPlotController::Series> series;
    QStringList problems;
    bool loading = false;
    bool haveLabels = false;
    for (int index = 0; index < 2; ++index) {
        const Test &test = m_tests[index];
        if (!test.present)
            continue;
        const QString name = displayName(test);
        if (!test.loader->error().isEmpty()) {
            problems << QStringLiteral("%1: %2").arg(name, test.loader->error());
            continue;
        }
        if (!test.loader->isLoaded()) {
            loading = true;
            continue;
        }
        const view::SignalPlot plot =
                view::signalPlot(test.loader->table(), test.params, signal, m_angleUnit);
        // The axes are the same for both tests; the main test's are taken first.
        if (!haveLabels) {
            m_plot->setAxisLabels(plot.xLabel, plot.yLabel, plot.keyColumn);
            haveLabels = true;
        }
        const QString prefix = index == 0 ? QStringLiteral("test1_") : QStringLiteral("test2_");
        for (ResultPlotController::Series one : plot.series) {
            // One colour per test; the legend tells the tests apart by name.
            switch (one.role) {
            case ResultPlotController::Role::Measured:
                one.name = name;
                break;
            case ResultPlotController::Role::Reference:
                one.name = tr("%1 — reference").arg(name);
                break;
            case ResultPlotController::Role::Auxiliary:
                one.name = tr("%1 — DYN-200").arg(name);
                break;
            }
            if (!one.csvColumn.isEmpty())
                one.csvColumn = prefix + one.csvColumn;
            one.dataset = index;
            series << one;
        }
        if (plot.series.isEmpty()) {
            problems << tr("%1 has no %2 data.").arg(name, view::signalName(signal));
        }
    }

    m_plot->setSeries(series);
    if (!series.isEmpty())
        m_plot->setMessage(problems.join(QLatin1Char('\n')));
    else if (loading)
        m_plot->setMessage(tr("Loading..."));
    else
        m_plot->setMessage(problems.join(QLatin1Char('\n')));
}

// --- settings -----------------------------------------------------------------------------

void CompareController::setAngleUnit(AngleUnit unit)
{
    if (m_angleUnit == unit)
        return;
    m_angleUnit = unit;
    if (!isOpen())
        return;
    fillTables();
    refreshPlot();
}

void CompareController::setDecimals(int decimals)
{
    if (m_decimals == decimals)
        return;
    m_decimals = decimals;
    if (isOpen())
        fillTables();
}

void CompareController::retranslate()
{
    fillCombos();
    // retranslateUi() has put the designer's sample texts back in the header.
    showHeader();
    PlotMeasurementTool::showInLabels(m_plot->measurement(), m_ui.pointX, m_ui.pointY,
                                      m_ui.distanceX, m_ui.distanceY, kSecondsSuffix);
    if (!isOpen())
        return;
    fillTables();
    // Series names and axis labels are plot elements, which the language change does
    // not reach, so the plot is rebuilt; the picked points go with it.
    refreshPlot();
    PlotMeasurementTool::showInLabels(m_plot->measurement(), m_ui.pointX, m_ui.pointY,
                                      m_ui.distanceX, m_ui.distanceY, kSecondsSuffix);
}

// --- saving -----------------------------------------------------------------------------

QString CompareController::suggestedFileName() const
{
    QString name = view::safeFileName(displayName(m_tests[0]));
    if (hasSecond())
        name += QStringLiteral("_vs_") + view::safeFileName(displayName(m_tests[1]));
    return name + QLatin1Char('_') + view::plotTypeTag() + QLatin1Char('_')
            + view::fileTag(selectedSignal());
}

QStringList CompareController::plannedFiles(const SaveFileDialog::Options &options) const
{
    if (options.scope == SaveFileDialog::Scope::CurrentPlot)
        return {options.path};
    QString base = view::safeFileName(displayName(m_tests[0]));
    if (hasSecond())
        base += QStringLiteral("_vs_") + view::safeFileName(displayName(m_tests[1]));
    const QDir folder(view::allPlotsFolder(options.path));
    const QString extension = view::extensionFor(options.format);
    QStringList files;
    for (PlotSignal signal : view::plotSignals()) {
        files << folder.filePath(base + QLatin1Char('_') + view::plotTypeTag() + QLatin1Char('_')
                                 + view::fileTag(signal) + QLatin1Char('.') + extension);
    }
    return files;
}

bool CompareController::save(const SaveFileDialog::Options &options, QString *error)
{
    if (!isLoaded()) {
        if (error)
            *error = tr("The recordings of these tests are not loaded.");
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
