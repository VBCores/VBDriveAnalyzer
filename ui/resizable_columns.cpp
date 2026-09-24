#include "ui/resizable_columns.h"

#include <QAbstractItemView>
#include <QEvent>
#include <QHeaderView>
#include <QVector>

ResizableColumns::ResizableColumns(QAbstractItemView *view, QHeaderView *header,
                                   int stretchColumn)
    : QObject(view)
    , m_view(view)
    , m_header(header)
    , m_stretchColumn(stretchColumn)
{
    m_header->setSectionResizeMode(QHeaderView::Interactive);
    m_header->setStretchLastSection(true);
    m_header->setSectionsMovable(false);
    connect(m_header, &QHeaderView::sectionResized, this,
            [this](int logicalIndex) { onSectionResized(logicalIndex); });
    m_view->viewport()->installEventFilter(this);
}

void ResizableColumns::onSectionResized(int logicalIndex)
{
    // The last column follows the width of the view by itself; any other one moves
    // only when a divider is dragged.
    if (!m_fitting && logicalIndex != m_header->count() - 1)
        m_userResized = true;
}

void ResizableColumns::reset()
{
    m_userResized = false;
    fit();
}

void ResizableColumns::fit()
{
    const int count = m_header->count();
    if (m_userResized || count == 0)
        return;

    QVector<int> widths(count);
    int total = 0;
    for (int column = 0; column < count; ++column) {
        const int header = m_header->isHidden() ? 0 : m_header->sectionSizeHint(column);
        widths[column] = qMax(header, m_view->sizeHintForColumn(column));
        total += widths[column];
    }
    // The stretch column takes up the room left over, or gives up what is missing,
    // so the columns fill the view without a horizontal scroll bar. Below a sensible
    // width it stops shrinking and the view scrolls instead.
    const int spare = m_view->viewport()->width() - total;
    if (m_stretchColumn >= 0 && m_stretchColumn < count) {
        const int least = qMin(widths.at(m_stretchColumn), 3 * m_header->minimumSectionSize());
        widths[m_stretchColumn] = qMax(least, widths.at(m_stretchColumn) + spare);
    }

    m_fitting = true;
    // The last column is stretched over what is left, but never below the width it
    // was last given, so it is given its own too.
    for (int column = 0; column < count; ++column)
        m_header->resizeSection(column, widths.at(column));
    m_fitting = false;
}

bool ResizableColumns::eventFilter(QObject *watched, QEvent *event)
{
    if (watched == m_view->viewport() && event->type() == QEvent::Resize)
        fit();
    return QObject::eventFilter(watched, event);
}
