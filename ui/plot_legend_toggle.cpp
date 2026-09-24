#include "ui/plot_legend_toggle.h"

#include "third_party/qcustomplot/qcustomplot.h"

#include <QMouseEvent>

namespace {
/// A press and release further apart than this are a drag, not a click.
constexpr double kClickSlopPx = 4.0;
/// How much of the text colour a hidden curve's name keeps: grey on either theme.
constexpr int kHiddenAlpha = 90;
} // namespace

PlotLegendToggle::PlotLegendToggle(QCustomPlot *plot, QObject *parent)
    : QObject(parent)
    , m_plot(plot)
{
    connect(m_plot, &QCustomPlot::mousePress, this, &PlotLegendToggle::onMousePress);
    connect(m_plot, &QCustomPlot::mouseRelease, this, &PlotLegendToggle::onMouseRelease);
}

QCPAbstractPlottable *PlotLegendToggle::plottableAt(QCustomPlot *plot, const QPointF &pos)
{
    QCPLegend *legend = plot->legend;
    if (!legend || !legend->realVisibility())
        return nullptr;
    for (int i = 0; i < legend->itemCount(); ++i) {
        auto *item = qobject_cast<QCPPlottableLegendItem *>(legend->item(i));
        if (item && item->realVisibility() && item->outerRect().contains(pos.toPoint()))
            return item->plottable();
    }
    return nullptr;
}

bool PlotLegendToggle::isOnLegend(QCustomPlot *plot, const QPointF &pos)
{
    return plot->legend && plot->legend->realVisibility()
            && plot->legend->outerRect().contains(pos.toPoint());
}

void PlotLegendToggle::updateItemColors(QCustomPlot *plot)
{
    QCPLegend *legend = plot->legend;
    if (!legend)
        return;
    QColor hidden = legend->textColor();
    hidden.setAlpha(kHiddenAlpha);
    for (int i = 0; i < legend->itemCount(); ++i) {
        auto *item = qobject_cast<QCPPlottableLegendItem *>(legend->item(i));
        if (!item)
            continue;
        const bool shown = !item->plottable() || item->plottable()->visible();
        item->setTextColor(shown ? legend->textColor() : hidden);
    }
}

void PlotLegendToggle::onMousePress(QMouseEvent *event)
{
    m_pressPos = event->position();
    m_pressed = event->button() == Qt::LeftButton ? plottableAt(m_plot, m_pressPos) : nullptr;
}

void PlotLegendToggle::onMouseRelease(QMouseEvent *event)
{
    QCPAbstractPlottable *pressed = m_pressed;
    m_pressed = nullptr;
    if (!pressed || event->button() != Qt::LeftButton
        || QLineF(m_pressPos, event->position()).length() > kClickSlopPx
        || plottableAt(m_plot, event->position()) != pressed) {
        return;
    }
    const bool visible = !pressed->visible();
    pressed->setVisible(visible);
    updateItemColors(m_plot);
    m_plot->replot(QCustomPlot::rpQueuedReplot);
    emit visibilityToggled(pressed, visible);
}
