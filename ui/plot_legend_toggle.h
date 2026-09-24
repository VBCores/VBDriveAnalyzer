#ifndef VBDA_UI_PLOT_LEGEND_TOGGLE_H
#define VBDA_UI_PLOT_LEGEND_TOGGLE_H

#include <QObject>
#include <QPointF>
#include <QPointer>

QT_BEGIN_NAMESPACE
class QMouseEvent;
QT_END_NAMESPACE

class QCPAbstractPlottable;
class QCustomPlot;

/// Hiding and showing a curve by clicking its name in the legend. A hidden curve
/// keeps its legend entry, with the name greyed out, so it can be brought back.
///
/// QCustomPlot's own legendClick signal never fires on a plot with a zoom
/// rectangle, which takes every press, so the clicks are watched here instead.
class PlotLegendToggle : public QObject
{
    Q_OBJECT

public:
    explicit PlotLegendToggle(QCustomPlot *plot, QObject *parent = nullptr);

    /// The curve whose legend entry is at `pos`, or null.
    static QCPAbstractPlottable *plottableAt(QCustomPlot *plot, const QPointF &pos);
    /// Whether `pos` is on the legend; other clicking tools leave such clicks alone.
    static bool isOnLegend(QCustomPlot *plot, const QPointF &pos);
    /// Greys out the names of hidden curves and gives the others the legend's text
    /// colour. Setting the legend's text colour resets every name, so whatever does
    /// that calls this afterwards.
    static void updateItemColors(QCustomPlot *plot);

signals:
    /// The user clicked the legend entry of `plottable`, which is now `visible`.
    void visibilityToggled(QCPAbstractPlottable *plottable, bool visible);

private:
    void onMousePress(QMouseEvent *event);
    void onMouseRelease(QMouseEvent *event);

    QCustomPlot *m_plot = nullptr;
    QPointer<QCPAbstractPlottable> m_pressed;
    QPointF m_pressPos;
};

#endif // VBDA_UI_PLOT_LEGEND_TOGGLE_H
