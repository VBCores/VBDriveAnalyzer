#include "ui/result_plot_controller.h"

#include "third_party/qcustomplot/qcustomplot.h"
#include "ui/plot_crosshair.h"
#include "ui/plot_legend_toggle.h"
#include "ui/plot_pan.h"
#include "ui/theme_manager.h"

#include <QSaveFile>
#include <QTextStream>
#include <QVBoxLayout>

#include <algorithm>
#include <cmath>

namespace {
constexpr double kAxisMargin = 1.05;
constexpr double kMarkerSize = 6.0;
/// Beyond this many cells a map is read by its colours alone: the numbers would
/// not fit in the cells.
constexpr int kMaxLabelledCells = 150;
/// At most this many ticks along a map axis; the others are left unlabelled.
constexpr int kMaxMapTicks = 12;
/// How far a level line reaches either way along the X axis.
constexpr double kGuideReach = 1e9;

/// A CSV cell: nothing for a value that was not measured.
QString csvNumber(double value)
{
    return std::isfinite(value) ? QString::number(value, 'g', 12) : QString();
}

/// Viridis: dark to light in one hue sweep, so a cell reads as more or less in
/// either theme and in greyscale print. Cells with no value are left empty.
QCPColorGradient mapGradient()
{
    QCPColorGradient gradient;
    gradient.clearColorStops();
    gradient.setColorStopAt(0.0, QColor(0x44, 0x01, 0x54));
    gradient.setColorStopAt(0.25, QColor(0x3b, 0x52, 0x8b));
    gradient.setColorStopAt(0.5, QColor(0x21, 0x91, 0x8c));
    gradient.setColorStopAt(0.75, QColor(0x5e, 0xc9, 0x62));
    gradient.setColorStopAt(1.0, QColor(0xfd, 0xe7, 0x25));
    gradient.setColorInterpolation(QCPColorGradient::ciRGB);
    gradient.setNanHandling(QCPColorGradient::nhTransparent);
    return gradient;
}

/// Where the cells of one map axis lie. Evenly spaced parameters, as a test grid
/// has them, sit at their own values, so a measured point reads in Kp and Kd.
/// Uneven ones are put at their indices with the values as tick labels. A single
/// value has no spacing to take a cell width from: it is drawn as two half cells
/// around index 0, which QCPColorMap needs to give the cell any width at all.
struct AxisCells
{
    bool indexed = false;
    /// Cells of the colour map's data; 2 for a single value.
    int dataSize = 0;
    QCPRange centres;
    double halfCell = 0.5;
    QVector<double> positions; ///< the centre of each parameter value

    double lower() const { return positions.first() - halfCell; }
    double upper() const { return positions.last() + halfCell; }
};

AxisCells axisCells(const QVector<double> &values)
{
    AxisCells cells;
    const int count = static_cast<int>(values.size());
    bool even = count > 1;
    const double step = count > 1 ? (values.last() - values.first()) / (count - 1) : 0.0;
    for (int i = 1; even && i < count; ++i) {
        const double gap = values.at(i) - values.at(i - 1);
        even = step > 0.0 && std::abs(gap - step) <= 1e-6 * std::max(1.0, std::abs(step));
    }
    if (even) {
        cells.dataSize = count;
        cells.centres = QCPRange(values.first(), values.last());
        cells.halfCell = step / 2.0;
        cells.positions = values;
        return cells;
    }
    cells.indexed = true;
    for (int i = 0; i < count; ++i)
        cells.positions << i;
    if (count > 1) {
        cells.dataSize = count;
        cells.centres = QCPRange(0.0, count - 1);
    } else {
        cells.dataSize = 2;
        cells.centres = QCPRange(-0.25, 0.25);
    }
    return cells;
}

/// Tick labels at the cell centres, every so many when there are many.
QSharedPointer<QCPAxisTickerText> mapTicker(const QVector<double> &values,
                                            const AxisCells &cells)
{
    QSharedPointer<QCPAxisTickerText> ticker(new QCPAxisTickerText);
    const int count = static_cast<int>(values.size());
    const int every = std::max(1, (count + kMaxMapTicks - 1) / kMaxMapTicks);
    for (int i = 0; i < count; i += every)
        ticker->addTick(cells.positions.at(i), QString::number(values.at(i), 'g', 6));
    return ticker;
}

/// Black or white, whichever reads on `background`.
QColor labelColor(const QColor &background)
{
    const double luminance = (0.299 * background.red() + 0.587 * background.green()
                              + 0.114 * background.blue())
            / 255.0;
    return luminance > 0.55 ? QColor(Qt::black) : QColor(Qt::white);
}

/// The line of `graph` in `pen`; its marks, if any, in the same colour but always
/// solid, so a dashed or dotted curve keeps whole marks.
void setGraphPen(QCPGraph *graph, const QPen &pen)
{
    graph->setPen(pen);
    QCPScatterStyle marks = graph->scatterStyle();
    if (marks.isNone())
        return;
    marks.setPen(QPen(pen.color(), pen.widthF()));
    graph->setScatterStyle(marks);
}

void styleAxis(QCPAxis *axis, const QString &theme, int fontSize)
{
    const QColor line = ThemeManager::axisColor(theme);
    const QColor text = ThemeManager::axisLabelColor(theme);
    axis->setBasePen(QPen(line));
    axis->setTickPen(QPen(line));
    axis->setSubTickPen(QPen(line));
    axis->setTickLabelColor(text);
    axis->setLabelColor(text);
    QFont font = axis->tickLabelFont();
    font.setPointSize(fontSize);
    axis->setTickLabelFont(font);
    axis->setLabelFont(font);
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
    m_crosshair = new PlotCrosshairTool(m_plot, this);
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

QColor ResultPlotController::comparisonColor(int dataset, const QString &theme)
{
    return dataset == 0 ? ThemeManager::measuredColor(theme) : ThemeManager::setpointColor(theme);
}

QColor ResultPlotController::comparisonColor(int dataset) const
{
    return comparisonColor(dataset, m_theme);
}

void ResultPlotController::retranslate()
{
    if (!m_initialized)
        return;
    if (!m_drawnMaps.isEmpty()) {
        for (int i = 0; i < m_drawnMaps.size() && i < m_maps.size(); ++i) {
            QCPAxisRect *rect = m_drawnMaps.at(i).rect;
            if (!rect)
                continue;
            rect->axis(QCPAxis::atBottom)->setLabel(m_maps.at(i).xLabel);
            rect->axis(QCPAxis::atLeft)->setLabel(m_maps.at(i).yLabel);
        }
        if (m_colorScale && !m_maps.isEmpty())
            m_colorScale->axis()->setLabel(m_maps.first().valueLabel);
        m_plot->replot(QCustomPlot::rpQueuedReplot);
        return;
    }
    // Stacked panels share the X axis, which is named once, under the lowest.
    m_plot->xAxis->setLabel(m_lowerRect ? QString() : m_xLabel);
    m_crosshair->setKeyName(m_xLabel);
    if (m_valueAxes.isEmpty()) {
        m_plot->yAxis->setLabel(m_yLabels.value(0));
    } else {
        for (int i = 0; i < m_valueAxes.size(); ++i)
            valueAxis(i)->setLabel(m_valueAxes.at(i));
    }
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
    m_valueAxes.clear();
    m_valueScales.clear();
    retranslate();
}

void ResultPlotController::setValueAxes(const QStringList &labels)
{
    m_valueAxes = labels.size() > 1 ? labels.mid(0, 4) : QStringList();
    retranslate();
}

void ResultPlotController::setValueScales(const QVector<ValueScale> &scales)
{
    m_valueScales = scales;
}

QCPAxis *ResultPlotController::valueAxis(int index) const
{
    QCPAxisRect *rect = m_plot->axisRect();
    const QCPAxis::AxisType side = index >= 2 ? QCPAxis::atRight : QCPAxis::atLeft;
    // The outer axis of a side, while it is there.
    const int at = index % 2 == 1 && rect->axisCount(side) > 1 ? 1 : 0;
    return rect->axis(side, at);
}

QCPAxis *ResultPlotController::seriesAxis(const Series &series) const
{
    if (series.panel == 0 && !m_valueAxes.isEmpty())
        return valueAxis(qBound(0, series.axis, static_cast<int>(m_valueAxes.size()) - 1));
    return panelRect(series.panel)->axis(QCPAxis::atLeft);
}

void ResultPlotController::updateValueAxes()
{
    // Inner left, outer left, inner right, outer right. The inner right axis is the
    // plot's own yAxis2, hidden while it is not needed.
    const int count = static_cast<int>(m_valueAxes.size());
    const int left = count > 1 ? 2 : 1;
    const int right = count > 3 ? 2 : 1;
    QCPAxisRect *rect = m_plot->axisRect();
    const int before = rect->axisCount(QCPAxis::atLeft) + rect->axisCount(QCPAxis::atRight)
            + (rect->axis(QCPAxis::atRight)->visible() ? 1 : 0);
    const auto fit = [rect](QCPAxis::AxisType side, int wanted) {
        while (rect->axisCount(side) > wanted)
            rect->removeAxis(rect->axis(side, rect->axisCount(side) - 1));
        while (rect->axisCount(side) < wanted)
            rect->addAxis(side)->grid()->setVisible(false);
    };
    fit(QCPAxis::atLeft, left);
    fit(QCPAxis::atRight, right);
    QCPAxis *innerRight = rect->axis(QCPAxis::atRight);
    innerRight->setVisible(count > 2);
    innerRight->setTickLabels(count > 2);
    innerRight->grid()->setVisible(false);

    // The wheel, the zoom rectangle and panning move every axis of the picture.
    QList<QCPAxis *> vertical;
    for (int i = 0; i < qMax(1, count); ++i)
        vertical << valueAxis(i);
    rect->setRangeDragAxes({m_plot->xAxis}, vertical);
    rect->setRangeZoomAxes({m_plot->xAxis}, vertical);

    const int after = rect->axisCount(QCPAxis::atLeft) + rect->axisCount(QCPAxis::atRight)
            + (innerRight->visible() ? 1 : 0);
    // New axes take the theme; axes coloured after their curves go back to it.
    if (after != before)
        ThemeManager::applyPlotTheme(m_plot, m_theme, m_settings.plot_font_size);
    retranslate();
}

QCPAxisRect *ResultPlotController::panelRect(int panel) const
{
    return panel > 0 && m_lowerRect ? m_lowerRect.data() : m_plot->axisRect();
}

void ResultPlotController::removeGraphs()
{
    // The crosshair's markers point at the graphs, so it lets go of them first.
    m_crosshair->clear();
    // Graph by graph rather than clearGraphs(): the measuring markers are a graph too.
    for (QCPGraph *graph : std::as_const(m_graphs))
        m_plot->removeGraph(graph);
    m_graphs.clear();
}

void ResultPlotController::setPanelCount(int count)
{
    clearMaps();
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
    // On a plot of several Y axes the colour tells the quantities apart, and a
    // comparison dashes the second test.
    const bool axesColoured = !m_valueAxes.isEmpty();
    for (int i = 0; i < m_graphs.size() && i < m_series.size(); ++i) {
        const Series &series = m_series.at(i);
        if (series.guide) {
            m_graphs.at(i)->setPen(QPen(ThemeManager::axisColor(theme), 2, Qt::DashLine));
            continue;
        }
        if (axesColoured) {
            QPen pen(ThemeManager::seriesColor(theme, series.axis), m_settings.plot_line_width);
            if (m_comparison && series.dataset != 0)
                pen.setStyle(Qt::DashLine);
            setGraphPen(m_graphs.at(i), pen);
            continue;
        }
        QColor colour;
        if (m_comparison) {
            colour = comparisonColor(series.dataset, theme);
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
            case Role::Derived:
                // Purple, apart from the measured, set-point and secondary colours
                // of both themes.
                colour = ThemeManager::seriesColor(theme, 3);
                break;
            }
        }
        QPen pen(colour, m_settings.plot_line_width);
        if (series.role == Role::Reference)
            pen.setStyle(Qt::DashLine);
        else if (m_comparison && series.role == Role::Auxiliary)
            pen.setStyle(Qt::DotLine);
        else if (m_comparison && series.role == Role::Derived)
            pen.setStyle(Qt::DashDotLine);
        setGraphPen(m_graphs.at(i), pen);
    }
    for (int i = 0; axesColoured && i < m_valueAxes.size(); ++i) {
        QCPAxis *axis = valueAxis(i);
        const QColor colour = ThemeManager::seriesColor(theme, i);
        axis->setBasePen(QPen(colour));
        axis->setTickPen(QPen(colour));
        axis->setSubTickPen(QPen(colour));
        axis->setTickLabelColor(colour);
        axis->setLabelColor(colour);
    }

    applyMapPens(theme);
    m_measure->applyTheme(theme);
    m_crosshair->applyTheme(theme, m_settings.plot_font_size);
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
    updateValueAxes();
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
        QCPGraph *graph = m_plot->addGraph(rect->axis(QCPAxis::atBottom), seriesAxis(one));
        graph->setName(one.name);
        graph->setAdaptiveSampling(true);
        // setData() sorts unless told the keys are already ascending; result files
        // are written in order, so the copy is spared.
        // A level runs across the whole plot, however it is zoomed; one measured
        // point alone would otherwise leave it no length at all.
        if (one.guide && one.values.size() == 2 && one.values.first() == one.values.last())
            graph->setData({-kGuideReach, kGuideReach}, one.values, true);
        else
            graph->setData(one.keys, one.values, true);
        if (one.markers || !one.line) {
            // Beside the dashes, the second test of a plot of several axes is told
            // by its marks; a further measurement, e.g. the other direction of a k_t
            // sweep, by triangles; a curve worked out from them by diamonds.
            QCPScatterStyle::ScatterShape shape = QCPScatterStyle::ssCircle;
            if (!m_valueAxes.isEmpty() && m_comparison && one.dataset != 0)
                shape = QCPScatterStyle::ssSquare;
            else if (one.role == Role::Auxiliary)
                shape = QCPScatterStyle::ssTriangle;
            else if (one.role == Role::Derived)
                shape = QCPScatterStyle::ssDiamond;
            graph->setScatterStyle(QCPScatterStyle(shape, kMarkerSize));
        }
        if (!one.line)
            graph->setLineStyle(QCPGraph::lsNone);
        if (!one.inLegend || one.guide)
            graph->removeFromLegend();
        // A curve hidden from the legend stays hidden on the next picture, e.g. the
        // reference after switching to another quantity.
        // A lone curve has no legend to bring it back with, so it is always shown.
        const int key = hiddenKey(one);
        graph->setVisible(one.guide || legendCount < 2 || !listed.contains(key)
                          || !m_hidden.contains(key));
        // A level is not data to read out.
        if (!one.guide)
            m_crosshair->addGraph(graph);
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
    if (!m_initialized)
        return;
    if (!m_drawnMaps.isEmpty()) {
        rescaleMaps();
        return;
    }
    if (m_graphs.isEmpty())
        return;

    // Only the curves on show count; the markers must not stretch the view. The
    // panels share the keys and have values of their own, and so have the Y axes of
    // a panel of several: each value axis is one slot.
    QVector<QCPAxis *> axes;
    for (int i = 0; i < qMax(1, static_cast<int>(m_valueAxes.size())); ++i)
        axes << valueAxis(i);
    if (m_lowerRect)
        axes << m_lowerRect->axis(QCPAxis::atLeft);
    QCPRange keys;
    bool haveKeys = false;
    QVector<QCPRange> values(axes.size());
    QVector<bool> haveValues(axes.size(), false);
    bool markers = false;
    for (int i = 0; i < m_graphs.size() && i < m_series.size(); ++i) {
        const QCPGraph *graph = m_graphs.at(i);
        if (graph->data()->isEmpty() || !graph->visible())
            continue;
        markers = markers || m_series.at(i).markers || !m_series.at(i).line;
        const int panel = static_cast<int>(axes.indexOf(graph->valueAxis()));
        if (panel < 0)
            continue;
        bool found = false;
        // A level spans more than the data; its value counts, its reach does not.
        const QCPRange keyRange = graph->getKeyRange(found);
        if (found && !m_series.at(i).guide) {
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
    for (int panel = 0; panel < (m_lowerRect ? 2 : 1); ++panel) {
        if (haveKeys)
            panelRect(panel)->axis(QCPAxis::atBottom)->setRange(padded(keys, markers));
    }
    for (int i = 0; i < axes.size(); ++i) {
        if (i < m_valueScales.size()) {
            const ValueScale &scale = m_valueScales.at(i);
            if (!haveValues.at(i) && !(scale.lower && scale.upper))
                continue;
            const QCPRange range(scale.lower.value_or(values.at(i).lower - scale.margin),
                                 scale.upper.value_or(values.at(i).upper + scale.margin));
            if (range.upper > range.lower) {
                axes.at(i)->setRange(range);
                continue;
            }
        }
        if (haveValues.at(i))
            axes.at(i)->setRange(padded(values.at(i), true));
    }
}

void ResultPlotController::resetView()
{
    if (!m_initialized)
        return;
    rescaleAxes();
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void ResultPlotController::setCrosshairEnabled(bool enabled)
{
    if (m_initialized)
        m_crosshair->setEnabled(enabled);
}

bool ResultPlotController::isCrosshairEnabled() const
{
    return m_initialized && m_crosshair->isEnabled();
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
    m_valueAxes.clear();
    if (!m_initialized)
        return;
    setPanelCount(1);
    updateValueAxes();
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
    // Exported without the cursor line, which is not part of the data. The series
    // pens, and axes coloured after them, follow the theme too; plot_export only
    // restyles the chrome.
    const bool crosshair = m_crosshair->isEnabled();
    m_crosshair->setEnabled(false);
    const bool ok = plot_export::saveImage(m_plot, filePath, format, exportTheme, m_theme,
                                           m_settings.plot_font_size, dpi, error,
                                           [this](const QString &theme) { applyPens(theme); });
    m_crosshair->setEnabled(crosshair);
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
    if (!m_drawnMaps.isEmpty())
        return saveMapsCsv(filePath, error);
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

// --- colour maps --------------------------------------------------------------------------

void ResultPlotController::setMaps(const QVector<GridMap> &maps)
{
    if (!m_initialized)
        return;

    // A grid of one row or one column is a curve of the value over the other
    // parameter; a single cell is a point over the row parameter.
    const bool oneColumn = !maps.isEmpty()
            && std::all_of(maps.cbegin(), maps.cend(),
                           [](const GridMap &map) { return map.xs.size() <= 1; });
    const bool oneRow = !maps.isEmpty()
            && std::all_of(maps.cbegin(), maps.cend(),
                           [](const GridMap &map) { return map.ys.size() <= 1; });
    if (maps.isEmpty() || oneColumn || oneRow) {
        QVector<Series> curves;
        for (const GridMap &map : maps) {
            Series curve;
            curve.name = map.name.isEmpty() ? map.valueLabel : map.name;
            // In a comparison each test's column is told apart the way a curve's is.
            curve.csvColumn = m_comparison
                    ? QStringLiteral("test%1_").arg(map.dataset + 1) + map.valueColumn
                    : map.valueColumn;
            curve.keys = oneColumn ? map.ys : map.xs;
            curve.values = map.cells;
            curve.markers = true;
            curve.dataset = map.dataset;
            if (!curve.keys.isEmpty())
                curves << curve;
        }
        if (!maps.isEmpty()) {
            const GridMap &first = maps.first();
            setAxisLabels(oneColumn ? first.yLabel : first.xLabel, first.valueLabel,
                          oneColumn ? first.yColumn : first.xColumn);
        }
        setSeries(curves);
        return;
    }

    // Leaves one panel with one Y axis, no curves and no maps.
    m_valueAxes.clear();
    setPanelCount(1);
    updateValueAxes();
    m_series.clear();
    m_maps = maps.mid(0, 2);
    m_plot->legend->setVisible(false);

    // One colour scale for both maps, so the same colour is the same value.
    // Not const: QCPColorGradient::color() fills its colour table on first use.
    QCPColorGradient gradient = mapGradient();
    QCPRange range;
    bool haveRange = false;
    for (const GridMap &map : std::as_const(m_maps)) {
        for (double value : map.cells) {
            if (!std::isfinite(value))
                continue;
            if (haveRange) {
                range.expand(value);
            } else {
                range = QCPRange(value, value);
                haveRange = true;
            }
        }
    }
    if (!haveRange)
        range = QCPRange(0.0, 1.0);
    else if (qFuzzyCompare(range.lower, range.upper))
        range = QCPRange(range.lower - 1.0, range.upper + 1.0);

    QCPLayoutGrid *layout = m_plot->plotLayout();
    const bool titled = std::any_of(m_maps.cbegin(), m_maps.cend(),
                                    [](const GridMap &map) { return !map.name.isEmpty(); });
    if (titled)
        layout->insertRow(0);
    const int row = titled ? 1 : 0;
    if (!m_mapMarginGroup)
        m_mapMarginGroup = new QCPMarginGroup(m_plot);

    m_colorScale = new QCPColorScale(m_plot);
    layout->addElement(row, static_cast<int>(m_maps.size()), m_colorScale);
    m_colorScale->setType(QCPAxis::atRight);
    m_colorScale->setRangeDrag(false);
    m_colorScale->setRangeZoom(false);
    m_colorScale->setGradient(gradient);
    m_colorScale->setDataRange(range);
    m_colorScale->setMarginGroup(QCP::msTop | QCP::msBottom, m_mapMarginGroup);

    // Enough decimals to tell the cells apart: a grid whose bandwidths all lie within
    // a fraction of a hertz needs more than one.
    const double span = range.size();
    const int decimals =
            span > 0.0 ? qBound(1, 1 - static_cast<int>(std::floor(std::log10(span))), 3) : 1;
    const int fontSize = m_settings.plot_font_size;
    for (int index = 0; index < m_maps.size(); ++index) {
        const GridMap &map = m_maps.at(index);
        DrawnMap drawn;
        QCPAxisRect *rect = m_plot->axisRect();
        if (index > 0) {
            rect = new QCPAxisRect(m_plot);
            layout->addElement(row, index, rect);
            m_sideRect = rect;
        }
        drawn.rect = rect;
        rect->setMarginGroup(QCP::msTop | QCP::msBottom, m_mapMarginGroup);
        if (titled) {
            drawn.title = new QCPTextElement(m_plot, map.name);
            layout->addElement(0, index, drawn.title);
        }

        QCPAxis *xAxis = rect->axis(QCPAxis::atBottom);
        QCPAxis *yAxis = rect->axis(QCPAxis::atLeft);
        const AxisCells across = axisCells(map.xs);
        const AxisCells up = axisCells(map.ys);
        xAxis->setTicker(mapTicker(map.xs, across));
        yAxis->setTicker(mapTicker(map.ys, up));
        // The cells are the grid; the lines would only show through the empty ones.
        xAxis->grid()->setVisible(false);
        yAxis->grid()->setVisible(false);
        drawn.xLower = across.lower();
        drawn.xUpper = across.upper();
        drawn.yLower = up.lower();
        drawn.yUpper = up.upper();

        const int columns = static_cast<int>(map.xs.size());
        const int rows = static_cast<int>(map.ys.size());
        const auto cell = [&map, columns](int x, int y) {
            const int at = y * columns + x;
            return at < map.cells.size() ? map.cells.at(at) : qQNaN();
        };

        auto *colorMap = new QCPColorMap(xAxis, yAxis);
        colorMap->removeFromLegend();
        colorMap->setInterpolate(false);
        colorMap->data()->setSize(across.dataSize, up.dataSize);
        colorMap->data()->setRange(across.centres, up.centres);
        for (int x = 0; x < across.dataSize; ++x) {
            for (int y = 0; y < up.dataSize; ++y)
                colorMap->data()->setCell(x, y, cell(columns == 1 ? 0 : x, rows == 1 ? 0 : y));
        }
        colorMap->setColorScale(m_colorScale);
        colorMap->setGradient(gradient);
        colorMap->setDataRange(range);
        drawn.colorMap = colorMap;

        // The value in each cell, when the cells have room for it.
        if (columns * rows <= kMaxLabelledCells) {
            for (int y = 0; y < rows; ++y) {
                for (int x = 0; x < columns; ++x) {
                    const double value = cell(x, y);
                    if (!std::isfinite(value))
                        continue;
                    auto *label = new QCPItemText(m_plot);
                    label->setClipAxisRect(rect);
                    label->setClipToAxisRect(true);
                    label->position->setAxes(xAxis, yAxis);
                    label->position->setType(QCPItemPosition::ptPlotCoords);
                    label->position->setCoords(across.positions.at(x), up.positions.at(y));
                    label->setPositionAlignment(Qt::AlignCenter);
                    label->setText(QString::number(value, 'f', decimals));
                    QFont font = label->font();
                    font.setPointSize(std::max(6, fontSize - 1));
                    label->setFont(font);
                    drawn.labels << label;
                    drawn.labelBackgrounds << gradient.color(value, range);
                }
            }
        }

        if (map.bestX >= 0 && map.bestX < columns && map.bestY >= 0 && map.bestY < rows) {
            auto *frame = new QCPItemRect(m_plot);
            frame->setClipAxisRect(rect);
            frame->setClipToAxisRect(true);
            const double x = across.positions.at(map.bestX);
            const double y = up.positions.at(map.bestY);
            for (QCPItemPosition *corner : {frame->topLeft, frame->bottomRight}) {
                corner->setAxes(xAxis, yAxis);
                corner->setType(QCPItemPosition::ptPlotCoords);
            }
            frame->topLeft->setCoords(x - across.halfCell, y + up.halfCell);
            frame->bottomRight->setCoords(x + across.halfCell, y - up.halfCell);
            frame->setBrush(Qt::NoBrush);
            drawn.bestFrame = frame;
        }
        m_drawnMaps << drawn;
    }

    // The new panel and the scale take the theme; the labels follow the maps.
    ThemeManager::applyPlotTheme(m_plot, m_theme, m_settings.plot_font_size);
    applyPens(m_theme);
    retranslate();
    rescaleMaps();
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void ResultPlotController::clearMaps()
{
    if (!m_initialized || (m_drawnMaps.isEmpty() && !m_colorScale && !m_sideRect)) {
        m_maps.clear();
        return;
    }
    // The measuring markers may sit in the second panel, which is about to go.
    m_measure->clear();
    for (const DrawnMap &drawn : std::as_const(m_drawnMaps)) {
        for (QCPItemText *label : drawn.labels)
            m_plot->removeItem(label);
        if (drawn.bestFrame)
            m_plot->removeItem(drawn.bestFrame);
        if (drawn.colorMap)
            m_plot->removePlottable(drawn.colorMap);
        if (drawn.title)
            m_plot->plotLayout()->remove(drawn.title);
    }
    m_drawnMaps.clear();
    m_maps.clear();
    if (m_colorScale)
        m_plot->plotLayout()->remove(m_colorScale);
    if (m_sideRect)
        m_plot->plotLayout()->remove(m_sideRect);
    // The rows and columns the titles and the scale leave behind.
    m_plot->plotLayout()->simplify();

    QCPAxisRect *main = m_plot->axisRect();
    main->setMarginGroup(QCP::msTop | QCP::msBottom, nullptr);
    for (QCPAxis *axis : {main->axis(QCPAxis::atBottom), main->axis(QCPAxis::atLeft)}) {
        axis->setTicker(QSharedPointer<QCPAxisTicker>(new QCPAxisTicker));
        axis->grid()->setVisible(true);
    }
}

void ResultPlotController::rescaleMaps()
{
    for (const DrawnMap &drawn : std::as_const(m_drawnMaps)) {
        if (!drawn.rect)
            continue;
        drawn.rect->axis(QCPAxis::atBottom)->setRange(drawn.xLower, drawn.xUpper);
        drawn.rect->axis(QCPAxis::atLeft)->setRange(drawn.yLower, drawn.yUpper);
    }
}

void ResultPlotController::applyMapPens(const QString &theme)
{
    if (m_drawnMaps.isEmpty())
        return;
    const QColor foreground = ThemeManager::foregroundColor(theme);
    const int fontSize = m_settings.plot_font_size;
    // The scale is not an axis rect of the plot, so the plot theme passes it by.
    if (m_colorScale)
        styleAxis(m_colorScale->axis(), theme, fontSize);
    for (const DrawnMap &drawn : std::as_const(m_drawnMaps)) {
        if (drawn.title) {
            drawn.title->setTextColor(foreground);
            QFont font = drawn.title->font();
            font.setPointSize(fontSize + 1);
            font.setBold(true);
            drawn.title->setFont(font);
        }
        for (int i = 0; i < drawn.labels.size(); ++i)
            drawn.labels.at(i)->setColor(labelColor(drawn.labelBackgrounds.value(i)));
        // The outline stands out against the brightest cells and the background.
        if (auto *frame = qobject_cast<QCPItemRect *>(drawn.bestFrame))
            frame->setPen(QPen(foreground, 2.5));
    }
}

bool ResultPlotController::saveMapsCsv(const QString &filePath, QString *error)
{
    // One group of columns per map: the two parameters and the value, a row per cell,
    // the column parameter outer as in the test's own summary file.
    QVector<QVector<QStringList>> groups;
    QStringList header;
    int rows = 0;
    for (const GridMap &map : std::as_const(m_maps)) {
        // In a comparison the columns carry the test they belong to.
        const QString prefix =
                m_comparison ? QStringLiteral("test%1_").arg(map.dataset + 1) : QString();
        header << prefix + map.xColumn << prefix + map.yColumn << prefix + map.valueColumn;
        QVector<QStringList> lines;
        const int columns = static_cast<int>(map.xs.size());
        for (int x = 0; x < columns; ++x) {
            for (int y = 0; y < map.ys.size(); ++y) {
                const int at = y * columns + x;
                lines.push_back({csvNumber(map.xs.at(x)), csvNumber(map.ys.at(y)),
                                 csvNumber(at < map.cells.size() ? map.cells.at(at) : qQNaN())});
            }
        }
        rows = qMax(rows, static_cast<int>(lines.size()));
        groups << lines;
    }

    QSaveFile file(filePath);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Text)) {
        if (error)
            *error = tr("Could not write %1: %2").arg(filePath, file.errorString());
        return false;
    }
    QTextStream out(&file);
    out.setEncoding(QStringConverter::Utf8);
    out << header.join(QLatin1Char(',')) << '\n';
    for (int row = 0; row < rows; ++row) {
        QStringList cells;
        for (const QVector<QStringList> &lines : std::as_const(groups))
            cells << (row < lines.size() ? lines.at(row)
                                         : QStringList{QString(), QString(), QString()});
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
