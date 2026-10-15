#ifndef TRANSPORT_BENCH_LINK_H
#define TRANSPORT_BENCH_LINK_H

#include "app_types.h"

#include <QMutex>
#include <QObject>
#include <QString>
#include <QTimer>

#include <atomic>
#include <cstdint>
#include <limits>
#include <memory>

class CyphalInterface;

/// Cyphal ports of the testbench board, from Preferences.
struct BenchPorts
{
    quint8 nodeId = 79;
    quint16 torqueSubject = 5101;
    quint16 velocitySubject = 5100;
    quint16 brakeSubject = 5103;
};

/// The CAN/Cyphal link to the testbench board, which relays the DYN-200 torque sensor
/// and drives the current regulator of the electric brake.
///
/// The board sits on a bus of its own behind the ethernet-can bridge, so the link owns
/// a Cyphal stack of its own, separate from DriveLink's. The board only publishes: a
/// heartbeat, and the raw DYN-200 torque and velocity as uavcan.primitive.scalar.Real32;
/// it takes the brake command the same way: the current (0...10 A) is sent as
/// (current + offset) / divisor, with both constants from Preferences, and releasing
/// the brake sends exactly 0. It serves no registers, so the
/// heartbeat is all there is to tell that it is up.
///
/// The brake counts as connected while the board's heartbeat is alive; there is no
/// feedback from the brake itself. The torque sensor counts as connected while, on
/// top of that, torque readings keep arriving.
///
/// As in CyphalBridge, libcxxcanard's RX thread runs the subscription callbacks; the
/// readings are buffered there and drained by a timer on the GUI thread.
class BenchLink : public QObject
{
    Q_OBJECT

public:
    /// The torque sensor counts as gone when no reading has come for this long.
    static constexpr int kDataTimeoutMs = 1000;
    /// Highest brake regulator command, amperes.
    static constexpr double kMaxBrakeCurrent = 10.0;

    explicit BenchLink(QObject *parent = nullptr);
    ~BenchLink() override;

    /// Opens `interfaceName` and starts listening. `publishHeartbeat` is false when
    /// the board shares the actuator's bus: DriveLink already announces our node id
    /// there, and a second heartbeat under the same id would be a collision. False,
    /// with openError() set, when the interface cannot be used.
    bool open(const QString &interfaceName, quint8 localNodeId, const BenchPorts &ports,
              bool publishHeartbeat);
    /// Takes the current off the brake, then closes the interface.
    void close();
    bool isOpen() const { return static_cast<bool>(m_interface); }
    QString interfaceName() const { return m_interfaceName; }
    QString openError() const { return m_openError; }

    /// Raw readings are multiplied by these to get N*m and rad/s. Applies at once.
    void setScales(double torqueScale, double velocityScale);
    /// Torque readings beyond ±`limit` N*m, the sensor's physical range, are dropped.
    /// Applies at once.
    void setTorqueLimit(double limit);

    /// The board's heartbeat is alive: the brake can be commanded.
    bool brakeAvailable() const { return m_brakeAvailable; }
    /// Torque readings arrive as well.
    bool sensorAvailable() const { return m_sensorAvailable; }
    /// What boardFault() reported while the fault lasts, or an empty string.
    QString currentFault() const { return m_faultReason; }
    /// Why the brake or the torque sensor is not available, or an empty string.
    QString missingReason() const;

    /// The brake current is sent as (current + offset) / divisor. Applies at once,
    /// including to a current already held.
    void setBrakeConversion(double offset, double divisor);

    /// Commands the brake regulator, clamped to 0...10 A and converted as above. A
    /// non-zero current is repeated at 10 Hz, so a lost frame cannot leave the brake at
    /// an old value. 0 A releases the brake.
    void setBrakeCurrent(double amps);
    /// Sends 0 A, repeated a couple of times.
    void releaseBrake();
    /// The current held, as typed in rather than as sent.
    double brakeCurrent() const { return m_brakeCurrent; }

    // --- callable from any thread ---

    /// Starts keeping every reading apart from the GUI's buffer until takeRecording().
    void startRecording(int reserve);
    BenchBatch takeRecording();

signals:
    void samplesReceived(const BenchBatch &samples);
    /// The brake or the torque sensor came or went.
    void availabilityChanged(bool brake, bool sensor);
    /// The board's heartbeat reports a health of CAUTION or worse.
    void boardFault(const QString &reason);
    void linkError(const QString &message);

private:
    void subscribeAll();
    void onTick();
    /// What goes on the wire for a held current of `amps` > 0.
    double brakeCommand(double amps) const;
    /// Sends `command` as it is.
    void publishBrake(double command);
    void publishHeartbeat();
    static qint64 nowUs();

    std::shared_ptr<CyphalInterface> m_interface;
    QString m_interfaceName;
    QString m_openError;
    BenchPorts m_ports;
    bool m_publishHeartbeat = false;

    std::atomic<double> m_torqueScale{1.0};
    std::atomic<double> m_velocityScale{1.0};
    std::atomic<double> m_torqueLimit{std::numeric_limits<double>::infinity()};

    /// Written on the RX thread. 0 means never.
    std::atomic<qint64> m_lastHeartbeatUs{0};
    std::atomic<qint64> m_lastTorqueUs{0};
    std::atomic<int> m_health{0};

    /// Guards the buffers below, written on the RX thread.
    mutable QMutex m_mutex;
    BenchBatch m_buffer;
    double m_lastVelocity = 0.0;
    bool m_recording = false;
    BenchBatch m_recordingBuffer;

    QTimer m_tickTimer;
    QTimer m_brakeTimer;
    QTimer m_heartbeatTimer;
    bool m_brakeAvailable = false;
    bool m_sensorAvailable = false;
    bool m_faultReported = false;
    QString m_faultReason;
    double m_brakeCurrent = 0.0;
    double m_brakeOffset = 0.01;
    double m_brakeDivisor = 4.0;
    int m_zeroRepeats = 0;
    bool m_brakeEverApplied = false;

    std::uint8_t m_brakeTransferId = 0;
    std::uint8_t m_heartbeatTransferId = 0;
    quint32 m_uptimeSeconds = 0;
};

#endif // TRANSPORT_BENCH_LINK_H
