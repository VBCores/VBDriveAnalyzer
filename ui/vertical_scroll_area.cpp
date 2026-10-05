#include "ui/vertical_scroll_area.h"

#include <QAbstractSlider>
#include <QAbstractSpinBox>
#include <QComboBox>
#include <QCoreApplication>
#include <QEvent>
#include <QScrollBar>

#include <algorithm>

VerticalScrollArea::VerticalScrollArea(QWidget *parent)
    : QScrollArea(parent)
{
    setWidgetResizable(true);
    setFrameShape(QFrame::NoFrame);
    setHorizontalScrollBarPolicy(Qt::ScrollBarAlwaysOff);
    // No taller than the form: what is left of the column goes to the spacer below,
    // so Run Test stays right under the last row.
    setSizePolicy(QSizePolicy::Preferred, QSizePolicy::Maximum);
}

void VerticalScrollArea::shareWidth(const QList<VerticalScrollArea *> &areas)
{
    const auto group = std::make_shared<const WidthGroup>(areas.cbegin(), areas.cend());
    for (VerticalScrollArea *area : areas) {
        area->m_widthGroup = group;
        // The column neither grows with the window nor gives way to it: either would
        // set it apart from the others again.
        area->setSizePolicy(QSizePolicy::Fixed, area->sizePolicy().verticalPolicy());
        area->updateGeometry();
    }
}

QSize VerticalScrollArea::sizeHint() const
{
    if (!widget())
        return QScrollArea::sizeHint();
    return {groupWidth(), widget()->sizeHint().height() + 2 * frameWidth()};
}

QSize VerticalScrollArea::minimumSizeHint() const
{
    if (!widget())
        return QScrollArea::minimumSizeHint();
    const int width = m_widthGroup ? groupWidth()
                                   : widget()->minimumSizeHint().width() + chromeWidth();
    return {width, QScrollArea::minimumSizeHint().height()};
}

bool VerticalScrollArea::eventFilter(QObject *watched, QEvent *event)
{
    // The form's hints change with the language, the font and the rows it shows;
    // the column follows them, and the whole group with it.
    if (watched == widget() && event->type() == QEvent::LayoutRequest) {
        if (!m_widthGroup) {
            updateGeometry();
        } else {
            for (const QPointer<VerticalScrollArea> &area : *m_widthGroup) {
                if (area)
                    area->updateGeometry();
            }
        }
    }
    if (event->type() == QEvent::Wheel && takesWheel(watched)
        && !static_cast<QWidget *>(watched)->hasFocus()
        && widget()->isAncestorOf(static_cast<QWidget *>(watched))) {
        QCoreApplication::sendEvent(verticalScrollBar(), event);
        return true;
    }
    return QScrollArea::eventFilter(watched, event);
}

void VerticalScrollArea::showEvent(QShowEvent *event)
{
    // The form is complete by the time it is first shown. Without wheel focus a field
    // is not focused by the wheel itself, so the filter sees it unfocused.
    if (widget()) {
        for (QWidget *field : widget()->findChildren<QWidget *>()) {
            if (takesWheel(field)) {
                field->setFocusPolicy(Qt::StrongFocus);
                field->installEventFilter(this);
            }
        }
    }
    QScrollArea::showEvent(event);
}

int VerticalScrollArea::chromeWidth() const
{
    return verticalScrollBar()->sizeHint().width() + 2 * frameWidth();
}

int VerticalScrollArea::naturalWidth() const
{
    return widget()->sizeHint().width() + chromeWidth();
}

int VerticalScrollArea::groupWidth() const
{
    if (!m_widthGroup)
        return naturalWidth();
    int width = 0;
    for (const QPointer<VerticalScrollArea> &area : *m_widthGroup) {
        if (area && area->widget())
            width = std::max(width, area->naturalWidth());
    }
    return width;
}

bool VerticalScrollArea::takesWheel(const QObject *object)
{
    return qobject_cast<const QAbstractSpinBox *>(object)
            || qobject_cast<const QAbstractSlider *>(object)
            || qobject_cast<const QComboBox *>(object);
}
