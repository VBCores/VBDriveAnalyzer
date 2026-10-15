#ifndef CONTROL_SAFETY_MONITOR_H
#define CONTROL_SAFETY_MONITOR_H

#include "app_types.h"
#include "core/register_value.h"

#include <QObject>
#include <QString>

class BenchLink;
class DriveLink;

/// Watches the polled status registers of the drive a test is moving and reports the
/// first over-temperature or fault.
///
/// Every session that powers the drive - Live Test and the automated tests - arms one
/// of these for the duration of the run, so the limits from Preferences are applied
/// the same way everywhere. The monitor only reports; stopping the drive is up to the
/// session, which knows what has to be undone.
///
/// Given the testbench link, it also trips when the testbench board reports an error
/// in its heartbeat.
class SafetyMonitor : public QObject
{
    Q_OBJECT

public:
    /// A run paused by over-temperature goes on once the stator has dropped to this
    /// fraction of its limit. One value for every test that pauses for cooling.
    static constexpr double kCoolDownFraction = 0.7;

    /// `bench` may be null for a test that does not use the testbench.
    explicit SafetyMonitor(DriveLink *link, BenchLink *bench = nullptr,
                           QObject *parent = nullptr);

    void setLimits(const SafetySettings &limits) { m_limits = limits; }
    const SafetySettings &limits() const { return m_limits; }
    /// The stator temperature a cooling pause waits for: kCoolDownFraction of its
    /// limit, degrees Celsius.
    double coolDownTemperature() const { return kCoolDownFraction * m_limits.max_stator_temp_c; }
    /// With this on, a stator temperature over its limit is reported by overheated()
    /// instead of tripped(), on every reading while it lasts, and the monitor stays
    /// armed: the session pauses the run until the stator has cooled down. The
    /// microcontroller limit still trips.
    void setPauseOnOverheat(bool on) { m_pauseOnOverheat = on; }

    /// Starts watching `nodeId`. A monitor that has tripped stays quiet until it is
    /// armed again, so one fault is reported once.
    void arm(quint8 nodeId);
    void disarm();
    bool isArmed() const { return m_armed; }

    /// Why a drive with these last-known readings must not be started, or an empty
    /// string. Readings that are not known yet do not block the start: the running
    /// monitor catches them as soon as they arrive.
    static QString preStartProblem(const RegisterValue &isFault, const RegisterValue &tempStator,
                                   const RegisterValue &tempMcu, const SafetySettings &limits);

signals:
    void tripped(const QString &reason);
    /// A stator temperature over its limit, when setPauseOnOverheat() is on.
    void overheated(const QString &reason);

private:
    void onRegisterRead(quint8 nodeId, const QString &name, const RegisterValue &value, bool ok,
                        const QString &error);
    void trip(const QString &reason);
    void reportOverheat(const QString &reason);

    BenchLink *m_bench = nullptr;
    SafetySettings m_limits;
    quint8 m_nodeId = 0;
    bool m_armed = false;
    bool m_pauseOnOverheat = false;
};

#endif // CONTROL_SAFETY_MONITOR_H
