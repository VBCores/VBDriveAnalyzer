#ifndef VBDA_UI_RESULT_PLOT_CONTROLLER_H
#define VBDA_UI_RESULT_PLOT_CONTROLLER_H

#include "app_types.h"
#include "savefiledialog.h"
#include "ui/plot_export.h"
#include "ui/plot_measurement.h"

#include <QColor>
#include <QObject>
#include <QPointer>
#include <QSet>
#include <QString>
#include <QStringList>
#include <QVector>

#include <optional>

QT_BEGIN_NAMESPACE
class QMouseEvent;
class QVBoxLayout;
class QWidget;
QT_END_NAMESPACE

class QCPAbstractItem;
class QCPAxis;
class QCPAxisRect;
class QCPColorMap;
class QCPColorScale;
class QCPGraph;
class QCPItemText;
class QCPMarginGroup;
class QCPTextElement;
class QCustomPlot;
class PlotCrosshairTool;

/// The chart on the results card and in compare mode.
///
/// Unlike LivePlotController this draws finished data: a test is read from disk and
/// handed over as complete series, so there is no clock, no buffer and no draw timer.
/// Compare mode is the same plot with series from two tests, told apart by `dataset`.
///
/// A plot type may stack panels over one another with a shared X axis, e.g. the
/// amplitude and the phase of a Bode plot; setAxisLabels() says how many.
///
/// A value over a grid of two parameters, e.g. the bandwidth over the (Kp, Kd) pairs,
/// is drawn as a colour map instead; see setMaps().
///
/// The picture never moves, so it behaves like the Live Test plot on pause all the
/// time: the wheel zooms, a rectangle drawn with the left button zooms into it,
/// dragging with the right button held down pans, a
/// click picks a point to measure, and a double click brings the whole data back.
/// The crosshair reads the curves out under the cursor; see PlotCrosshairTool.
class ResultPlotController : public QObject
{
    Q_OBJECT

public:
    enum class Role {
        Measured,  ///< solid
        Reference, ///< dashed, in the set-point colour
        Auxiliary, ///< a further measurement of the same quantity, e.g. the DYN-200
        Derived,   ///< worked out from the measured curves, e.g. the k_t of both
                   ///< directions of a k_t sweep together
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
        /// The panel the curve is drawn in, from the top; see setAxisLabels().
        int panel = 0;
        /// Each sample marked with a dot, for curves of a few measured points.
        bool markers = false;
        /// Whether the legend lists the curve. A curve left out is shown and hidden
        /// with the listed curve of its test and role, e.g. the phase of a Bode plot
        /// with its amplitude.
        bool inLegend = true;
        /// A level to read the data against, e.g. -3 dB: a thin dashed line in the
        /// axis colour, never in the legend, never hidden and not exported as data.
        bool guide = false;
        /// False draws the markers alone, for measured points that a line between
        /// them would misrepresent.
        bool line = true;
        /// Tells the curve apart from the other curves of its test and role, e.g.
        /// "+" and "−" for the two directions of a k_t sweep; translated. Compare
        /// mode names such a curve "<test> — <tag>".
        QString tag;
        /// The Y axis of panel 0 the curve is drawn against; see setValueAxes().
        int axis = 0;
    };

    /// A value over a grid of two parameters, drawn as a colour map with the value
    /// written in each cell.
    struct GridMap
    {
        /// The test the map belongs to, written over it in compare mode; empty on
        /// the results card.
        QString name;
        /// Translated axis labels: across, up and the colour scale.
        QString xLabel;
        QString yLabel;
        QString valueLabel;
        /// CSV column names; data, not interface text.
        QString xColumn;
        QString yColumn;
        QString valueColumn;
        /// The parameter values of the columns and rows, each ascending.
        QVector<double> xs;
        QVector<double> ys;
        /// ys.size() rows of xs.size() cells, row by row; NaN where there is no value.
        QVector<double> cells;
        /// The cell outlined as the best one; -1 for none.
        int bestX = -1;
        int bestY = -1;
        /// 0 for the test being viewed, 1 for the one it is compared against.
        int dataset = 0;
    };

    /// How a Y axis is fitted to the data, for quantities with a natural span, e.g.
    /// the phase of a Bode plot. A bound left out follows the curves on show,
    /// `margin` beyond them.
    struct ValueScale
    {
        std::optional<double> lower;
        std::optional<double> upper;
        double margin = 0.0;
    };

    explicit ResultPlotController(QObject *parent = nullptr);

    /// Builds the chart inside the placeholder widget from mainwindow.ui.
    void setupPlot(QWidget *hostWidget);

    void applySettings(const UiSettings &settings);
    void applyTheme(const QString &theme);
    /// The colour of test `dataset` in a comparison, in the theme on screen.
    QColor comparisonColor(int dataset) const;
    /// QCustomPlot elements are not widgets and never receive QEvent::LanguageChange,
    /// so the axis labels are re-applied from here after a language change.
    void retranslate();

    /// Axis labels belong to the plot type, so the caller supplies them already
    /// translated and repeats the call from its own retranslate step. `keyColumn`
    /// names the shared key column of a CSV export.
    void setAxisLabels(const QString &xLabel, const QString &yLabel,
                       const QString &keyColumn = QStringLiteral("key"));
    /// The same for a plot of stacked panels, one Y label for each, from the top.
    /// The panels take effect with the next setSeries().
    void setAxisLabels(const QString &xLabel, const QStringList &yLabels,
                       const QString &keyColumn = QStringLiteral("key"));

    /// Several Y axes on one panel, one for each quantity, from the first on the
    /// left: inner left, outer left, inner right, outer right (at most four). Each
    /// axis takes the colour of its curves, which then tells the quantities apart in
    /// either mode; in a comparison the second test is dashed. Call after
    /// setAxisLabels(), which goes back to one axis; takes effect with the next
    /// setSeries(). A click measures against the first axis.
    void setValueAxes(const QStringList &labels);
    /// How each Y axis is fitted: those of setValueAxes() on the upper panel (one
    /// when there are none), then the lower panel's. An axis without one fits the
    /// data. Call after setAxisLabels(), which clears them; takes effect with the
    /// next setSeries() and on every reset of the view.
    void setValueScales(const QVector<ValueScale> &scales);

    /// Compare mode: each test gets one colour for all its curves, and the role
    /// only sets the line style (reference dashed, a further measurement dotted).
    /// Off, the roles have colours of their own, as on the live plots.
    void setComparison(bool comparison);

    void setSeries(const QVector<Series> &series);
    /// Up to two maps side by side under one colour scale, so their colours compare.
    /// Maps that are all a single row (or all a single column) have nothing to show
    /// in colour; they are drawn as curves of the value over the parameter that
    /// changes, which a comparison lays over one another.
    void setMaps(const QVector<GridMap> &maps);
    void clear();
    /// A line of text over the middle of the plot, e.g. while the data are loading;
    /// empty hides it.
    void setMessage(const QString &text);
    /// Fits the axes to the data again after zooming.
    void resetView();
    /// Marks where a vertical line under the cursor crosses the curves; see
    /// PlotCrosshairTool. Off by default. A colour map has no curves to mark.
    void setCrosshairEnabled(bool enabled);
    bool isCrosshairEnabled() const;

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
    static QColor comparisonColor(int dataset, const QString &theme);
    void rescaleAxes();
    /// Removes the curves, and the lower panel unless `count` asks for it.
    void setPanelCount(int count);
    QCPAxisRect *panelRect(int panel) const;
    /// Axis `index` of setValueAxes() on the upper panel.
    QCPAxis *valueAxis(int index) const;
    /// The Y axis `series` is drawn against.
    QCPAxis *seriesAxis(const Series &series) const;
    /// Adds or removes the extra Y axes of the upper panel for m_valueAxes.
    void updateValueAxes();
    void removeGraphs();
    /// Takes the colour maps down with everything drawn for them.
    void clearMaps();
    /// Fits the axes of each map to its cells.
    void rescaleMaps();
    void applyMapPens(const QString &theme);
    bool saveMapsCsv(const QString &filePath, QString *error);
    /// What a curve is remembered by when hidden from the legend: its test and its
    /// role, which stay the same across the quantities of the data combo.
    static int hiddenKey(const Series &series);

    QCustomPlot *m_plot = nullptr;
    QVBoxLayout *m_layout = nullptr;
    QCPItemText *m_message = nullptr;
    PlotMeasurementTool *m_measure = nullptr;
    PlotCrosshairTool *m_crosshair = nullptr;
    QVector<QCPGraph *> m_graphs;
    QVector<Series> m_series;
    /// The second panel, while the plot type has one.
    QPointer<QCPAxisRect> m_lowerRect;
    QCPMarginGroup *m_marginGroup = nullptr;
    /// hiddenKey() of the curves the user hid by clicking the legend.
    QSet<int> m_hidden;

    /// Colour map mode: the maps as given, and what was drawn for each.
    struct DrawnMap
    {
        QPointer<QCPAxisRect> rect;
        QCPColorMap *colorMap = nullptr;
        /// Where the cells lie on the axes, edges included.
        double xLower = 0.0;
        double xUpper = 0.0;
        double yLower = 0.0;
        double yUpper = 0.0;
        QVector<QCPItemText *> labels;
        /// The colour of the cell under each label, for its contrast.
        QVector<QColor> labelBackgrounds;
        QCPAbstractItem *bestFrame = nullptr;
        QPointer<QCPTextElement> title;
    };
    QVector<GridMap> m_maps;
    QVector<DrawnMap> m_drawnMaps;
    QPointer<QCPColorScale> m_colorScale;
    /// The second map's panel, beside the first.
    QPointer<QCPAxisRect> m_sideRect;
    QCPMarginGroup *m_mapMarginGroup = nullptr;

    UiSettings m_settings;
    QString m_theme = QStringLiteral("dark");
    QString m_xLabel;
    QStringList m_yLabels;
    /// The axes of setValueAxes(); empty for one.
    QStringList m_valueAxes;
    /// The scales of setValueScales(); empty for fitting every axis to the data.
    QVector<ValueScale> m_valueScales;
    QString m_keyColumn = QStringLiteral("key");
    bool m_comparison = false;
    bool m_initialized = false;
};

#endif // VBDA_UI_RESULT_PLOT_CONTROLLER_H
