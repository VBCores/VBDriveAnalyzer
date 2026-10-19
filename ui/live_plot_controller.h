#ifndef VBDA_UI_LIVE_PLOT_CONTROLLER_H
#define VBDA_UI_LIVE_PLOT_CONTROLLER_H

#include "app_types.h"
#include "ui/plot_export.h"
#include "ui/plot_measurement.h"

#include <QObject>
#include <QTimer>
#include <QVector>

#include <optional>

QT_BEGIN_NAMESPACE
class QVBoxLayout;
class QWidget;
QT_END_NAMESPACE

class PlotCrosshairTool;
class QCPGraph;
class QCustomPlot;

/// The realtime chart shown while a test runs, and on the Live Test panel.
///
/// Exactly one signal is plotted at a time, with at most two traces (the measured
/// value and its set-point, where one is formed), plus the DYN-200 reading of the same
/// quantity where the bench overlay is on. Nothing is buffered or drawn for signals
/// that are not selected, so switching away from a signal costs nothing.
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
    /// Draws the DYN-200 velocity or torque over the drive's own as a third trace.
    /// Only the Live Test plot does, while the torque sensor answers; its signal list
    /// has no DYN-200 entries of its own.
    void setBenchOverlay(bool enabled);

    /// Pause stops ingesting samples and hands range control back to the user.
    void setLiveMode(bool enabled);
    bool isLiveMode() const { return m_liveMode; }

    /// Lets a click on the paused plot pick a point: the first click marks a point,
    /// the second a pair, the third starts over. Only the Live Test plot measures.
    void setMeasurementEnabled(bool enabled);
    void clearMeasurement();

    /// A cursor line that reads the traces out, live or paused; see PlotCrosshairTool.
    /// Off by default.
    void setCrosshairEnabled(bool enabled);
    /// Fits the axes to everything in the buffer. Only a paused plot: a live one has
    /// its axes driven by the time window.
    void fitToData();

    void clear();
    /// Clears the plot and starts its time axis again from zero now, so that a test
    /// page shows the time since the test began.
    void restartClock();

    // --- ingest; each is a no-op unless it feeds the selected signal ---
    void appendTelemetry(const TelemetryBatch &samples);
    void appendStatus(const DeviceStatus &status);
    /// DYN-200 readings, which arrive at their own rate rather than at 1 kHz.
    void appendBench(const BenchSample &sample);
    void appendBench(const BenchBatch &samples);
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

    /// A DYN-200 reading of the overlay trace, waiting for the next frame.
    struct BenchPoint
    {
        double key = 0.0;    ///< plot-clock seconds
        double value = 0.0;  ///< display units
    };

    void configureForSignal();
    /// Seconds on the plot clock, the key for anything sampled right now.
    double nowKey() const;
    /// Plot-clock seconds of an instant on the host's steady clock (microseconds).
    /// The plot clock is that same clock started at m_clockStartUs, so this is exact.
    double hostKey(double steadyUs) const;
    /// Maps a drive timestamp onto the host's steady clock (microseconds), updating
    /// the drive-to-host offset with the sample. See appendTelemetry().
    double driveToHost(const TelemetrySample &sample, qint64 arrivalUs);
    /// Set-point at `key`, linearly interpolated between the two reports around it,
    /// held flat outside the reported range. False when nothing has been reported.
    bool setpointAt(double key, double *value) const;
    /// Moves telemetry samples whose set-point is known on to the trace. `flush`
    /// releases the rest too, with a gap where nothing was reported.
    void releaseTelemetry(bool flush);
    void push(double key, double primary, bool hasSecondary, double secondary);
    /// Autoscales the value axis to the traces on show between `left` and `right`.
    void rescaleValueAxis(double left, double right);
    void pushBench(double key, double value);
    /// Multiplies every buffered and plotted value, and the value axis, by `factor`.
    void rescaleValues(double factor);
    double displayScale() const;
    QString traceName(PlotSignal signal) const;
    QString secondaryName() const;
    /// The signal has a companion trace: a set-point or a second measurement.
    bool hasSecondary() const { return !secondaryName().isEmpty(); }
    /// The DYN-200 quantity drawn over the selected signal: ExtVelocity over Velocity,
    /// ExtTorque over Torque. Nothing without the bench overlay or for other signals.
    std::optional<PlotSignal> benchSignal() const;
    QString yAxisLabel() const;
    /// Untranslated column name of `signal`, with its unit, for CSV.
    QString csvColumn(PlotSignal signal) const;
    bool signalUsesSetpoint() const;
    void applyPens(const QString &theme);
    /// Seconds of history kept, from "maximum time in live plot" in Preferences.
    double bufferDepthS() const;

    QCustomPlot *m_plot = nullptr;
    QVBoxLayout *m_layout = nullptr;
    QCPGraph *m_primary = nullptr;
    QCPGraph *m_secondary = nullptr;
    QCPGraph *m_bench = nullptr;
    PlotMeasurementTool *m_measure = nullptr;
    PlotCrosshairTool *m_crosshair = nullptr;

    UiSettings m_settings;
    QString m_theme = QStringLiteral("dark");
    PlotSignal m_signal = PlotSignal::Position;
    AngleUnit m_angleUnit = AngleUnit::Radians;

    bool m_liveMode = true;
    bool m_initialized = false;
    bool m_measurementEnabled = false;
    bool m_benchOverlay = false;
    bool m_dirty = false;
    /// Traces the user hid by clicking their name in the legend.
    bool m_primaryHidden = false;
    bool m_secondaryHidden = false;
    bool m_benchHidden = false;

    QVector<Pending> m_pending;
    QVector<BenchPoint> m_pendingBench;
    QTimer m_drawTimer;
    /// Host steady clock (microseconds) at which the plot's time axis starts. Set-points
    /// and DYN-200 readings are stamped on that clock, so they need no estimate at all.
    qint64 m_clockStartUs = 0;
    double m_lastKey = 0.0;
    bool m_haveLastKey = false;
    /// The overlay trace has keys of its own: the DYN-200 reads at its own instants.
    double m_lastBenchKey = 0.0;
    bool m_haveLastBenchKey = false;
    int m_ticksSinceRescale = 0;
    int m_rescaleIntervalTicks = 15;

    /// Host steady clock minus drive clock, in microseconds: the lower envelope of the
    /// delivery delay, allowed to rise slowly; see appendTelemetry().
    double m_driveToHostUs = 0.0;
    /// Host instant of the last sample that updated m_driveToHostUs.
    qint64 m_driveToHostAtUs = 0;
    bool m_haveDriveToHost = false;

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
};

#endif // VBDA_UI_LIVE_PLOT_CONTROLLER_H
