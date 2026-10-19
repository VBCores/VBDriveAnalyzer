#include "ui/live_plot_controller.h"

#include "core/units.h"
#include "third_party/qcustomplot/qcustomplot.h"
#include "ui/plot_crosshair.h"
#include "ui/plot_legend_toggle.h"
#include "ui/plot_pan.h"
#include "ui/theme_manager.h"

#include <QSaveFile>
#include <QTextStream>
#include <QVBoxLayout>

#include <algorithm>
#include <chrono>
#include <cmath>
#include <limits>

namespace {
constexpr double kYAxisMargin = 1.2;
/// A telemetry sample delivered this much later than the offset predicts is not late:
/// the drive's clock has restarted or wrapped, and the offset is taken afresh.
constexpr double kTelemetryResyncUs = 1e6;
/// How fast the drive-to-host offset may rise, in host microseconds per microsecond.
/// The drive's clock runs unevenly while it follows MIT commands, and an offset that
/// could only fall would keep its lowest value for good: every later sample would be
/// drawn ahead of its time. Rising at 5 % lets it follow a drive clock up to that much
/// slow, and between two least-delayed samples (one per ~10 ms burst at worst) adds
/// no more than half a millisecond.
constexpr double kDriveOffsetRise = 0.05;
/// How much set-point history is kept for interpolation. Only the span between the
/// oldest unresolved telemetry sample and now is really needed - one batch interval -
/// so a second is generous and keeps the buffer small.
constexpr double kSetpointHistoryS = 1.0;
/// How long a telemetry sample waits for the set-point report of its instant. Reports
/// come every 10 ms, so only a set-point stream that has stopped runs into this; the
/// sample is then drawn with a gap in the reference instead of being held back.
constexpr double kSetpointWaitS = 0.2;

qint64 steadyNowUs()
{
    return std::chrono::duration_cast<std::chrono::microseconds>(
                   std::chrono::steady_clock::now().time_since_epoch())
            .count();
}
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
    m_bench = m_plot->addGraph();
    m_bench->setAdaptiveSampling(true);
    m_measure = new PlotMeasurementTool(m_plot, this);
    connect(m_measure, &PlotMeasurementTool::measurementChanged, this,
            &LivePlotController::measurementChanged);
    m_measure->setEnabled(m_measurementEnabled && !m_liveMode);
    // The traces are the same three for every signal, so they are registered once.
    m_crosshair = new PlotCrosshairTool(m_plot, this);
    for (QCPGraph *graph : {m_primary, m_secondary, m_bench})
        m_crosshair->addGraph(graph);
    // Right-button panning; idle while live, since range dragging is off then.
    new PlotPanTool(m_plot, m_plot);
    auto *legendToggle = new PlotLegendToggle(m_plot, this);
    connect(legendToggle, &PlotLegendToggle::visibilityToggled, this,
            [this](QCPAbstractPlottable *plottable, bool visible) {
                if (plottable == m_primary)
                    m_primaryHidden = !visible;
                else if (plottable == m_secondary)
                    m_secondaryHidden = !visible;
                else if (plottable == m_bench)
                    m_benchHidden = !visible;
                // The value axis follows what is on show, at the next frame.
                m_ticksSinceRescale = m_rescaleIntervalTicks;
            });

    m_layout->addWidget(m_plot);

    m_clockStartUs = steadyNowUs();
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
        m_bench->data()->removeBefore(oldest);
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
    m_bench->setPen(QPen(ThemeManager::secondaryColor(theme), m_settings.plot_line_width));
    m_measure->applyTheme(theme);
    m_crosshair->applyTheme(theme, m_settings.plot_font_size);
}

void LivePlotController::retranslate()
{
    if (!m_initialized)
        return;
    m_plot->xAxis->setLabel(tr("t, s"));
    m_crosshair->setKeyName(m_plot->xAxis->label());
    m_plot->yAxis->setLabel(yAxisLabel());
    m_primary->setName(traceName(m_signal));
    m_secondary->setName(secondaryName());
    if (const std::optional<PlotSignal> bench = benchSignal())
        m_bench->setName(traceName(*bench));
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

QString LivePlotController::traceName(PlotSignal signal) const
{
    switch (signal) {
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
    case PlotSignal::BusCurrent:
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

std::optional<PlotSignal> LivePlotController::benchSignal() const
{
    if (!m_benchOverlay)
        return std::nullopt;
    switch (m_signal) {
    case PlotSignal::Velocity:
        return PlotSignal::ExtVelocity;
    case PlotSignal::Torque:
        return PlotSignal::ExtTorque;
    default:
        return std::nullopt;
    }
}

QString LivePlotController::yAxisLabel() const
{
    switch (m_signal) {
    case PlotSignal::Position:
        return tr("Position, %1").arg(units::angleUnitText(m_angleUnit));
    case PlotSignal::Velocity:
        return tr("Velocity, %1")
                .arg(units::angularVelocityUnitText(m_angleUnit));
    case PlotSignal::Torque:
    case PlotSignal::ExtTorque:
        return tr("Torque, N%1m").arg(QChar(0x00B7));
    case PlotSignal::ExtVelocity:
        return tr("Velocity, %1")
                .arg(units::angularVelocityUnitText(m_angleUnit));
    case PlotSignal::BusCurrent:
        return tr("Bus current, A");
    case PlotSignal::Temperature:
        return tr("Temperature, %1C").arg(QChar(0x00B0));
    case PlotSignal::BusVoltage:
        return tr("Bus voltage, V");
    }
    return QString();
}

QString LivePlotController::csvColumn(PlotSignal signal) const
{
    const bool degrees = m_angleUnit == AngleUnit::Degrees;
    switch (signal) {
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
    case PlotSignal::BusCurrent:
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
    // With nothing to tell apart, the legend is only clutter over the trace. A trace
    // hidden from the legend stays hidden across signals.
    // Without a legend there is nothing to bring a hidden trace back with.
    const bool bench = benchSignal().has_value();
    const bool legend = hasSecondary() || bench;
    m_primary->setVisible(!m_primaryHidden || !legend);
    m_secondary->setVisible(hasSecondary() && !m_secondaryHidden);
    m_bench->setVisible(bench && !m_benchHidden);
    if (bench)
        m_bench->addToLegend();
    else
        m_bench->removeFromLegend();
    m_plot->legend->setVisible(legend);
    PlotLegendToggle::updateItemColors(m_plot);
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

void LivePlotController::setBenchOverlay(bool enabled)
{
    if (m_benchOverlay == enabled)
        return;
    m_benchOverlay = enabled;
    m_pendingBench.clear();
    m_haveLastBenchKey = false;
    if (m_initialized)
        m_bench->data()->clear();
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
    for (BenchPoint &point : m_pendingBench)
        point.value *= factor;
    if (!m_initialized)
        return;
    // Values only; the containers stay sorted by key.
    for (QCPGraph *graph : {m_primary, m_secondary, m_bench}) {
        auto data = graph->data();
        for (auto it = data->begin(); it != data->end(); ++it)
            it->value *= factor;
    }
    const QCPRange range = m_plot->yAxis->range();
    m_plot->yAxis->setRange(range.lower * factor, range.upper * factor);
    m_measure->scaleY(factor);
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void LivePlotController::setLiveMode(bool enabled)
{
    m_liveMode = enabled;
    if (!m_initialized)
        return;
    // Live: the window drives the axes. Paused: hand panning (right button) and
    // zooming (wheel, rectangle) to the user.
    m_plot->setInteractions(enabled ? QCP::Interactions(QCP::iSelectPlottables)
                                    : QCP::Interactions(QCP::iRangeDrag | QCP::iRangeZoom));
    m_plot->setSelectionRectMode(enabled ? QCP::srmNone : QCP::srmZoom);
    if (enabled)
        m_ticksSinceRescale = m_rescaleIntervalTicks;
    // Points picked on a frozen picture mean nothing once it scrolls again, which
    // disabling the tool takes care of.
    m_measure->setEnabled(m_measurementEnabled && !enabled);
}

void LivePlotController::setMeasurementEnabled(bool enabled)
{
    m_measurementEnabled = enabled;
    if (m_initialized)
        m_measure->setEnabled(enabled && !m_liveMode);
}

void LivePlotController::clearMeasurement()
{
    if (m_initialized)
        m_measure->clear();
}

void LivePlotController::setCrosshairEnabled(bool enabled)
{
    if (m_initialized)
        m_crosshair->setEnabled(enabled);
}

void LivePlotController::fitToData()
{
    if (!m_initialized || m_liveMode)
        return;
    bool found = false;
    QCPRange keys;
    for (QCPGraph *graph : {m_primary, m_secondary, m_bench}) {
        if (!graph->visible())
            continue;
        bool foundHere = false;
        const QCPRange here = graph->getKeyRange(foundHere);
        if (!foundHere)
            continue;
        if (found)
            keys.expand(here);
        else
            keys = here;
        found = true;
    }
    if (!found)
        return;
    m_plot->xAxis->setRange(keys);
    rescaleValueAxis(keys.lower, keys.upper);
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void LivePlotController::clear()
{
    m_pending.clear();
    m_pendingBench.clear();
    m_unpaired.clear();
    m_haveLastKey = false;
    m_haveLastBenchKey = false;
    m_haveDriveToHost = false;
    m_lastKey = 0.0;
    m_lastBenchKey = 0.0;
    m_setpoints.clear();
    if (!m_initialized)
        return;
    m_primary->data()->clear();
    m_secondary->data()->clear();
    m_bench->data()->clear();
    clearMeasurement();
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void LivePlotController::restartClock()
{
    // The last key belongs to the old time base; clear() drops it.
    clear();
    m_clockStartUs = steadyNowUs();
}

void LivePlotController::clearSetpoints()
{
    releaseTelemetry(true);
    m_setpoints.clear();
}

// --- ingest -------------------------------------------------------------------------

double LivePlotController::nowKey() const
{
    return hostKey(static_cast<double>(steadyNowUs()));
}

double LivePlotController::hostKey(double steadyUs) const
{
    return (steadyUs - static_cast<double>(m_clockStartUs)) * 1e-6;
}

double LivePlotController::driveToHost(const TelemetrySample &sample, qint64 arrivalUs)
{
    // The drive's clock spaces the samples truly, but behind the CAN gateway they reach
    // the host in bursts, so it is mapped onto the host's by the smallest delivery
    // delay: delivery never comes before sampling, and the least delayed sample is the
    // one received closest to its instant. That clock drifts both ways while the drive
    // follows MIT commands, so the offset follows the lower envelope of the delay but
    // may rise by kDriveOffsetRise, as test_recording::fillState() re-anchors it every
    // stretch. A delay far beyond the offset means the drive's clock restarted or
    // wrapped, and the offset is taken afresh.
    const qint64 receivedUs = sample.host_us != 0 ? sample.host_us : arrivalUs;
    const double delayUs = static_cast<double>(receivedUs - sample.t_us);
    if (!m_haveDriveToHost || delayUs - m_driveToHostUs > kTelemetryResyncUs) {
        m_driveToHostUs = delayUs;
        m_haveDriveToHost = true;
    } else {
        const double riseUs =
                static_cast<double>(qMax<qint64>(0, receivedUs - m_driveToHostAtUs))
                * kDriveOffsetRise;
        m_driveToHostUs = std::min(m_driveToHostUs + riseUs, delayUs);
    }
    m_driveToHostAtUs = receivedUs;
    return static_cast<double>(sample.t_us) + m_driveToHostUs;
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

void LivePlotController::pushBench(double key, double value)
{
    if (!m_liveMode || !m_initialized)
        return;
    m_pendingBench.push_back({key, value});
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
    // is keyed by its own timestamp rather than by the moment the batch landed.
    const qint64 arrivalUs = steadyNowUs();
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
        unpaired.key = hostKey(driveToHost(sample, arrivalUs));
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
    // These three come from the register poll, not from telemetry, so they are
    // keyed at arrival: the poll carries no timestamp of its own.
    double value = 0.0;
    switch (m_signal) {
    case PlotSignal::Temperature:
        value = status.tempStator;
        break;
    case PlotSignal::BusCurrent:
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
    // The selected signal itself, or the overlay drawn over the drive's own.
    const std::optional<PlotSignal> bench = benchSignal();
    const PlotSignal signal = bench.value_or(m_signal);
    double value = 0.0;
    switch (signal) {
    case PlotSignal::ExtTorque:
        value = sample.torque;
        break;
    case PlotSignal::ExtVelocity:
        value = sample.velocity;
        break;
    default:
        return;
    }
    // Stamped on the host's steady clock at arrival, the plot clock's own.
    const double key = hostKey(static_cast<double>(sample.t_us));
    if (bench)
        pushBench(key, value * displayScale());
    else
        push(key, value * displayScale(), false, 0.0);
}

void LivePlotController::appendBench(const BenchBatch &samples)
{
    if (samples.isEmpty()
        || (m_signal != PlotSignal::ExtTorque && m_signal != PlotSignal::ExtVelocity
            && !benchSignal())) {
        return;
    }
    for (const BenchSample &sample : samples)
        appendBench(sample);
}

void LivePlotController::appendSetpoint(PlotSignal signal, double value, qint64 t_us)
{
    // Only kept when it belongs to the signal on screen; the trace itself is emitted
    // alongside the telemetry samples so both share keys. Kept in native units and
    // scaled together with the sample it is drawn against.
    if (signal != m_signal)
        return;

    SetpointSample sample;
    // Produced on the host's steady clock, the plot clock's own, so the key is exact.
    sample.key = hostKey(static_cast<double>(t_us));
    sample.value = value;

    // The history has to stay sorted for setpointAt(), so a report stamped no later
    // than the previous one replaces it instead of being appended out of order.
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

void LivePlotController::rescaleValueAxis(double left, double right)
{
    // Only the traces on show count.
    bool found = false;
    QCPRange range;
    for (QCPGraph *graph : {m_primary, m_secondary, m_bench}) {
        if (!graph->visible())
            continue;
        bool foundHere = false;
        const QCPRange here =
                graph->getValueRange(foundHere, QCP::sdBoth, QCPRange(left, right));
        if (!foundHere)
            continue;
        if (found)
            range.expand(here);
        else
            range = here;
        found = true;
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

void LivePlotController::onDrawTimer()
{
    // Samples whose set-point stopped coming are let through here, since no new
    // report will ever release them.
    releaseTelemetry(false);
    if (!m_dirty || !m_initialized || (m_pending.isEmpty() && m_pendingBench.isEmpty()))
        return;

    if (!m_pending.isEmpty()) {
        QVector<double> keys;
        QVector<double> primaries;
        QVector<double> secondaries;
        keys.reserve(m_pending.size());
        primaries.reserve(m_pending.size());
        secondaries.reserve(m_pending.size());

        // A hidden trace keeps being fed, so it comes back without a gap.
        const bool withSecondary = hasSecondary();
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
    }

    if (!m_pendingBench.isEmpty()) {
        QVector<double> keys;
        QVector<double> values;
        keys.reserve(m_pendingBench.size());
        values.reserve(m_pendingBench.size());
        for (const BenchPoint &point : m_pendingBench) {
            double key = point.key;
            if (m_haveLastBenchKey && key <= m_lastBenchKey)
                key = m_lastBenchKey + 1e-6;
            m_lastBenchKey = key;
            m_haveLastBenchKey = true;
            keys.push_back(key);
            values.push_back(point.value);
        }
        m_pendingBench.clear();
        m_bench->addData(keys, values, true);
    }

    // The newest of the two clocks: telemetry waits for its set-points, the DYN-200
    // readings do not.
    double right = m_haveLastKey ? m_lastKey : m_lastBenchKey;
    if (m_haveLastKey && m_haveLastBenchKey)
        right = qMax(m_lastKey, m_lastBenchKey);
    const double left = qMax(0.0, right - m_settings.plot_time_window_s);
    m_plot->xAxis->setRange(left, right);
    // The buffer keeps more than the visible window, so a paused plot can be
    // scrolled back over the last plot_buffer_s seconds.
    const double oldest = qMax(0.0, right - bufferDepthS());
    m_primary->data()->removeBefore(oldest);
    m_secondary->data()->removeBefore(oldest);
    m_bench->data()->removeBefore(oldest);

    if (++m_ticksSinceRescale >= m_rescaleIntervalTicks) {
        m_ticksSinceRescale = 0;
        rescaleValueAxis(left, right);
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
    // Exported without the cursor line, which is not part of the data. The series pens
    // follow the theme too, and plot_export only restyles the chrome.
    const bool crosshair = m_crosshair->isEnabled();
    m_crosshair->setEnabled(false);
    applyPens(exportTheme);
    const bool ok = plot_export::saveImage(m_plot, filePath, format, exportTheme, m_theme,
                                           m_settings.plot_font_size, dpi, error);
    applyPens(m_theme);
    m_crosshair->setEnabled(crosshair);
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
    const std::optional<PlotSignal> bench = benchSignal();
    const bool withBench = bench && m_bench->visible();
    const QString column = csvColumn(m_signal);
    out << "time_s," << column;
    if (withSecondary)
        out << ',' << column << "_ref";
    if (withBench)
        out << ',' << csvColumn(*bench);
    out << '\n';

    // Exports what is currently in the window, which is what the user is looking at;
    // the buffer behind it may hold more.
    const QCPRange visible = m_plot->xAxis->range();
    const auto *primaryData = m_primary->data().data();
    const auto *secondaryData = m_secondary->data().data();
    const auto *benchData = m_bench->data().data();
    auto secondaryIt = secondaryData->findBegin(visible.lower, false);
    auto benchIt = benchData->findBegin(visible.lower, false);
    // The DYN-200 reads at instants of its own, so its readings get rows of their
    // own, in time order, with the drive's columns left empty.
    const auto writeBenchBefore = [&](double key) {
        for (; withBench && benchIt != benchData->constEnd() && benchIt->key < key
             && benchIt->key <= visible.upper;
             ++benchIt) {
            out << benchIt->key << ',';
            if (withSecondary)
                out << ',';
            out << ',' << benchIt->value << '\n';
        }
    };

    for (auto it = primaryData->findBegin(visible.lower, false);
         it != primaryData->constEnd() && it->key <= visible.upper; ++it) {
        writeBenchBefore(it->key);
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
        if (withBench)
            out << ',';
        out << '\n';
    }
    writeBenchBefore(std::numeric_limits<double>::infinity());

    if (!file.commit()) {
        if (error)
            *error = tr("Could not write %1: %2").arg(filePath, file.errorString());
        return false;
    }
    return true;
}
