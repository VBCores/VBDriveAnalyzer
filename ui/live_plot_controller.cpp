#include "ui/live_plot_controller.h"

#include "core/units.h"
#include "third_party/qcustomplot/qcustomplot.h"
#include "ui/theme_manager.h"

#include <QMouseEvent>
#include <QSaveFile>
#include <QTextStream>
#include <QVBoxLayout>

#include <algorithm>
#include <cmath>

namespace {
constexpr double kYAxisMargin = 1.2;
/// A press and release further apart than this are a drag (pan or zoom rectangle),
/// not a measuring click.
constexpr double kClickSlopPx = 4.0;
constexpr double kMarkerSize = 9.0;
/// A telemetry sample delivered this much later than the offset predicts is not late:
/// its clock has restarted, and the offset is re-estimated.
constexpr double kTelemetryResyncS = 1.0;
/// How much set-point history is kept for interpolation. Only the span between the
/// oldest unresolved telemetry sample and now is really needed - one batch interval -
/// so a second is generous and keeps the buffer small.
constexpr double kSetpointHistoryS = 1.0;
/// How long a telemetry sample waits for the set-point report of its instant. Reports
/// come every 10 ms, so only a set-point stream that has stopped runs into this; the
/// sample is then drawn with a gap in the reference instead of being held back.
constexpr double kSetpointWaitS = 0.2;
} // namespace

LivePlotController::LivePlotController(QObject *parent)
    : QObject(parent)
{
    connect(&m_drawTimer, &QTimer::timeout, this, &LivePlotController::onDrawTimer);
}

void LivePlotController::setupPlot(QWidget *hostWidget)
{
    if (!hostWidget || m_initialized)
        return;

    // Constructor-parented, so the host adopts it without a setLayout() call.
    m_layout = new QVBoxLayout(hostWidget);
    m_layout->setContentsMargins(0, 0, 0, 0);

    m_plot = new QCustomPlot(hostWidget);
    // Standard QCustomPlot recipe for dense live data.
    m_plot->setNoAntialiasingOnDrag(true);
    m_plot->setNotAntialiasedElements(QCP::aeAll);
    m_plot->setAntialiasedElements(QCP::aeNone);
    m_plot->setPlottingHints(QCP::phFastPolylines | QCP::phCacheLabels);
    m_plot->setSelectionRectMode(QCP::srmNone);
    m_plot->legend->setVisible(true);

    m_primary = m_plot->addGraph();
    m_primary->setAdaptiveSampling(true);
    m_secondary = m_plot->addGraph();
    m_secondary->setAdaptiveSampling(true);
    // The measuring points are markers only: no line joins them.
    m_markers = m_plot->addGraph();
    m_markers->setLineStyle(QCPGraph::lsNone);
    m_markers->removeFromLegend();

    connect(m_plot, &QCustomPlot::mousePress, this, &LivePlotController::onMousePress);
    connect(m_plot, &QCustomPlot::mouseRelease, this, &LivePlotController::onMouseRelease);

    m_layout->addWidget(m_plot);

    m_clock.start();
    m_initialized = true;

    configureForSignal();
    applySettings(m_settings);
    applyTheme(m_theme);
    retranslate();
}

void LivePlotController::applySettings(const UiSettings &settings)
{
    m_settings = settings;
    // Autoscale the value axis about twice a second rather than every frame.
    m_rescaleIntervalTicks = qMax(1, m_settings.plot_draw_rate_hz / 2);

    const int intervalMs =
            qMax(1, static_cast<int>(1000.0 / qMax(1, m_settings.plot_draw_rate_hz)));
    m_drawTimer.setInterval(intervalMs);
    if (!m_drawTimer.isActive())
        m_drawTimer.start();

    if (!m_initialized)
        return;

    if (m_haveLastKey) {
        const double oldest = qMax(0.0, m_lastKey - bufferDepthS());
        m_primary->data()->removeBefore(oldest);
        m_secondary->data()->removeBefore(oldest);
    }

    applyTheme(m_theme);
}

double LivePlotController::bufferDepthS() const
{
    // Never shorter than the visible window, or the window would show a gap.
    return qMax(m_settings.plot_buffer_s, m_settings.plot_time_window_s);
}

void LivePlotController::applyTheme(const QString &theme)
{
    m_theme = theme;
    if (!m_initialized)
        return;
    ThemeManager::applyPlotTheme(m_plot, theme, m_settings.plot_font_size);
    applyPens(theme);
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void LivePlotController::applyPens(const QString &theme)
{
    m_primary->setPen(QPen(ThemeManager::measuredColor(theme), m_settings.plot_line_width));
    QPen companion(signalUsesSetpoint() ? ThemeManager::setpointColor(theme)
                                        : ThemeManager::secondaryColor(theme),
                   m_settings.plot_line_width);
    if (signalUsesSetpoint())
        companion.setStyle(Qt::DashLine);
    m_secondary->setPen(companion);

    const QColor marker = ThemeManager::foregroundColor(theme);
    m_markers->setPen(QPen(marker, 2));
    m_markers->setScatterStyle(
            QCPScatterStyle(QCPScatterStyle::ssCircle, marker, Qt::darkGreen, kMarkerSize));
}

void LivePlotController::retranslate()
{
    if (!m_initialized)
        return;
    m_plot->xAxis->setLabel(tr("t, s"));
    m_plot->yAxis->setLabel(yAxisLabel());
    m_primary->setName(primaryName());
    m_secondary->setName(secondaryName());
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

// --- signal selection -------------------------------------------------------------

bool LivePlotController::signalUsesSetpoint() const
{
    // Only the three controlled quantities have a reference trajectory to draw
    // against; the bench, thermal and electrical channels are measurements only.
    switch (m_signal) {
    case PlotSignal::Position:
    case PlotSignal::Velocity:
    case PlotSignal::Torque:
        return true;
    default:
        return false;
    }
}

QString LivePlotController::primaryName() const
{
    switch (m_signal) {
    case PlotSignal::Position:
        return tr("Position");
    case PlotSignal::Velocity:
        return tr("Velocity");
    case PlotSignal::Torque:
        return tr("Torque");
    case PlotSignal::ExtTorque:
        return tr("Torque (DYN-200)");
    case PlotSignal::ExtVelocity:
        return tr("Velocity (DYN-200)");
    case PlotSignal::Current:
        return tr("Bus current");
    case PlotSignal::Temperature:
        return tr("Motor temperature");
    case PlotSignal::BusVoltage:
        return tr("Bus voltage");
    }
    return QString();
}

QString LivePlotController::secondaryName() const
{
    switch (m_signal) {
    case PlotSignal::Position:
    case PlotSignal::Velocity:
    case PlotSignal::Torque:
        return tr("Reference");
    default:
        break;
    }
    return QString();
}

QString LivePlotController::yAxisLabel() const
{
    switch (m_signal) {
    case PlotSignal::Position:
        return tr("Position, %1").arg(QString::fromLatin1(units::angleSuffix(m_angleUnit)));
    case PlotSignal::Velocity:
        return tr("Velocity, %1")
                .arg(QString::fromLatin1(units::angularVelocitySuffix(m_angleUnit)));
    case PlotSignal::Torque:
    case PlotSignal::ExtTorque:
        return tr("Torque, N%1m").arg(QChar(0x00B7));
    case PlotSignal::ExtVelocity:
        return tr("Velocity, %1")
                .arg(QString::fromLatin1(units::angularVelocitySuffix(m_angleUnit)));
    case PlotSignal::Current:
        return tr("Current, A");
    case PlotSignal::Temperature:
        return tr("Temperature, %1C").arg(QChar(0x00B0));
    case PlotSignal::BusVoltage:
        return tr("Bus voltage, V");
    }
    return QString();
}

QString LivePlotController::csvColumn() const
{
    const bool degrees = m_angleUnit == AngleUnit::Degrees;
    switch (m_signal) {
    case PlotSignal::Position:
        return degrees ? QStringLiteral("position_deg") : QStringLiteral("position_rad");
    case PlotSignal::Velocity:
        return degrees ? QStringLiteral("velocity_deg_s") : QStringLiteral("velocity_rad_s");
    case PlotSignal::Torque:
        return QStringLiteral("torque_nm");
    case PlotSignal::ExtTorque:
        return QStringLiteral("torque_dyno_nm");
    case PlotSignal::ExtVelocity:
        return degrees ? QStringLiteral("velocity_dyno_deg_s")
                       : QStringLiteral("velocity_dyno_rad_s");
    case PlotSignal::Current:
        return QStringLiteral("bus_current_a");
    case PlotSignal::Temperature:
        return QStringLiteral("temperature_c");
    case PlotSignal::BusVoltage:
        return QStringLiteral("bus_voltage_v");
    }
    return QStringLiteral("value");
}

/// Radian-valued signals arrive in radians; the traces hold them in the display unit.
double LivePlotController::displayScale() const
{
    if (m_angleUnit != AngleUnit::Degrees)
        return 1.0;
    switch (m_signal) {
    case PlotSignal::Position:
    case PlotSignal::Velocity:
    case PlotSignal::ExtVelocity:
        return units::kRadToDeg;
    default:
        return 1.0;
    }
}

void LivePlotController::configureForSignal()
{
    if (!m_initialized)
        return;
    // With nothing to tell apart, the legend is only clutter over the trace.
    m_secondary->setVisible(!secondaryName().isEmpty());
    m_plot->legend->setVisible(!secondaryName().isEmpty());
    // The companion trace is a dashed set-point for some signals only.
    applyPens(m_theme);
}

void LivePlotController::setSignal(PlotSignal signal)
{
    if (m_signal == signal)
        return;
    m_signal = signal;
    clear();
    configureForSignal();
    retranslate();
}

void LivePlotController::setAngleUnit(AngleUnit unit)
{
    if (m_angleUnit == unit)
        return;
    const double before = displayScale();
    m_angleUnit = unit;
    // The traces hold display units, so what is already on screen is converted in
    // place: a paused plot keeps its picture, a live one keeps its history.
    rescaleValues(displayScale() / before);
    retranslate();
}

void LivePlotController::rescaleValues(double factor)
{
    if (qFuzzyCompare(factor, 1.0))
        return;
    for (Pending &pending : m_pending) {
        pending.primary *= factor;
        pending.secondary *= factor;
    }
    if (!m_initialized)
        return;
    // Values only; the containers stay sorted by key.
    for (QCPGraph *graph : {m_primary, m_secondary}) {
        auto data = graph->data();
        for (auto it = data->begin(); it != data->end(); ++it)
            it->value *= factor;
    }
    const QCPRange range = m_plot->yAxis->range();
    m_plot->yAxis->setRange(range.lower * factor, range.upper * factor);
    if (m_measurement.points > 0) {
        m_measurement.y1 *= factor;
        m_measurement.y2 *= factor;
        redrawMarkers();
        emit measurementChanged(m_measurement);
    }
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void LivePlotController::setLiveMode(bool enabled)
{
    m_liveMode = enabled;
    if (!m_initialized)
        return;
    // Live: the window drives the axes. Paused: hand panning and zooming to the user.
    m_plot->setInteractions(enabled ? QCP::Interactions(QCP::iSelectPlottables)
                                    : QCP::Interactions(QCP::iRangeDrag | QCP::iRangeZoom));
    m_plot->setSelectionRectMode(enabled ? QCP::srmNone : QCP::srmZoom);
    if (enabled) {
        m_ticksSinceRescale = m_rescaleIntervalTicks;
        // Points picked on a frozen picture mean nothing once it scrolls again.
        clearMeasurement();
    }
}

void LivePlotController::setMeasurementEnabled(bool enabled)
{
    m_measurementEnabled = enabled;
    if (!enabled)
        clearMeasurement();
}

void LivePlotController::clearMeasurement()
{
    m_pressed = false;
    if (m_measurement.points == 0)
        return;
    m_measurement = PlotMeasurement{};
    if (m_initialized) {
        redrawMarkers();
        m_plot->replot(QCustomPlot::rpQueuedReplot);
    }
    emit measurementChanged(m_measurement);
}

void LivePlotController::redrawMarkers()
{
    if (!m_initialized)
        return;
    QVector<double> keys;
    QVector<double> values;
    if (m_measurement.points >= 1) {
        keys << m_measurement.x1;
        values << m_measurement.y1;
    }
    if (m_measurement.points >= 2) {
        keys << m_measurement.x2;
        values << m_measurement.y2;
    }
    // Not sorted: the second point may lie left of the first.
    m_markers->setData(keys, values, false);
}

QPointF LivePlotController::pixelToPlot(const QPointF &pixel) const
{
    return QPointF(m_plot->xAxis->pixelToCoord(pixel.x()),
                   m_plot->yAxis->pixelToCoord(pixel.y()));
}

void LivePlotController::onMousePress(QMouseEvent *event)
{
    m_pressed = event->button() == Qt::LeftButton;
    m_pressPos = event->position();
}

void LivePlotController::onMouseRelease(QMouseEvent *event)
{
    const bool wasPressed = m_pressed;
    m_pressed = false;
    if (!wasPressed || event->button() != Qt::LeftButton || !m_measurementEnabled || m_liveMode)
        return;
    if (QLineF(m_pressPos, event->position()).length() > kClickSlopPx)
        return;  // a pan or a zoom rectangle
    if (!m_plot->axisRect()->rect().contains(event->position().toPoint()))
        return;

    // The point is taken where the user clicked, not snapped to a trace: it can
    // mark a level or an instant between the samples as well as a sample itself.
    const QPointF point = pixelToPlot(event->position());
    if (m_measurement.points == 1) {
        m_measurement.x2 = point.x();
        m_measurement.y2 = point.y();
        m_measurement.points = 2;
    } else {
        // The first click, or the third one, which starts a new pair.
        m_measurement = PlotMeasurement{};
        m_measurement.x1 = point.x();
        m_measurement.y1 = point.y();
        m_measurement.points = 1;
    }
    redrawMarkers();
    m_plot->replot(QCustomPlot::rpQueuedReplot);
    emit measurementChanged(m_measurement);
}

void LivePlotController::clear()
{
    m_pending.clear();
    m_unpaired.clear();
    m_haveLastKey = false;
    m_haveTelemetryOffset = false;
    m_lastKey = 0.0;
    m_setpoints.clear();
    m_haveSetpointOffset = false;
    m_setpointOffset = 0.0;
    if (!m_initialized)
        return;
    m_primary->data()->clear();
    m_secondary->data()->clear();
    clearMeasurement();
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void LivePlotController::restartClock()
{
    // The offsets and the last key belong to the old time base; clear() drops them.
    clear();
    m_clock.restart();
}

void LivePlotController::clearSetpoints()
{
    releaseTelemetry(true);
    m_setpoints.clear();
    m_haveSetpointOffset = false;
    m_setpointOffset = 0.0;
}

// --- ingest -------------------------------------------------------------------------

double LivePlotController::nowKey() const
{
    return static_cast<double>(m_clock.nsecsElapsed()) * 1e-9;
}

double LivePlotController::mapToPlotClock(qint64 t_us, double *offset, bool *haveOffset) const
{
    // The sample clock (the drive's on CAN, the host's on Serial and for set-points)
    // is mapped onto the plot clock by the smallest delivery delay seen: delivery
    // never runs ahead of sampling, so the minimum is the best estimate of the offset
    // between the two, and with it a steady sample rate comes out as evenly spaced
    // points. A delay that jumps far beyond that estimate means the sample clock
    // restarted, and the offset is taken afresh so the trace continues from "now".
    const double seconds = static_cast<double>(t_us) * 1e-6;
    const double delay = nowKey() - seconds;
    if (!*haveOffset || delay < *offset || delay - *offset > kTelemetryResyncS) {
        *offset = delay;
        *haveOffset = true;
    }
    return seconds + *offset;
}

bool LivePlotController::setpointAt(double key, double *value) const
{
    if (m_setpoints.isEmpty())
        return false;
    if (key <= m_setpoints.first().key) {
        *value = m_setpoints.first().value;
        return true;
    }
    if (key >= m_setpoints.last().key) {
        *value = m_setpoints.last().value;
        return true;
    }
    const auto after = std::lower_bound(m_setpoints.cbegin(), m_setpoints.cend(), key,
                                        [](const SetpointSample &sample, double k) {
                                            return sample.key < k;
                                        });
    const SetpointSample &hi = *after;
    const SetpointSample &lo = *(after - 1);
    const double span = hi.key - lo.key;
    const double alpha = span > 0.0 ? (key - lo.key) / span : 0.0;
    *value = lo.value + (hi.value - lo.value) * alpha;
    return true;
}

void LivePlotController::push(double key, double primary, bool hasSecondary, double secondary)
{
    if (!m_liveMode || !m_initialized)
        return;

    Pending pending;
    pending.key = key;
    pending.primary = primary;
    pending.hasSecondary = hasSecondary;
    pending.secondary = secondary;
    m_pending.push_back(pending);
    m_dirty = true;
}

void LivePlotController::appendTelemetry(const TelemetryBatch &samples)
{
    if (samples.isEmpty())
        return;
    if (m_signal != PlotSignal::Position && m_signal != PlotSignal::Velocity
        && m_signal != PlotSignal::Torque) {
        return;  // this signal is not fed by telemetry
    }

    // A batch carries several samples produced over the whole batch interval, so each
    // is keyed by its own timestamp rather than by the moment the batch landed. The
    // offset is estimated from the newest sample, which has the smallest delay.
    mapToPlotClock(samples.last().t_us, &m_telemetryOffset, &m_haveTelemetryOffset);

    for (const TelemetrySample &sample : samples) {
        double value = 0.0;
        switch (m_signal) {
        case PlotSignal::Position:
            value = sample.position;
            break;
        case PlotSignal::Velocity:
            value = sample.velocity;
            break;
        case PlotSignal::Torque:
            value = sample.torque;
            break;
        default:
            break;
        }
        Unpaired unpaired;
        unpaired.key = static_cast<double>(sample.t_us) * 1e-6 + m_telemetryOffset;
        unpaired.value = value;
        m_unpaired.push_back(unpaired);
    }
    releaseTelemetry(false);
}

void LivePlotController::releaseTelemetry(bool flush)
{
    if (m_unpaired.isEmpty())
        return;
    const double scale = displayScale();
    const double now = nowKey();
    int released = 0;
    for (; released < m_unpaired.size(); ++released) {
        const Unpaired &sample = m_unpaired.at(released);
        double setpoint = 0.0;
        bool haveSetpoint = false;
        // With no reports at all nothing is commanded for this signal, and the sample
        // goes straight through with a gap in the reference.
        if (!m_setpoints.isEmpty()) {
            if (sample.key <= m_setpoints.last().key)
                haveSetpoint = setpointAt(sample.key, &setpoint);
            else if (!flush && now - sample.key < kSetpointWaitS)
                break;  // its report is still on the way; everything after it is newer
        }
        push(sample.key, sample.value * scale, haveSetpoint, setpoint * scale);
    }
    m_unpaired.remove(0, released);
}

void LivePlotController::appendStatus(const DeviceStatus &status)
{
    // These three come from the 50 Hz register poll, not from telemetry, so they are
    // keyed at arrival: the poll carries no timestamp of its own.
    double value = 0.0;
    switch (m_signal) {
    case PlotSignal::Temperature:
        value = status.tempStator;
        break;
    case PlotSignal::Current:
        value = status.busCurrent;
        break;
    case PlotSignal::BusVoltage:
        value = status.busVoltage;
        break;
    default:
        return;
    }
    if (std::isnan(value))
        return;
    push(nowKey(), value, false, 0.0);
}

void LivePlotController::appendBench(const BenchSample &sample)
{
    double value = 0.0;
    switch (m_signal) {
    case PlotSignal::ExtTorque:
        value = sample.torque;
        break;
    case PlotSignal::ExtVelocity:
        value = sample.velocity;
        break;
    default:
        return;
    }
    const double key = mapToPlotClock(sample.t_us, &m_telemetryOffset, &m_haveTelemetryOffset);
    push(key, value * displayScale(), false, 0.0);
}

void LivePlotController::appendSetpoint(PlotSignal signal, double value, qint64 t_us)
{
    // Only kept when it belongs to the signal on screen; the trace itself is emitted
    // alongside the telemetry samples so both share keys. Kept in native units and
    // scaled together with the sample it is drawn against.
    if (signal != m_signal)
        return;

    SetpointSample sample;
    sample.key = mapToPlotClock(t_us, &m_setpointOffset, &m_haveSetpointOffset);
    sample.value = value;

    // Shrinking the offset estimate can pull a key back behind the previous one; the
    // history has to stay sorted for setpointAt(), so such a report replaces the last
    // one instead of being appended out of order.
    if (!m_setpoints.isEmpty() && sample.key <= m_setpoints.last().key)
        m_setpoints.last().value = sample.value;
    else
        m_setpoints.push_back(sample);

    const double oldest = m_setpoints.last().key - kSetpointHistoryS;
    int drop = 0;
    // One report before `oldest` is kept, so a key inside the window still has a
    // sample on each side to interpolate between.
    while (drop + 1 < m_setpoints.size() && m_setpoints.at(drop + 1).key < oldest)
        ++drop;
    if (drop > 0)
        m_setpoints.remove(0, drop);

    releaseTelemetry(false);
}

// --- drawing -------------------------------------------------------------------------

void LivePlotController::onDrawTimer()
{
    // Samples whose set-point stopped coming are let through here, since no new
    // report will ever release them.
    releaseTelemetry(false);
    if (!m_dirty || !m_initialized || m_pending.isEmpty())
        return;

    QVector<double> keys;
    QVector<double> primaries;
    QVector<double> secondaries;
    keys.reserve(m_pending.size());
    primaries.reserve(m_pending.size());
    secondaries.reserve(m_pending.size());

    const bool withSecondary = m_secondary->visible();
    for (const Pending &pending : m_pending) {
        double key = pending.key;
        // QCustomPlot's sorted fast path needs strictly increasing keys.
        if (m_haveLastKey && key <= m_lastKey)
            key = m_lastKey + 1e-6;
        m_lastKey = key;
        m_haveLastKey = true;

        keys.push_back(key);
        primaries.push_back(pending.primary);
        if (withSecondary)
            // Outside a run nothing is commanded, so the reference is a gap, not zero.
            secondaries.push_back(pending.hasSecondary ? pending.secondary : qQNaN());
    }
    m_pending.clear();

    m_primary->addData(keys, primaries, true);
    if (withSecondary)
        m_secondary->addData(keys, secondaries, true);

    const double right = keys.last();
    const double left = qMax(0.0, right - m_settings.plot_time_window_s);
    m_plot->xAxis->setRange(left, right);
    // The buffer keeps more than the visible window, so a paused plot can be
    // scrolled back over the last plot_buffer_s seconds.
    const double oldest = qMax(0.0, right - bufferDepthS());
    m_primary->data()->removeBefore(oldest);
    m_secondary->data()->removeBefore(oldest);

    if (++m_ticksSinceRescale >= m_rescaleIntervalTicks) {
        m_ticksSinceRescale = 0;
        bool found = false;
        QCPRange range = m_primary->getValueRange(found, QCP::sdBoth, QCPRange(left, right));
        if (found && withSecondary) {
            bool foundSecondary = false;
            const QCPRange other =
                    m_secondary->getValueRange(foundSecondary, QCP::sdBoth, QCPRange(left, right));
            if (foundSecondary)
                range.expand(other);
        }
        if (found && std::isfinite(range.lower) && std::isfinite(range.upper)) {
            double lower = range.lower;
            double upper = range.upper;
            if (lower <= 0.0 && upper >= 0.0) {
                const double limit = qMax(std::abs(lower), std::abs(upper)) * kYAxisMargin;
                lower = -limit;
                upper = limit;
            } else {
                lower = lower < 0.0 ? lower * kYAxisMargin : lower / kYAxisMargin;
                upper = upper < 0.0 ? upper / kYAxisMargin : upper * kYAxisMargin;
            }
            if (qFuzzyCompare(lower, upper)) {
                const double pad = qMax(1.0, std::abs(lower) * 0.2);
                lower -= pad;
                upper += pad;
            }
            m_plot->yAxis->setRange(lower, upper);
        }
    }

    m_plot->replot(QCustomPlot::rpQueuedReplot);
    m_dirty = false;
}

// --- export ---------------------------------------------------------------------------

bool LivePlotController::saveImage(const QString &filePath, plot_export::ImageFormat format,
                                   const QString &exportTheme, int dpi, QString *error)
{
    if (!m_initialized) {
        if (error)
            *error = tr("The plot is not initialised.");
        return false;
    }
    // The series pens follow the theme too, and plot_export only restyles the chrome.
    applyPens(exportTheme);
    const bool ok = plot_export::saveImage(m_plot, filePath, format, exportTheme, m_theme,
                                           m_settings.plot_font_size, dpi, error);
    applyPens(m_theme);
    m_plot->replot(QCustomPlot::rpQueuedReplot);
    return ok;
}

bool LivePlotController::saveCsv(const QString &filePath, QString *error)
{
    if (!m_initialized) {
        if (error)
            *error = tr("The plot is not initialised.");
        return false;
    }

    QSaveFile file(filePath);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Text)) {
        if (error)
            *error = tr("Could not write %1: %2").arg(filePath, file.errorString());
        return false;
    }

    QTextStream out(&file);
    out.setEncoding(QStringConverter::Utf8);
    out.setLocale(QLocale::c());
    out.setRealNumberNotation(QTextStream::SmartNotation);
    out.setRealNumberPrecision(12);

    // Column names are data, not interface text, so they are never translated.
    const bool withSecondary = m_secondary->visible();
    const QString column = csvColumn();
    out << "time_s," << column;
    if (withSecondary)
        out << ',' << column << "_ref";
    out << '\n';

    // Exports what is currently in the window, which is what the user is looking at;
    // the buffer behind it may hold more.
    const QCPRange visible = m_plot->xAxis->range();
    const auto *primaryData = m_primary->data().data();
    const auto *secondaryData = m_secondary->data().data();
    auto secondaryIt = secondaryData->findBegin(visible.lower, false);

    for (auto it = primaryData->findBegin(visible.lower, false);
         it != primaryData->constEnd() && it->key <= visible.upper; ++it) {
        out << it->key << ',' << it->value;
        if (withSecondary) {
            if (secondaryIt != secondaryData->constEnd()) {
                out << ',';
                if (!qIsNaN(secondaryIt->value))
                    out << secondaryIt->value;
                ++secondaryIt;
            } else {
                out << ',';
            }
        }
        out << '\n';
    }

    if (!file.commit()) {
        if (error)
            *error = tr("Could not write %1: %2").arg(filePath, file.errorString());
        return false;
    }
    return true;
}
