#ifndef VBDA_UI_LIVE_PLOT_CONTROLLER_H
#define VBDA_UI_LIVE_PLOT_CONTROLLER_H

#include "app_types.h"
#include "ui/plot_export.h"

#include <QElapsedTimer>
#include <QObject>
#include <QPointF>
#include <QTimer>
#include <QVector>

QT_BEGIN_NAMESPACE
class QMouseEvent;
class QVBoxLayout;
class QWidget;
QT_END_NAMESPACE

class QCPGraph;
class QCustomPlot;

/// Points picked on a paused plot, in display units. `points` is 0, 1 or 2; the
/// second point is only meaningful when there are two.
struct PlotMeasurement
{
    int points = 0;
    double x1 = 0.0;
    double y1 = 0.0;
    double x2 = 0.0;
    double y2 = 0.0;
};

/// The realtime chart shown while a test runs, and on the Live Test panel.
///
/// Exactly one signal is plotted at a time, with at most two traces (the measured
/// value and its set-point, where one is formed). Nothing is buffered or drawn for
/// signals that are not selected, so switching away from a signal costs nothing.
///
/// One instance drives one plot; the five test pages and Live Test each own theirs.
class LivePlotController : public QObject
{
    Q_OBJECT

public:
    explicit LivePlotController(QObject *parent = nullptr);

    /// Builds the chart inside the placeholder widget from mainwindow.ui. The
    /// placeholder is a bare native QWidget; the layout is installed on it here, so
    /// the .ui needs no QCustomPlot promotion.
    void setupPlot(QWidget *hostWidget);

    void applySettings(const UiSettings &settings);
    void applyTheme(const QString &theme);
    /// Re-applies axis labels and trace names after a language change; QCustomPlot
    /// elements are not widgets and never receive QEvent::LanguageChange.
    void retranslate();

    PlotSignal currentSignal() const { return m_signal; }
    void setSignal(PlotSignal signal);
    void setAngleUnit(AngleUnit unit);

    /// Pause stops ingesting samples and hands range control back to the user.
    void setLiveMode(bool enabled);
    bool isLiveMode() const { return m_liveMode; }

    /// Lets a click on the paused plot pick a point: the first click marks a point,
    /// the second a pair, the third starts over. Only the Live Test plot measures.
    void setMeasurementEnabled(bool enabled);
    void clearMeasurement();

    void clear();
    /// Clears the plot and starts its time axis again from zero now, so that a test
    /// page shows the time since the test began.
    void restartClock();

    // --- ingest; each is a no-op unless it feeds the selected signal ---
    void appendTelemetry(const TelemetryBatch &samples);
    void appendStatus(const DeviceStatus &status);
    /// DYN-200 readings, which arrive at their own rate rather than at 1 kHz.
    void appendBench(const BenchSample &sample);
    /// `signal` says which quantity this set-point belongs to; it is kept only when
    /// that is the quantity on screen. `value` is in drive-native units, like the
    /// telemetry samples, and `t_us` is its production time on the host clock.
    void appendSetpoint(PlotSignal signal, double value, qint64 t_us);
    /// Forgets the set-point reports once nothing is commanded any more; otherwise
    /// the last one would be held flat under every later sample. Telemetry still
    /// waiting for its set-point is drawn first, against what was reported.
    void clearSetpoints();

    bool saveImage(const QString &filePath, plot_export::ImageFormat format,
                   const QString &exportTheme, int dpi, QString *error);
    /// The selected signal over the visible time window only.
    bool saveCsv(const QString &filePath, QString *error);

signals:
    void measurementChanged(const PlotMeasurement &measurement);

private slots:
    void onDrawTimer();
    void onMousePress(QMouseEvent *event);
    void onMouseRelease(QMouseEvent *event);

private:
    struct SetpointSample
    {
        double key = 0.0;    ///< plot-clock seconds
        double value = 0.0;  ///< drive-native units
    };

    /// A telemetry sample whose set-point has not been reported yet.
    struct Unpaired
    {
        double key = 0.0;    ///< plot-clock seconds
        double value = 0.0;  ///< drive-native units
    };

    struct Pending
    {
        double key = 0.0;
        double primary = 0.0;
        double secondary = 0.0;
        bool hasSecondary = false;
    };

    void configureForSignal();
    /// Seconds on the plot clock, the key for anything sampled right now.
    double nowKey() const;
    /// Maps a sample clock (microseconds) onto the plot clock, keeping `offset` as
    /// the running estimate of that stream's delivery delay. See appendTelemetry().
    double mapToPlotClock(qint64 t_us, double *offset, bool *haveOffset) const;
    /// Set-point at `key`, linearly interpolated between the two reports around it,
    /// held flat outside the reported range. False when nothing has been reported.
    bool setpointAt(double key, double *value) const;
    /// Moves telemetry samples whose set-point is known on to the trace. `flush`
    /// releases the rest too, with a gap where nothing was reported.
    void releaseTelemetry(bool flush);
    void push(double key, double primary, bool hasSecondary, double secondary);
    /// Multiplies every buffered and plotted value, and the value axis, by `factor`.
    void rescaleValues(double factor);
    double displayScale() const;
    QString primaryName() const;
    QString secondaryName() const;
    QString yAxisLabel() const;
    /// Untranslated column name of the selected signal, with its unit, for CSV.
    QString csvColumn() const;
    bool signalUsesSetpoint() const;
    void applyPens(const QString &theme);
    /// Plot coordinates of a widget pixel, in display units.
    QPointF pixelToPlot(const QPointF &pixel) const;
    void redrawMarkers();
    /// Seconds of history kept, from "maximum time in live plot" in Preferences.
    double bufferDepthS() const;

    QCustomPlot *m_plot = nullptr;
    QVBoxLayout *m_layout = nullptr;
    QCPGraph *m_primary = nullptr;
    QCPGraph *m_secondary = nullptr;
    QCPGraph *m_markers = nullptr;

    UiSettings m_settings;
    QString m_theme = QStringLiteral("dark");
    PlotSignal m_signal = PlotSignal::Position;
    AngleUnit m_angleUnit = AngleUnit::Radians;

    bool m_liveMode = true;
    bool m_initialized = false;
    bool m_measurementEnabled = false;
    PlotMeasurement m_measurement;
    /// Where the left button went down; a release far from it was a drag, not a click.
    QPointF m_pressPos;
    bool m_pressed = false;
    bool m_dirty = false;

    QVector<Pending> m_pending;
    QTimer m_drawTimer;
    QElapsedTimer m_clock;
    double m_lastKey = 0.0;
    bool m_haveLastKey = false;
    int m_ticksSinceRescale = 0;
    int m_rescaleIntervalTicks = 15;

    /// Plot-clock seconds minus sample-clock seconds; see appendTelemetry().
    double m_telemetryOffset = 0.0;
    bool m_haveTelemetryOffset = false;

    /// Recent set-point reports, keyed on the plot clock. The set-point trace is
    /// drawn at the telemetry keys, so each measurement is paired with the set-point
    /// interpolated at its own instant rather than with whatever report happened to
    /// arrive last - that alone was a staircase at the telemetry batch rate.
    QVector<SetpointSample> m_setpoints;
    /// Telemetry newer than the newest set-point report. It is held back until the
    /// report for its instant arrives: pairing it at once would hold the last report
    /// flat over the tail of every telemetry batch, and the reference would come out
    /// as a staircase with its peaks cut off.
    QVector<Unpaired> m_unpaired;
    double m_setpointOffset = 0.0;
    bool m_haveSetpointOffset = false;
};

#endif // VBDA_UI_LIVE_PLOT_CONTROLLER_H
