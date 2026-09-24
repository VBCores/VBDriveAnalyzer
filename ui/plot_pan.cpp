#include "ui/plot_pan.h"

#include "third_party/qcustomplot/qcustomplot.h"

#include <QMouseEvent>

namespace {
/// `start` moved along `axis` by the drag from pixel `fromPx` to `toPx`.
QCPRange shifted(const QCPAxis *axis, const QCPRange &start, double fromPx, double toPx)
{
    // The axes keep the size of the range while panning, so the mapping between
    // pixels and values the current range gives is the one the start range had.
    if (axis->scaleType() == QCPAxis::stLogarithmic) {
        const double ratio = axis->pixelToCoord(fromPx) / axis->pixelToCoord(toPx);
        return QCPRange(start.lower * ratio, start.upper * ratio);
    }
    const double diff = axis->pixelToCoord(fromPx) - axis->pixelToCoord(toPx);
    return QCPRange(start.lower + diff, start.upper + diff);
}
} // namespace

PlotPanTool::PlotPanTool(QCustomPlot *plot, QObject *parent)
    : QObject(parent)
    , m_plot(plot)
{
    m_plot->installEventFilter(this);
}

bool PlotPanTool::eventFilter(QObject *watched, QEvent *event)
{
    if (watched != m_plot)
        return false;

    switch (event->type()) {
    case QEvent::MouseButtonPress:
    case QEvent::MouseButtonDblClick: {
        auto *mouse = static_cast<QMouseEvent *>(event);
        if (mouse->button() != Qt::RightButton)
            return false;
        // Not in the middle of a zoom rectangle drawn with another button.
        if (mouse->buttons() != Qt::RightButton
            || !m_plot->interactions().testFlag(QCP::iRangeDrag))
            return false;
        QCPAxisRect *rect = m_plot->axisRectAt(mouse->position());
        if (!rect)
            return false;
        m_panning = true;
        m_startPos = mouse->position().toPoint();
        m_horzAxes.clear();
        m_vertAxes.clear();
        m_horzStart.clear();
        m_vertStart.clear();
        if (rect->rangeDrag().testFlag(Qt::Horizontal)) {
            for (QCPAxis *axis : rect->rangeDragAxes(Qt::Horizontal)) {
                m_horzAxes.append(axis);
                m_horzStart.append(axis->range());
            }
        }
        if (rect->rangeDrag().testFlag(Qt::Vertical)) {
            for (QCPAxis *axis : rect->rangeDragAxes(Qt::Vertical)) {
                m_vertAxes.append(axis);
                m_vertStart.append(axis->range());
            }
        }
        m_plot->setCursor(Qt::ClosedHandCursor);
        return true;
    }
    case QEvent::MouseMove:
        if (!m_panning)
            return false;
        pan(static_cast<QMouseEvent *>(event)->position().toPoint());
        return true;
    case QEvent::MouseButtonRelease: {
        auto *mouse = static_cast<QMouseEvent *>(event);
        if (!m_panning || mouse->button() != Qt::RightButton)
            return false;
        m_panning = false;
        m_plot->unsetCursor();
        return true;
    }
    default:
        return false;
    }
}

void PlotPanTool::pan(const QPoint &pos)
{
    for (int i = 0; i < m_horzAxes.size(); ++i) {
        if (QCPAxis *axis = m_horzAxes.at(i))
            axis->setRange(shifted(axis, m_horzStart.at(i), m_startPos.x(), pos.x()));
    }
    for (int i = 0; i < m_vertAxes.size(); ++i) {
        if (QCPAxis *axis = m_vertAxes.at(i))
            axis->setRange(shifted(axis, m_vertStart.at(i), m_startPos.y(), pos.y()));
    }
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}
