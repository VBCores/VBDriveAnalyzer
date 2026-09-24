#ifndef VBDA_UI_PLOT_PAN_H
#define VBDA_UI_PLOT_PAN_H

#include <QList>
#include <QObject>
#include <QPoint>
#include <QPointer>

class QCPAxis;
class QCPRange;
class QCustomPlot;

/// Panning a plot while the right button is held down.
///
/// QCustomPlot pans with the left button only, and with a zoom rectangle switched
/// on it never does: the rectangle takes every button. This tool takes the right
/// button away from the plot and drags the axes with it instead. It works whenever
/// the plot allows range dragging (QCP::iRangeDrag), i.e. on the paused Live Test
/// plot and on the results card, and leaves the plot alone otherwise.
class PlotPanTool : public QObject
{
    Q_OBJECT

public:
    /// Watches the mouse on `plot`.
    explicit PlotPanTool(QCustomPlot *plot, QObject *parent = nullptr);

protected:
    bool eventFilter(QObject *watched, QEvent *event) override;

private:
    void pan(const QPoint &pos);

    QCustomPlot *m_plot = nullptr;
    bool m_panning = false;
    /// Where the right button went down, and the ranges of the axes back then.
    QPoint m_startPos;
    QList<QPointer<QCPAxis>> m_horzAxes;
    QList<QPointer<QCPAxis>> m_vertAxes;
    QList<QCPRange> m_horzStart;
    QList<QCPRange> m_vertStart;
};

#endif // VBDA_UI_PLOT_PAN_H
