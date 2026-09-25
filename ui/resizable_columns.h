#ifndef VBDA_UI_RESIZABLE_COLUMNS_H
#define VBDA_UI_RESIZABLE_COLUMNS_H

#include <QObject>
#include <QVector>

QT_BEGIN_NAMESPACE
class QAbstractItemView;
class QHeaderView;
QT_END_NAMESPACE

/// Columns of a table or tree that the user widens and narrows by dragging the
/// dividers in the header.
///
/// Until the user does, the columns follow their contents and the width left over
/// goes to `stretchColumn`, also when the view itself is resized. Once a divider has
/// been dragged the widths are the user's and stay as they are, until reset().
/// The last column always takes up what is left, so there is no gap on the right.
class ResizableColumns : public QObject
{
    Q_OBJECT

public:
    ResizableColumns(QAbstractItemView *view, QHeaderView *header, int stretchColumn);

    /// Fits the columns to their contents, unless the user has set the widths.
    void fit();
    /// Forgets the user's widths, e.g. when the view shows something else, and fits.
    void reset();
    /// The narrowest the view can be for fit() to leave no horizontal scroll bar:
    /// every column at its contents and the stretch column at its floor, plus the
    /// frame and room for a vertical scroll bar.
    int minimumViewWidth() const;

protected:
    bool eventFilter(QObject *watched, QEvent *event) override;

private:
    void onSectionResized(int logicalIndex);
    /// What each column needs for its contents and its title.
    QVector<int> contentWidths() const;
    /// The least the stretch column is shrunk to, given what it needs.
    int stretchFloor(int needed) const;

    QAbstractItemView *m_view = nullptr;
    QHeaderView *m_header = nullptr;
    int m_stretchColumn = 0;
    bool m_userResized = false;
    /// Set while fit() sets the widths, which are not the user's doing.
    bool m_fitting = false;
};

#endif // VBDA_UI_RESIZABLE_COLUMNS_H
