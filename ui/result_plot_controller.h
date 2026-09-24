#ifndef VBDA_UI_RESULT_PLOT_CONTROLLER_H
#define VBDA_UI_RESULT_PLOT_CONTROLLER_H

#include "app_types.h"
#include "savefiledialog.h"
#include "ui/plot_export.h"
#include "ui/plot_measurement.h"

#include <QObject>
#include <QSet>
#include <QString>
#include <QVector>

QT_BEGIN_NAMESPACE
class QMouseEvent;
class QVBoxLayout;
class QWidget;
QT_END_NAMESPACE

class QCPGraph;
class QCPItemText;
class QCustomPlot;

/// The chart on the results card and in compare mode.
///
/// Unlike LivePlotController this draws finished data: a test is read from disk and
/// handed over as complete series, so there is no clock, no buffer and no draw timer.
/// Compare mode is the same plot with series from two tests, told apart by `dataset`.
///
/// The picture never moves, so it behaves like the Live Test plot on pause all the
/// time: the wheel zooms, a rectangle drawn with the left button zooms into it,
/// dragging with the right button held down pans, a
/// click picks a point to measure, and a double click brings the whole data back.
class ResultPlotController : public QObject
{
    Q_OBJECT

public:
    enum class Role {
        Measured,  ///< solid
        Reference, ///< dashed, in the set-point colour
        Auxiliary, ///< a further measurement of the same quantity, e.g. the DYN-200
    };

    /// One curve. Keys are whatever the plot type is indexed by: seconds for a
    /// transient, hertz for a Bode plot, amperes for a k_t sweep.
    struct Series
    {
        QString name;
        /// Column name in a CSV export; data, not interface text, so never translated.
        QString csvColumn;
        QVector<double> keys;
        QVector<double> values;
        Role role = Role::Measured;
        /// 0 for the test being viewed, 1 for the one it is compared against.
        int dataset = 0;
    };

    explicit ResultPlotController(QObject *parent = nullptr);

    /// Builds the chart inside the placeholder widget from mainwindow.ui.
    void setupPlot(QWidget *hostWidget);

    void applySettings(const UiSettings &settings);
    void applyTheme(const QString &theme);
    /// QCustomPlot elements are not widgets and never receive QEvent::LanguageChange,
    /// so the axis labels are re-applied from here after a language change.
    void retranslate();

    /// Axis labels belong to the plot type, so the caller supplies them already
    /// translated and repeats the call from its own retranslate step. `keyColumn`
    /// names the shared key column of a CSV export.
    void setAxisLabels(const QString &xLabel, const QString &yLabel,
                       const QString &keyColumn = QStringLiteral("key"));

    /// Compare mode: each test gets one colour for all its curves, and the role
    /// only sets the line style (reference dashed, a further measurement dotted).
    /// Off, the roles have colours of their own, as on the live plots.
    void setComparison(bool comparison);

    void setSeries(const QVector<Series> &series);
    void clear();
    /// A line of text over the middle of the plot, e.g. while the data are loading;
    /// empty hides it.
    void setMessage(const QString &text);
    /// Fits the axes to the data again after zooming.
    void resetView();

    const PlotMeasurement &measurement() const;
    void clearMeasurement();

    bool saveImage(const QString &filePath, plot_export::ImageFormat format,
                   const QString &exportTheme, int dpi, QString *error);
    /// The curves on the plot, whole. Curves sampled together share one key column.
    bool saveCsv(const QString &filePath, QString *error);
    /// The plot as it is into `filePath`, in the format, theme and DPI of `options`.
    bool save(const QString &filePath, const SaveFileDialog::Options &options, QString *error);

signals:
    void measurementChanged(const PlotMeasurement &measurement);

private slots:
    void onMouseDoubleClick(QMouseEvent *event);

private:
    void applyPens(const QString &theme);
    void rescaleAxes();
    /// What a curve is remembered by when hidden from the legend: its test and its
    /// role, which stay the same across the quantities of the data combo.
    static int hiddenKey(const Series &series);

    QCustomPlot *m_plot = nullptr;
    QVBoxLayout *m_layout = nullptr;
    QCPItemText *m_message = nullptr;
    PlotMeasurementTool *m_measure = nullptr;
    QVector<QCPGraph *> m_graphs;
    QVector<Series> m_series;
    /// hiddenKey() of the curves the user hid by clicking the legend.
    QSet<int> m_hidden;

    UiSettings m_settings;
    QString m_theme = QStringLiteral("dark");
    QString m_xLabel;
    QString m_yLabel;
    QString m_keyColumn = QStringLiteral("key");
    bool m_comparison = false;
    bool m_initialized = false;
};

#endif // VBDA_UI_RESULT_PLOT_CONTROLLER_H
