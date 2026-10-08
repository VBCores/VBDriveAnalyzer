#include "control/safety_monitor.h"

#include "core/drive_registers.h"
#include "core/units.h"
#include "transport/bench_link.h"
#include "transport/drive_link.h"

#include <QTimer>

#include <cmath>

namespace {

/// Celsius of a temperature register, or NaN when it has not been read.
double celsius(const RegisterValue &kelvin)
{
    const double value = kelvin.toDouble();
    return std::isfinite(value) ? units::kelvinToCelsius(value) : value;
}

QString overTemperature(const QString &what, double celsius, double limitC)
{
    return SafetyMonitor::tr("%1 temperature %2 °C exceeded the limit of %3 °C set in "
                             "Preferences.")
            .arg(what)
            .arg(celsius, 0, 'f', 1)
            .arg(limitC, 0, 'f', 1);
}

} // namespace

SafetyMonitor::SafetyMonitor(DriveLink *link, BenchLink *bench, QObject *parent)
    : QObject(parent)
    , m_bench(bench)
{
    connect(link, &DriveLink::registerRead, this, &SafetyMonitor::onRegisterRead);
    if (m_bench) {
        connect(m_bench, &BenchLink::boardFault, this, [this](const QString &reason) {
            if (m_armed)
                trip(reason);
        });
    }
}

void SafetyMonitor::arm(quint8 nodeId)
{
    m_nodeId = nodeId;
    m_armed = true;
    // A board already in error reported it before the monitor was listening. Deferred,
    // so the session is not stopped from inside its own start.
    if (m_bench && !m_bench->currentFault().isEmpty()) {
        QTimer::singleShot(0, this, [this] {
            if (m_armed && m_bench && !m_bench->currentFault().isEmpty())
                trip(m_bench->currentFault());
        });
    }
}

void SafetyMonitor::disarm()
{
    m_armed = false;
}

QString SafetyMonitor::preStartProblem(const RegisterValue &isFault,
                                       const RegisterValue &tempStator,
                                       const RegisterValue &tempMcu, const SafetySettings &limits)
{
    if (isFault.toBool()) {
        return tr("The actuator reports a fault (is_fault = 1). Clear the fault before "
                  "starting.");
    }
    if (const double c = celsius(tempStator); std::isfinite(c) && c > limits.max_stator_temp_c)
        return overTemperature(tr("Stator"), c, limits.max_stator_temp_c);
    if (const double c = celsius(tempMcu); std::isfinite(c) && c > limits.max_mcu_temp_c)
        return overTemperature(tr("Microcontroller"), c, limits.max_mcu_temp_c);
    return QString();
}

void SafetyMonitor::onRegisterRead(quint8 nodeId, const QString &name, const RegisterValue &value,
                                   bool ok, const QString &error)
{
    Q_UNUSED(error)
    if (!m_armed || !ok || nodeId != m_nodeId)
        return;

    if (name == QLatin1String(registers::kIsFault)) {
        if (value.toBool())
            trip(tr("The actuator reports a fault (is_fault = 1)."));
        return;
    }
    if (name == QLatin1String(registers::kTempStator)) {
        const double c = celsius(value);
        if (std::isfinite(c) && c > m_limits.max_stator_temp_c)
            reportOverheat(overTemperature(tr("Stator"), c, m_limits.max_stator_temp_c));
    } else if (name == QLatin1String(registers::kTempMcu)) {
        const double c = celsius(value);
        if (std::isfinite(c) && c > m_limits.max_mcu_temp_c)
            reportOverheat(overTemperature(tr("Microcontroller"), c, m_limits.max_mcu_temp_c));
    }
}

void SafetyMonitor::trip(const QString &reason)
{
    m_armed = false;
    emit tripped(reason);
}

void SafetyMonitor::reportOverheat(const QString &reason)
{
    if (m_pauseOnOverheat)
        emit overheated(reason);
    else
        trip(reason);
}
