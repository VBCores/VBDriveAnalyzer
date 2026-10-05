#ifndef VBDA_UI_VERTICAL_SCROLL_AREA_H
#define VBDA_UI_VERTICAL_SCROLL_AREA_H

#include <QPointer>
#include <QScrollArea>

#include <memory>

/// The column of a test page's conditions: it scrolls vertically once the window is
/// too short for the form, and only then.
///
/// QScrollArea caps its size hint at a few dozen lines and knows nothing of the
/// form's width; this one asks for the whole form, plus room for the scroll bar, so
/// that a tall window shows every row and the column keeps its width whether or not
/// the bar is shown. The minimum height is the scroll area's own, which is what
/// frees the window from the length of the form.
///
/// Turning the wheel over the form scrolls it. A field under the pointer takes the
/// wheel only once it has been clicked into, so scrolling past a gain or a set-point
/// never changes it.
///
/// Areas joined by shareWidth() take one width, that of the widest form among them,
/// so that the columns of the pages stay in place when switching between them.
class VerticalScrollArea : public QScrollArea
{
    Q_OBJECT

public:
    explicit VerticalScrollArea(QWidget *parent = nullptr);

    static void shareWidth(const QList<VerticalScrollArea *> &areas);

    QSize sizeHint() const override;
    QSize minimumSizeHint() const override;

protected:
    bool eventFilter(QObject *watched, QEvent *event) override;
    void showEvent(QShowEvent *event) override;

private:
    int chromeWidth() const;
    int naturalWidth() const;
    int groupWidth() const;
    static bool takesWheel(const QObject *object);

    using WidthGroup = QList<QPointer<VerticalScrollArea>>;
    std::shared_ptr<const WidthGroup> m_widthGroup;
};

#endif // VBDA_UI_VERTICAL_SCROLL_AREA_H
