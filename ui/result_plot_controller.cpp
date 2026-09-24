#include "ui/result_plot_controller.h"

#include "third_party/qcustomplot/qcustomplot.h"
#include "ui/plot_legend_toggle.h"
#include "ui/plot_pan.h"
#include "ui/theme_manager.h"

#include <QSaveFile>
#include <QTextStream>
#include <QVBoxLayout>

#include <cmath>

namespace {
constexpr double kAxisMargin = 1.05;
constexpr double kMarkerSize = 6.0;

/// A CSV cell: nothing for a value that was not measured.
QString csvNumber(double value)
{
    return std::isfinite(value) ? QString::number(value, 'g', 12) : QString();
}
} // namespace

ResultPlotController::ResultPlotController(QObject *parent)
    : QObject(parent)
{
}

void ResultPlotController::setupPlot(QWidget *hostWidget)
{
    if (!hostWidget || m_initialized)
        return;

    // Constructor-parented, so the host adopts it without a setLayout() call.
    m_layout = new QVBoxLayout(hostWidget);
    m_layout->setContentsMargins(0, 0, 0, 0);

    m_plot = new QCustomPlot(hostWidget);
    m_plot->setPlottingHints(QCP::phFastPolylines | QCP::phCacheLabels);
    // The same handling as the Live Test plot on pause: wheel zoom, a zoom
    // rectangle and panning with the right button held down.
    m_plot->setInteractions(QCP::iRangeDrag | QCP::iRangeZoom);
    m_plot->setSelectionRectMode(QCP::srmZoom);
    new PlotPanTool(m_plot, m_plot);
    m_plot->legend->setVisible(false);

    m_message = new QCPItemText(m_plot);
    m_message->position->setType(QCPItemPosition::ptAxisRectRatio);
    m_message->position->setCoords(0.5, 0.5);
    m_message->setPositionAlignment(Qt::AlignCenter);
    m_message->setClipToAxisRect(false);
    m_message->setVisible(false);

    m_measure = new PlotMeasurementTool(m_plot, this);
    m_measure->setEnabled(true);
    connect(m_measure, &PlotMeasurementTool::measurementChanged, this,
            &ResultPlotController::measurementChanged);
    connect(m_plot, &QCustomPlot::mouseDoubleClick, this,
            &ResultPlotController::onMouseDoubleClick);
    auto *legendToggle = new PlotLegendToggle(m_plot, this);
    connect(legendToggle, &PlotLegendToggle::visibilityToggled, this,
            [this](QCPAbstractPlottable *plottable, bool visible) {
                const int index = m_graphs.indexOf(qobject_cast<QCPGraph *>(plottable));
                if (index < 0 || index >= m_series.size())
                    return;
                const int key = hiddenKey(m_series.at(index));
                if (visible)
                    m_hidden.remove(key);
                else
                    m_hidden.insert(key);
                // The curves the legend does not list go with the one it does.
                for (int i = 0; i < m_graphs.size() && i < m_series.size(); ++i) {
                    const Series &one = m_series.at(i);
                    if (!one.inLegend && !one.guide && hiddenKey(one) == key)
                        m_graphs.at(i)->setVisible(visible);
                }
                m_plot->replot(QCustomPlot::rpQueuedReplot);
            });

    m_layout->addWidget(m_plot);
    m_initialized = true;

    applySettings(m_settings);
    applyTheme(m_theme);
    retranslate();
}

void ResultPlotController::applySettings(const UiSettings &settings)
{
    m_settings = settings;
    if (!m_initialized)
        return;
    applyTheme(m_theme);
}

void ResultPlotController::applyTheme(const QString &theme)
{
    m_theme = theme;
    if (!m_initialized)
        return;
    ThemeManager::applyPlotTheme(m_plot, theme, m_settings.plot_font_size);
    applyPens(theme);
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void ResultPlotController::retranslate()
{
    if (!m_initialized)
        return;
    // Stacked panels share the X axis, which is named once, under the lowest.
    m_plot->xAxis->setLabel(m_lowerRect ? QString() : m_xLabel);
    m_plot->yAxis->setLabel(m_yLabels.value(0));
    if (m_lowerRect) {
        m_lowerRect->axis(QCPAxis::atBottom)->setLabel(m_xLabel);
        m_lowerRect->axis(QCPAxis::atLeft)->setLabel(m_yLabels.value(1));
    }
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void ResultPlotController::setAxisLabels(const QString &xLabel, const QString &yLabel,
                                         const QString &keyColumn)
{
    setAxisLabels(xLabel, QStringList{yLabel}, keyColumn);
}

void ResultPlotController::setAxisLabels(const QString &xLabel, const QStringList &yLabels,
                                         const QString &keyColumn)
{
    m_xLabel = xLabel;
    m_yLabels = yLabels;
    m_keyColumn = keyColumn;
    retranslate();
}

QCPAxisRect *ResultPlotController::panelRect(int panel) const
{
    return panel > 0 && m_lowerRect ? m_lowerRect.data() : m_plot->axisRect();
}

void ResultPlotController::removeGraphs()
{
    // Graph by graph rather than clearGraphs(): the measuring markers are a graph too.
    for (QCPGraph *graph : std::as_const(m_graphs))
        m_plot->removeGraph(graph);
    m_graphs.clear();
}

void ResultPlotController::setPanelCount(int count)
{
    removeGraphs();
    // Points picked on the previous picture mean nothing on this one; clearing them
    // also brings the markers back to the upper panel before the lower one goes.
    m_measure->clear();
    const bool lower = count > 1;
    if (lower == !m_lowerRect.isNull())
        return;

    if (lower) {
        auto *rect = new QCPAxisRect(m_plot);
        m_plot->plotLayout()->addElement(1, 0, rect);
        if (!m_marginGroup)
            m_marginGroup = new QCPMarginGroup(m_plot);
        // The plot areas line up whatever the width of their tick labels.
        m_plot->axisRect()->setMarginGroup(QCP::msLeft | QCP::msRight, m_marginGroup);
        rect->setMarginGroup(QCP::msLeft | QCP::msRight, m_marginGroup);
        // One X axis in effect: zooming or panning either panel moves both.
        QCPAxis *upperX = m_plot->xAxis;
        QCPAxis *lowerX = rect->axis(QCPAxis::atBottom);
        connect(upperX, qOverload<const QCPRange &>(&QCPAxis::rangeChanged), lowerX,
                qOverload<const QCPRange &>(&QCPAxis::setRange));
        connect(lowerX, qOverload<const QCPRange &>(&QCPAxis::rangeChanged), upperX,
                qOverload<const QCPRange &>(&QCPAxis::setRange));
        m_lowerRect = rect;
        ThemeManager::applyPlotTheme(m_plot, m_theme, m_settings.plot_font_size);
    } else {
        // Deletes the panel with its axes; the row it leaves is taken out after it.
        m_plot->plotLayout()->remove(m_lowerRect);
        m_plot->plotLayout()->simplify();
        m_lowerRect = nullptr;
    }
    retranslate();
}

void ResultPlotController::applyPens(const QString &theme)
{
    if (!m_initialized)
        return;

    // The measured value, its set-point dashed and any further measurement each have
    // a colour of their own, as on the live plots. In a comparison the colour tells
    // the tests apart instead, and the line style the role.
    for (int i = 0; i < m_graphs.size() && i < m_series.size(); ++i) {
        const Series &series = m_series.at(i);
        if (series.guide) {
            m_graphs.at(i)->setPen(QPen(ThemeManager::axisColor(theme), 1, Qt::DashLine));
            continue;
        }
        QColor colour;
        if (m_comparison) {
            colour = series.dataset == 0 ? ThemeManager::measuredColor(theme)
                                         : ThemeManager::setpointColor(theme);
        } else if (series.dataset != 0) {
            colour = ThemeManager::secondaryColor(theme);
        } else {
            switch (series.role) {
            case Role::Measured:
                colour = ThemeManager::measuredColor(theme);
                break;
            case Role::Reference:
                colour = ThemeManager::setpointColor(theme);
                break;
            case Role::Auxiliary:
                colour = ThemeManager::secondaryColor(theme);
                break;
            }
        }
        QPen pen(colour, m_settings.plot_line_width);
        if (series.role == Role::Reference)
            pen.setStyle(Qt::DashLine);
        else if (m_comparison && series.role == Role::Auxiliary)
            pen.setStyle(Qt::DotLine);
        m_graphs.at(i)->setPen(pen);
    }

    m_measure->applyTheme(theme);
    m_message->setColor(ThemeManager::foregroundColor(theme));
    QFont font = m_message->font();
    font.setPointSize(m_settings.plot_font_size + 1);
    m_message->setFont(font);
}

void ResultPlotController::setComparison(bool comparison)
{
    m_comparison = comparison;
    applyPens(m_theme);
}

void ResultPlotController::setSeries(const QVector<Series> &series)
{
    m_series = series;
    if (!m_initialized)
        return;

    setPanelCount(m_yLabels.size());
    m_graphs.reserve(series.size());

    // Only what the legend lists can be hidden, and brought back.
    QSet<int> listed;
    for (const Series &one : series) {
        if (one.inLegend && !one.guide)
            listed.insert(hiddenKey(one));
    }
    int legendCount = 0;
    for (const Series &one : series)
        legendCount += one.inLegend && !one.guide ? 1 : 0;

    for (const Series &one : series) {
        const QCPAxisRect *rect = panelRect(one.panel);
        QCPGraph *graph = m_plot->addGraph(rect->axis(QCPAxis::atBottom),
                                           rect->axis(QCPAxis::atLeft));
        graph->setName(one.name);
        graph->setAdaptiveSampling(true);
        // setData() sorts unless told the keys are already ascending; result files
        // are written in order, so the copy is spared.
        graph->setData(one.keys, one.values, true);
        if (one.markers)
            graph->setScatterStyle(QCPScatterStyle(QCPScatterStyle::ssCircle, kMarkerSize));
        if (!one.inLegend || one.guide)
            graph->removeFromLegend();
        // A curve hidden from the legend stays hidden on the next picture, e.g. the
        // reference after switching to another quantity.
        // A lone curve has no legend to bring it back with, so it is always shown.
        const int key = hiddenKey(one);
        graph->setVisible(one.guide || legendCount < 2 || !listed.contains(key)
                          || !m_hidden.contains(key));
        m_graphs.push_back(graph);
    }

    applyPens(m_theme);
    PlotLegendToggle::updateItemColors(m_plot);
    m_plot->legend->setVisible(legendCount > 1);
    rescaleAxes();
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void ResultPlotController::rescaleAxes()
{
    if (!m_initialized || m_graphs.isEmpty())
        return;

    // Only the curves on show count; the markers must not stretch the view. The
    // panels share the keys and have values of their own.
    const int panels = m_lowerRect ? 2 : 1;
    QCPRange keys;
    bool haveKeys = false;
    QCPRange values[2];
    bool haveValues[2] = {false, false};
    bool markers = false;
    for (int i = 0; i < m_graphs.size() && i < m_series.size(); ++i) {
        const QCPGraph *graph = m_graphs.at(i);
        if (graph->data()->isEmpty() || !graph->visible())
            continue;
        markers = markers || m_series.at(i).markers;
        const int panel = qBound(0, m_series.at(i).panel, panels - 1);
        bool found = false;
        const QCPRange keyRange = graph->getKeyRange(found);
        if (found) {
            if (haveKeys)
                keys.expand(keyRange);
            else
                keys = keyRange;
            haveKeys = true;
        }
        const QCPRange valueRange = graph->getValueRange(found);
        if (found) {
            if (haveValues[panel])
                values[panel].expand(valueRange);
            else
                values[panel] = valueRange;
            haveValues[panel] = true;
        }
    }

    // A flat trace spans a zero-height range, which QCustomPlot draws as a single
    // line with no room around it. Keys run edge to edge, unless the points are
    // marked and the outer marks would be cut in half; the values get a little air
    // above and below.
    const auto padded = [](QCPRange range, bool margin) {
        if (qFuzzyCompare(range.lower, range.upper)) {
            const double pad = qMax(1.0, std::abs(range.lower) * 0.2);
            return QCPRange(range.lower - pad, range.upper + pad);
        }
        if (!margin)
            return range;
        const double centre = (range.lower + range.upper) / 2.0;
        const double half = (range.upper - range.lower) / 2.0 * kAxisMargin;
        return QCPRange(centre - half, centre + half);
    };
    for (int panel = 0; panel < panels; ++panel) {
        QCPAxisRect *rect = panelRect(panel);
        if (haveKeys)
            rect->axis(QCPAxis::atBottom)->setRange(padded(keys, markers));
        if (haveValues[panel])
            rect->axis(QCPAxis::atLeft)->setRange(padded(values[panel], true));
    }
}

void ResultPlotController::resetView()
{
    if (!m_initialized)
        return;
    rescaleAxes();
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void ResultPlotController::onMouseDoubleClick(QMouseEvent *event)
{
    // A double click on the legend is two clicks on a curve's name.
    if (event->button() != Qt::LeftButton
        || PlotLegendToggle::isOnLegend(m_plot, event->position())) {
        return;
    }
    // The first half of the double click was taken for a measuring click.
    m_measure->revertLastClick();
    resetView();
}

int ResultPlotController::hiddenKey(const Series &series)
{
    return series.dataset * 16 + static_cast<int>(series.role);
}

void ResultPlotController::clear()
{
    m_series.clear();
    // Another test is coming; it starts with every curve on show.
    m_hidden.clear();
    if (!m_initialized)
        return;
    setPanelCount(1);
    m_plot->legend->setVisible(false);
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void ResultPlotController::setMessage(const QString &text)
{
    if (!m_initialized)
        return;
    m_message->setText(text);
    m_message->setVisible(!text.isEmpty());
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

const PlotMeasurement &ResultPlotController::measurement() const
{
    static const PlotMeasurement kNone;
    return m_measure ? m_measure->measurement() : kNone;
}

void ResultPlotController::clearMeasurement()
{
    if (m_measure)
        m_measure->clear();
}

bool ResultPlotController::saveImage(const QString &filePath, plot_export::ImageFormat format,
                                     const QString &exportTheme, int dpi, QString *error)
{
    if (!m_initialized) {
        if (error)
            *error = tr("The plot is not initialised.");
        return false;
    }
    // The series pens follow the theme too, and plot_export only restyles the chrome.
    applyPens(exportTheme);
    const bool ok = plot_export::saveImage(m_plot, filePath, format, exportTheme, m_theme,
                                           m_settings.plot_font_size, dpi, error);
    applyPens(m_theme);
    m_plot->replot(QCustomPlot::rpQueuedReplot);
    return ok;
}

bool ResultPlotController::save(const QString &filePath, const SaveFileDialog::Options &options,
                                QString *error)
{
    switch (options.format) {
    case SaveFileDialog::Format::Csv:
        return saveCsv(filePath, error);
    case SaveFileDialog::Format::Png:
        return saveImage(filePath, plot_export::ImageFormat::Png, options.theme, options.dpi,
                         error);
    case SaveFileDialog::Format::Jpg:
        return saveImage(filePath, plot_export::ImageFormat::Jpg, options.theme, options.dpi,
                         error);
    case SaveFileDialog::Format::Svg:
        return saveImage(filePath, plot_export::ImageFormat::Svg, options.theme, options.dpi,
                         error);
    }
    return false;
}

bool ResultPlotController::saveCsv(const QString &filePath, QString *error)
{
    // What is drawn: the curves hidden from the legend are left out.
    QVector<Series> shown;
    for (int i = 0; i < m_series.size(); ++i) {
        if (m_series.at(i).guide)
            continue;
        if (i >= m_graphs.size() || m_graphs.at(i)->visible())
            shown << m_series.at(i);
    }
    if (shown.isEmpty()) {
        if (error)
            *error = tr("There is nothing to save.");
        return false;
    }

    QSaveFile file(filePath);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Text)) {
        if (error)
            *error = tr("Could not write %1: %2").arg(filePath, file.errorString());
        return false;
    }

    QTextStream out(&file);
    out.setEncoding(QStringConverter::Utf8);

    const auto column = [](const Series &series) {
        return series.csvColumn.isEmpty() ? series.name : series.csvColumn;
    };

    // Curves sampled together share one key column: a recording and its reference
    // do, two tests of a comparison do not. Each run of curves with the same keys
    // gets its key column in front of it, so the file stays a faithful dump of what
    // is drawn.
    struct Group
    {
        int first = 0;
        int count = 0;
    };
    QVector<Group> groups;
    for (int i = 0; i < shown.size(); ++i) {
        if (!groups.isEmpty() && shown.at(i).keys == shown.at(groups.last().first).keys)
            ++groups.last().count;
        else
            groups.push_back({i, 1});
    }
    const auto keyColumn = [this, &groups, &column, &shown](const Group &group) {
        if (groups.size() == 1)
            return m_keyColumn;
        // In a comparison each test has its own time, named after the test.
        const Series &first = shown.at(group.first);
        const QString prefix = QStringLiteral("test%1_").arg(first.dataset + 1);
        if (m_comparison && column(first).startsWith(prefix))
            return prefix + m_keyColumn;
        return m_keyColumn + QLatin1Char('_') + column(first);
    };

    QStringList header;
    int rows = 0;
    for (const Group &group : std::as_const(groups)) {
        header << keyColumn(group);
        for (int i = group.first; i < group.first + group.count; ++i)
            header << column(shown.at(i));
        rows = qMax(rows, static_cast<int>(shown.at(group.first).keys.size()));
    }
    out << header.join(QLatin1Char(',')) << '\n';

    for (int row = 0; row < rows; ++row) {
        QStringList cells;
        for (const Group &group : std::as_const(groups)) {
            const QVector<double> &keys = shown.at(group.first).keys;
            const bool present = row < keys.size();
            cells << (present ? csvNumber(keys.at(row)) : QString());
            for (int i = group.first; i < group.first + group.count; ++i) {
                const QVector<double> &values = shown.at(i).values;
                cells << (present && row < values.size() ? csvNumber(values.at(row)) : QString());
            }
        }
        out << cells.join(QLatin1Char(',')) << '\n';
    }

    out.flush();
    if (!file.commit()) {
        if (error)
            *error = tr("Could not write %1: %2").arg(filePath, file.errorString());
        return false;
    }
    return true;
}
