#ifndef VBDA_UI_PLOT_MEASUREMENT_H
#define VBDA_UI_PLOT_MEASUREMENT_H

#include <QObject>
#include <QPointF>
#include <QString>

QT_BEGIN_NAMESPACE
class QLabel;
class QMouseEvent;
QT_END_NAMESPACE

class QCPGraph;
class QCustomPlot;

/// Points picked on a plot, in display units. `points` is 0, 1 or 2; the second
/// point is only meaningful when there are two.
struct PlotMeasurement
{
    int points = 0;
    double x1 = 0.0;
    double y1 = 0.0;
    double x2 = 0.0;
    double y2 = 0.0;
};

/// Picking points on a plot by clicking it: the first click marks a point, the
/// second a pair, the third starts over. The points are drawn as markers with no
/// line between them. A press and release far apart are a drag (pan or zoom
/// rectangle), not a click.
///
/// Shared by the paused Live Test plot and the results card.
class PlotMeasurementTool : public QObject
{
    Q_OBJECT

public:
    /// Adds the marker graph to `plot`; it stays out of the legend.
    explicit PlotMeasurementTool(QCustomPlot *plot, QObject *parent = nullptr);

    void setEnabled(bool enabled);
    bool isEnabled() const { return m_enabled; }
    /// Forgets the points, e.g. when the picture they were taken on changes.
    void clear();
    /// Takes back the last click. A double click reaches the plot as a click first,
    /// and a plot that uses the double click for something else undoes it this way.
    void revertLastClick();
    /// The values on the plot were multiplied by `factor`; the points follow them.
    void scaleY(double factor);
    void applyTheme(const QString &theme);

    const PlotMeasurement &measurement() const { return m_measurement; }
    QCPGraph *markerGraph() const { return m_markers; }

    /// Shows a measurement in the four read-out labels under a plot: the first
    /// point, and the X and Y distance to the second. `xSuffix` follows the numbers
    /// on the X axis, e.g. " s".
    static void showInLabels(const PlotMeasurement &measurement, QLabel *x, QLabel *y,
                             QLabel *dx, QLabel *dy, const QString &xSuffix);

signals:
    void measurementChanged(const PlotMeasurement &measurement);

private slots:
    void onMousePress(QMouseEvent *event);
    void onMouseRelease(QMouseEvent *event);

private:
    void redrawMarkers();

    QCustomPlot *m_plot = nullptr;
    QCPGraph *m_markers = nullptr;
    bool m_enabled = false;
    PlotMeasurement m_measurement;
    /// The measurement as it was before the last click.
    PlotMeasurement m_beforeClick;
    bool m_canRevert = false;
    /// Where the left button went down.
    QPointF m_pressPos;
    bool m_pressed = false;
};

#endif // VBDA_UI_PLOT_MEASUREMENT_H
