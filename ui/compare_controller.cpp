#include "ui/compare_controller.h"

#include "ui/metric_names.h"
#include "ui/plot_measurement.h"
#include "ui/resizable_columns.h"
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

#include <cmath>

namespace view = traj_resp_view;

namespace {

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

const PlotKind *findKind(const QVector<PlotKind> &kinds, const QString &id)
{
    for (const PlotKind &kind : kinds) {
        if (kind.id == id)
            return &kind;
    }
    return nullptr;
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

    // A plot per frequency swept: the combo grows to its longest name.
    m_ui.plotType->setSizeAdjustPolicy(QComboBox::AdjustToContents);
    connect(m_ui.plotType, &QComboBox::currentIndexChanged, this,
            &CompareController::onPlotTypeChanged);
    connect(m_ui.plotData, &QComboBox::currentIndexChanged, this, [this] { refreshPlot(); });
    connect(m_plot, &ResultPlotController::measurementChanged, this,
            &CompareController::showMeasurement);
    showMeasurement();
    showHeader();
}

// --- opening and closing ------------------------------------------------------------

void CompareController::reset(int index)
{
    Test &test = m_tests[index];
    test.loader->cancel();
    test = Test{storage::TestEntry{}, storage::TestParams{}, test.loader, false, {}};
}

void CompareController::load(int index, const storage::TestEntry &entry)
{
    Test &test = m_tests[index];
    test.entry = entry;
    test.present = true;
    QString problem;
    view::readParams(entry, &test.params, &problem);
    if (!problem.isEmpty())
        emit warning(problem);
    test.kinds = m_view ? m_view->plotKinds(test.params, entry.folder) : QVector<PlotKind>();
}

void CompareController::open(const storage::TestEntry &entry)
{
    reset(1);
    reset(0);
    m_view = resultViewFor(entry.type);
    load(0, entry);
    // Another comparison starts at its first plot.
    {
        const QSignalBlocker blocker(m_ui.plotType);
        m_ui.plotType->clear();
    }
    fillPlotTypes();
    fillPlotData();
    loadCurrentKind();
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
    reset(1);
    load(1, entry);
    fillPlotTypes();
    loadCurrentKind();
    refreshAll();
    emit stateChanged();
}

void CompareController::clearSecond()
{
    reset(1);
    if (!isOpen())
        return;
    fillPlotTypes();
    loadCurrentKind();
    refreshAll();
    emit stateChanged();
}

void CompareController::close()
{
    reset(0);
    reset(1);
    m_view = nullptr;
    fillPlotTypes();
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
    m_plot->resetView();
    emit stateChanged();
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
    // "COMPARE" is the overline above it.
    m_ui.title->setText(m_view ? m_view->title() : QString());
    showHeader(m_ui.test1, m_tests[0]);
    colorName(m_ui.test1.name, 0);
    colorName(m_ui.test2.name, hasSecond() ? 1 : -1);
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

void CompareController::colorName(QLabel *label, int index) const
{
    // A stylesheet of its own, as the application's one sets the colour of labels.
    label->setStyleSheet(index < 0 ? QString()
                                   : QStringLiteral("QLabel { color: %1; font-weight: bold; }")
                                             .arg(m_plot->comparisonColor(index).name()));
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
    const auto numResults = [this](const Test &test) {
        return m_view ? m_view->shownNumResults(test.params) : test.params.numResults;
    };
    fillTable(m_ui.numResults, numResults(m_tests[0]),
              hasSecond() ? numResults(m_tests[1]) : QVector<storage::ParamValue>(), {});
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
    colorColumns(table);
    view::fitTableWidth(table, kMaxTableWidth);
    (table == m_ui.conditions ? m_conditionsColumns : m_numResultsColumns)->fit();
}

void CompareController::colorColumns(QTableWidget *table) const
{
    for (int row = 0; row < table->rowCount(); ++row) {
        for (int index = 0; index < 2; ++index) {
            if (QTableWidgetItem *item = table->item(row, index + 1))
                item->setForeground(m_plot->comparisonColor(index));
        }
    }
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
    fillPlotTypes();
    fillPlotData();
}

void CompareController::fillPlotData()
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

void CompareController::fillPlotTypes()
{
    // REQ-UI-CMP-09: only the plots both tests have; the main test's until a second
    // one is picked.
    m_kinds.clear();
    if (isOpen()) {
        for (const PlotKind &kind : std::as_const(m_tests[0].kinds)) {
            if (!hasSecond() || findKind(m_tests[1].kinds, kind.id))
                m_kinds << kind;
        }
    }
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

void CompareController::onPlotTypeChanged()
{
    const PlotKind *kind = currentKind();
    m_ui.plotData->setEnabled(!kind || kind->trajectory);
    if (!isOpen())
        return;
    loadCurrentKind();
    refreshPlot();
    emit stateChanged();
}

const PlotKind *CompareController::currentKind() const
{
    return findKind(m_kinds, m_ui.plotType->currentData().toString());
}

PlotSignal CompareController::selectedSignal() const
{
    return static_cast<PlotSignal>(m_ui.plotData->currentData().toInt());
}

void CompareController::loadCurrentKind()
{
    const PlotKind *current = currentKind();
    for (Test &test : m_tests) {
        const PlotKind *kind = current && test.present ? findKind(test.kinds, current->id)
                                                       : nullptr;
        if (!kind) {
            test.loader->cancel();
            continue;
        }
        const QString path = QDir(test.entry.folder).filePath(kind->csvFile);
        if (test.loader->path() != path)
            test.loader->load(path);
    }
}

void CompareController::refreshPlot()
{
    if (!isOpen()) {
        m_plot->setMessage(QString());
        return;
    }
    const PlotKind *kind = currentKind();
    if (!kind) {
        m_plot->clear();
        m_plot->setMessage(tr("These tests have no plot in common."));
        return;
    }
    SideData sides[2];
    for (int index = 0; index < 2; ++index) {
        const TransientLoader *loader = m_tests[index].loader;
        sides[index].error = loader->error();
        sides[index].loading = !loader->isLoaded();
        if (loader->isLoaded())
            sides[index].table = &loader->table();
    }
    showPicture(*kind, selectedSignal(), sides);
}

void CompareController::showPicture(const PlotKind &kind, PlotSignal signal,
                                    const SideData sides[2])
{
    QVector<ResultPlotController::Series> series;
    QVector<ResultPlotController::GridMap> maps;
    QStringList problems;
    bool loading = false;
    bool haveLabels = false;
    for (int index = 0; index < 2; ++index) {
        const Test &test = m_tests[index];
        if (!test.present)
            continue;
        const QString name = displayName(test);
        const PlotKind *own = findKind(test.kinds, kind.id);
        if (!own)
            continue;
        if (!sides[index].error.isEmpty()) {
            problems << QStringLiteral("%1: %2").arg(name, sides[index].error);
            continue;
        }
        if (!sides[index].table) {
            loading = loading || sides[index].loading;
            continue;
        }
        const PlotPicture picture =
                m_view->picture(*own, *sides[index].table, test.params, signal, m_angleUnit);
        // The axes are the same for both tests; the main test's are taken first.
        if (!haveLabels) {
            m_plot->setAxisLabels(picture.xLabel, picture.yLabels, picture.keyColumn);
            m_plot->setValueAxes(picture.axisLabels);
            m_plot->setValueScales(picture.valueScales);
            m_xSuffix = picture.xSuffix;
            haveLabels = true;
        }
        // A map is drawn beside the other test's, titled with its test's name.
        for (ResultPlotController::GridMap map : picture.maps) {
            map.name = name;
            map.dataset = index;
            maps << map;
        }
        const QString prefix = index == 0 ? QStringLiteral("test1_") : QStringLiteral("test2_");
        for (ResultPlotController::Series one : picture.series) {
            // A level to read against is the same for both; it is drawn once.
            if (one.guide) {
                if (index == 0)
                    series << one;
                continue;
            }
            // One colour per test; the legend tells the tests apart by name.
            if (!one.tag.isEmpty()) {
                one.name = tr("%1 — %2").arg(name, one.tag);
            } else {
                switch (one.role) {
                case ResultPlotController::Role::Measured:
                case ResultPlotController::Role::Derived:
                    one.name = name;
                    break;
                case ResultPlotController::Role::Reference:
                    one.name = tr("%1 — reference").arg(name);
                    break;
                case ResultPlotController::Role::Auxiliary:
                    one.name = tr("%1 — DYN-200").arg(name);
                    break;
                }
            }
            if (!one.csvColumn.isEmpty())
                one.csvColumn = prefix + one.csvColumn;
            one.dataset = index;
            series << one;
        }
        if (picture.series.isEmpty() && picture.maps.isEmpty()) {
            problems << (kind.trajectory
                                 ? tr("%1 has no %2 data.").arg(name, view::signalName(signal))
                                 : tr("%1 has no data for %2.").arg(name, kind.name));
        }
    }

    if (!maps.isEmpty())
        m_plot->setMaps(maps);
    else
        m_plot->setSeries(series);
    if (!series.isEmpty() || !maps.isEmpty())
        m_plot->setMessage(problems.join(QLatin1Char('\n')));
    else if (loading)
        m_plot->setMessage(tr("Loading..."));
    else
        m_plot->setMessage(problems.join(QLatin1Char('\n')));
    showMeasurement();
}

void CompareController::showMeasurement()
{
    PlotMeasurementTool::showInLabels(m_plot->measurement(), m_ui.pointX, m_ui.pointY,
                                      m_ui.distanceX, m_ui.distanceY, m_xSuffix);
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

void CompareController::applyTheme()
{
    showHeader();
    colorColumns(m_ui.conditions);
    colorColumns(m_ui.numResults);
}

void CompareController::retranslate()
{
    // The names of the plots are translated when they are made.
    if (m_view) {
        for (Test &test : m_tests) {
            if (test.present)
                test.kinds = m_view->plotKinds(test.params, test.entry.folder);
        }
    }
    fillCombos();
    // retranslateUi() has put the designer's sample texts back in the header.
    showHeader();
    showMeasurement();
    if (!isOpen())
        return;
    fillTables();
    // Series names and axis labels are plot elements, which the language change does
    // not reach, so the plot is rebuilt; the picked points go with it.
    refreshPlot();
}

// --- saving -----------------------------------------------------------------------------

QVector<CompareController::PlotJob> CompareController::allPlotJobs() const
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

QString CompareController::plotFileBase(const PlotKind &kind, PlotSignal signal) const
{
    QString name = view::safeFileName(displayName(m_tests[0]));
    if (hasSecond())
        name += QStringLiteral("_vs_") + view::safeFileName(displayName(m_tests[1]));
    name += QLatin1Char('_') + kind.fileTag;
    if (kind.trajectory)
        name += QLatin1Char('_') + view::fileTag(signal);
    return name;
}

QString CompareController::suggestedFileName() const
{
    const PlotKind *kind = currentKind();
    return kind ? plotFileBase(*kind, selectedSignal())
                : view::safeFileName(displayName(m_tests[0]));
}

QStringList CompareController::plannedFiles(const SaveFileDialog::Options &options) const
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
    // Every plot is drawn in turn and saved; the one on screen comes back after. The
    // files of plots not on screen are read here, which takes a moment.
    QApplication::setOverrideCursor(Qt::WaitCursor);
    const QStringList files = plannedFiles(options);
    const QVector<PlotJob> jobs = allPlotJobs();
    storage::CsvTable read[2];
    QString readPath[2];
    bool ok = true;
    for (int i = 0; ok && i < files.size(); ++i) {
        const PlotKind &kind = m_kinds.at(jobs.at(i).kind);
        SideData sides[2];
        for (int index = 0; index < 2; ++index) {
            const Test &test = m_tests[index];
            const PlotKind *own = test.present ? findKind(test.kinds, kind.id) : nullptr;
            if (!own)
                continue;
            const QString path = QDir(test.entry.folder).filePath(own->csvFile);
            if (path == test.loader->path()) {
                sides[index].error = test.loader->error();
                if (test.loader->isLoaded())
                    sides[index].table = &test.loader->table();
                continue;
            }
            if (path != readPath[index]) {
                read[index] = storage::CsvTable{};
                readPath[index].clear();
                QString readError;
                if (!storage::readCsv(path, &read[index], &readError)) {
                    sides[index].error = tr("%1 could not be read.").arg(own->csvFile);
                    continue;
                }
                readPath[index] = path;
            }
            sides[index].table = &read[index];
        }
        showPicture(kind, jobs.at(i).signal, sides);
        ok = m_plot->save(files.at(i), options, error);
    }
    refreshPlot();
    QApplication::restoreOverrideCursor();
    return ok;
}
