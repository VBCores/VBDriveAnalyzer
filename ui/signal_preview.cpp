#include "ui/signal_preview.h"

#include "control/freq_response.h"
#include "control/get_kt.h"
#include "control/torque_deviation.h"
#include "control/traj_response.h"
#include "core/units.h"
#include "third_party/qcustomplot/qcustomplot.h"
#include "ui/theme_manager.h"

#include <QVBoxLayout>

#include <algorithm>
#include <cmath>

namespace {

/// Upper bound on the points of a Trajectory Response preview. The shape only has
/// to read at the size of a panel; a million-point run would stall the typing it
/// follows.
constexpr int kMaxTrajRespPoints = 50000;
/// Points per period: enough for a square wave's edges to look vertical and a
/// sine to look round.
constexpr int kTrajRespPointsPerPeriod = 200;
/// Opacity of the highlight under the curve.
constexpr int kHighlightAlpha = 110;

} // namespace

SignalPreview::SignalPreview(QObject *parent)
    : QObject(parent)
{
}

void SignalPreview::setupPlot(QWidget *hostWidget)
{
    if (!hostWidget || m_plot)
        return;

    auto *layout = new QVBoxLayout(hostWidget);
    layout->setContentsMargins(0, 0, 0, 0);
    m_plot = new QCustomPlot(hostWidget);
    m_plot->setPlottingHints(QCP::phFastPolylines | QCP::phCacheLabels);
    m_plot->setSelectionRectMode(QCP::srmNone);
    m_plot->setInteractions(QCP::Interactions());
    m_plot->xAxis->setLabel(tr("t, s"));
    // Added first, so the curve is drawn over it.
    m_highlight = m_plot->addGraph();
    m_highlight->setPen(Qt::NoPen);
    m_graph = m_plot->addGraph();
    m_graph->setAdaptiveSampling(true);
    layout->addWidget(m_plot);
    applyTheme();
}

void SignalPreview::applySettings(const UiSettings &settings)
{
    m_settings = settings;
    applyTheme();
}

void SignalPreview::applyTheme()
{
    if (!m_plot)
        return;
    ThemeManager::applyPlotTheme(m_plot, m_settings.theme, m_settings.plot_font_size);
    // The reference is what the live plot draws dashed as the set-point.
    const QColor color = ThemeManager::setpointColor(m_settings.theme);
    m_graph->setPen(QPen(color, m_settings.plot_line_width));
    QColor fill = color;
    fill.setAlpha(kHighlightAlpha);
    m_highlight->setBrush(fill);
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void SignalPreview::setCurve(const Curve &curve, const QString &valueLabel,
                             const Curve &highlight)
{
    if (!m_plot)
        return;
    // Re-set on every curve: the axis title is not a widget and misses the
    // language change.
    m_plot->xAxis->setLabel(tr("t, s"));
    m_plot->yAxis->setLabel(valueLabel);
    m_graph->setData(curve.t, curve.value, true);
    m_highlight->setData(highlight.t, highlight.value, true);
    m_plot->rescaleAxes();
    // Time is counted from Run Test, pause included.
    m_plot->xAxis->setRange(std::min(0.0, m_plot->xAxis->range().lower),
                            m_plot->xAxis->range().upper);
    // A little air above and below, so the peaks do not sit on the frame.
    const QCPRange values = m_plot->yAxis->range();
    const double margin = values.size() > 0.0 ? values.size() * 0.08 : 1.0;
    m_plot->yAxis->setRange(values.lower - margin, values.upper + margin);
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void SignalPreview::clear()
{
    if (!m_plot)
        return;
    m_graph->data()->clear();
    m_highlight->data()->clear();
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

QString SignalPreview::valueLabel(RefValue ref, AngleUnit unit)
{
    switch (ref) {
    case RefValue::Position:
    case RefValue::PositionVelocity:
        return tr("Position, %1").arg(units::angleUnitText(unit));
    case RefValue::Velocity:
        return tr("Velocity, %1").arg(units::angularVelocityUnitText(unit));
    case RefValue::Torque:
        return tr("Torque, N%1m").arg(QChar(0x00B7));
    }
    return QString();
}

QString SignalPreview::frequencyLabel()
{
    return tr("f, Hz");
}

QString SignalPreview::currentLabel()
{
    return tr("Current, A");
}

SignalPreview::Curve SignalPreview::trajRespCurve(const TrajRespSpec &spec)
{
    Curve out;
    const double duration = spec.duration();
    if (!(spec.frequency > 0.0) || !(duration > 0.0))
        return out;
    const double step = std::max(spec.period() / kTrajRespPointsPerPeriod,
                                 duration / kMaxTrajRespPoints);
    const int count = static_cast<int>(std::ceil(duration / step)) + 1;
    out.t.reserve(count);
    out.value.reserve(count);
    for (int i = 0; i < count; ++i) {
        const double t = std::min(i * step, duration);
        out.t.append(t);
        out.value.append(traj_response::reference(spec, t).value);
    }
    return out;
}

SignalPreview::Curve SignalPreview::sweepCurve(const FreqRespSpec &spec)
{
    // Drawn as the sine itself, a sweep of dozens of steps is a solid band at any
    // panel width. The plan is what can be checked: which frequency runs when and
    // for how long, with the pauses between them as gaps in the line.
    Curve out;
    double start = FreqRespSpec::kSettleS;
    for (const double f : spec.frequencies) {
        if (!(f > 0.0))
            continue;
        const double sineStart = start + FreqRespSpec::kLeadS;
        const double sineEnd = sineStart + FreqRespSpec::sineDuration(f);
        out.t << sineStart << sineEnd << sineEnd;
        out.value << f << f << qQNaN();
        start += FreqRespSpec::stepDuration(f);
    }
    return out;
}

SignalPreview::Curve SignalPreview::getKtCurve(const GetKtSpec &spec)
{
    // Only the corners: the set-point is a square wave of steps.
    Curve out;
    const double forwardStart = GetKtSpec::kIdleS;
    const double backwardStart = forwardStart + GetKtSpec::kHalfWaveS;
    const double backwardEnd = backwardStart + GetKtSpec::kHalfWaveS;
    for (int k = 0; k < spec.stepCount(); ++k) {
        const double s = k * GetKtSpec::stepDuration();
        const double current = spec.currents[static_cast<size_t>(k)];
        out.t << s << s + forwardStart << s + forwardStart << s + backwardStart
              << s + backwardStart << s + backwardEnd << s + backwardEnd
              << s + GetKtSpec::stepDuration();
        out.value << 0.0 << 0.0 << current << current << -current << -current << 0.0 << 0.0;
    }
    return out;
}

SignalPreview::Curve SignalPreview::getKtWindows(const GetKtSpec &spec)
{
    Curve out;
    for (int k = 0; k < spec.stepCount(); ++k) {
        const double s = k * GetKtSpec::stepDuration();
        const double current = spec.currents[static_cast<size_t>(k)];
        for (const bool forward : {true, false}) {
            const double value = forward ? current : -current;
            const double end = s + get_kt::windowEnd(forward);
            out.t << s + get_kt::windowStart(forward) << end << end;
            out.value << value << value << qQNaN();
        }
    }
    return out;
}

SignalPreview::Curve SignalPreview::torqueDevCurve(const TorqueDevSpec &spec)
{
    // Only the corners, as for Get k_t.
    Curve out;
    for (int k = 0; k < spec.stepCount(); ++k) {
        const double s = k * TorqueDevSpec::stepDuration();
        const double torque = spec.torques[static_cast<size_t>(k)];
        out.t << s << s + TorqueDevSpec::kIdleS;
        out.value << 0.0 << 0.0;
        for (int half = 0; half < TorqueDevSpec::kHalfWaves; ++half) {
            const double from = s + TorqueDevSpec::kIdleS + half * TorqueDevSpec::kHalfWaveS;
            const double value = half % 2 == 0 ? torque : -torque;
            out.t << from << from + TorqueDevSpec::kHalfWaveS;
            out.value << value << value;
        }
        const double end = s + TorqueDevSpec::stepDuration();
        out.t << end - TorqueDevSpec::kIdleS << end;
        out.value << 0.0 << 0.0;
    }
    return out;
}

SignalPreview::Curve SignalPreview::torqueDevWindows(const TorqueDevSpec &spec)
{
    Curve out;
    for (int k = 0; k < spec.stepCount(); ++k) {
        const double s = k * TorqueDevSpec::stepDuration();
        const double torque = spec.torques[static_cast<size_t>(k)];
        // In time order: the forward window comes first.
        for (const bool forward : {true, false}) {
            const double value = forward ? torque : -torque;
            const double end = s + torque_dev::windowEnd(forward);
            out.t << s + torque_dev::windowStart(forward) << end << end;
            out.value << value << value << qQNaN();
        }
    }
    return out;
}
