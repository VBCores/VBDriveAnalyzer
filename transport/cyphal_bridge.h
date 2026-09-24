#ifndef TRANSPORT_CYPHAL_BRIDGE_H
#define TRANSPORT_CYPHAL_BRIDGE_H

#include "app_types.h"
#include "core/register_value.h"

#include <QHash>
#include <QMutex>
#include <QObject>
#include <QString>

#include <array>
#include <cstdint>
#include <memory>

class CyphalInterface;

/// Owns one Cyphal stack on one SocketCAN interface and turns it into Qt signals.
///
/// Ported from VBDriveWizard's CyphalBridge. libcxxcanard runs its own RX and TX
/// threads (CyphalInterface::start_threads), so there is no Qt worker thread here:
/// the subscription callbacks fire on the library's RX thread and every signal below
/// reaches the GUI thread through a queued connection. That is what keeps the GUI
/// responsive through the five-second discovery window. Sending is safe from any
/// thread because CyphalInterface guards the canard instance with a mutex.
///
/// Only the MIT protocol is used to drive the actuator; voltbro.foc.Servo is not.
class CyphalBridge : public QObject
{
    Q_OBJECT

public:
    /// Fixed and computed Cyphal port ids used by VBDrive.
    static constexpr quint16 kHeartbeatPort = 7509;
    static constexpr quint16 kStatePort = 3811;   ///< shared by every drive
    static constexpr quint16 kMitPortBase = 2107; ///< + node id
    static constexpr quint16 kRegisterAccessPort = 384;

    explicit CyphalBridge(QObject *parent = nullptr);
    ~CyphalBridge() override;

    /// Binds the SocketCAN interface and starts the RX/TX threads.
    /// Returns false and fills `error` when the interface cannot be used.
    bool open(const QString &interfaceName, quint8 localNodeId, QString *error);
    void close();
    bool isOpen() const { return static_cast<bool>(m_interface); }

    quint8 localNodeId() const { return m_localNodeId; }

    // --- callable from any thread ---

    void sendMit(quint8 nodeId, float position, float velocity, float torque,
                 float positionGain, float velocityGain);

    /// Sends a register.Access request under `transferId` (0...31), which the answer
    /// carries back for correlation. The caller picks the id: only it knows which ids
    /// may still be answered. An empty `value` reads; anything else writes. False if
    /// the request could not be sent.
    bool sendAccessRequest(quint8 nodeId, const QString &name, const RegisterValue &value,
                           quint8 transferId);

    /// Publishes our own uavcan.node.Heartbeat so the drives can see this node.
    void publishHeartbeat();

    /// Hands over the telemetry buffered since the last call, keyed by node id, and
    /// empties it.
    ///
    /// voltbro.foc.State arrives at 1 kHz per drive. Emitting a queued signal per
    /// sample would swamp the GUI thread, so samples accumulate on the RX thread and
    /// the link drains them on its own timer.
    QHash<quint8, TelemetryBatch> takeTelemetry();

    /// The newest State sample of `nodeId`, whether or not it has been drained yet.
    /// False until the node has sent one. The 1 kHz test loops read it on their own
    /// thread instead of waiting for the next batch.
    bool latestTelemetry(quint8 nodeId, TelemetrySample *sample) const;

    /// Starts keeping every State sample of `nodeId` apart from the GUI's buffer,
    /// uncapped, until takeRecording(). A 1 kHz test reads latestTelemetry() once per
    /// cycle, but State reaches the RX thread in bursts, so the newest sample alone
    /// skips the rest of each burst; the recording keeps them all. `reserve` samples
    /// are allocated up front so the RX thread does not reallocate mid-test.
    void startRecording(quint8 nodeId, int reserve);
    /// Ends the recording and hands over what it holds.
    TelemetryBatch takeRecording();

signals:
    /// A heartbeat arrived from `nodeId`. `health` and `mode` are the raw
    /// uavcan.node.Health / Mode values. Emitted from the library's RX thread.
    void heartbeatReceived(quint8 nodeId, quint8 health, quint8 mode);
    /// Answer to sendAccessRequest(); `transferId` correlates it with the request.
    void accessResponse(quint8 nodeId, int transferId, const RegisterValue &value,
                        bool writable);
    void bridgeError(const QString &message);

private:
    void subscribeAll();

    /// Guards m_telemetry, m_latest and the recording, which are written on the RX thread and read
    /// on the GUI thread and on the test threads.
    mutable QMutex m_telemetryMutex;
    QHash<quint8, TelemetryBatch> m_telemetry;
    QHash<quint8, TelemetrySample> m_latest;
    int m_recordingNode = -1; ///< -1 while nothing is being recorded
    TelemetryBatch m_recording;

    std::shared_ptr<CyphalInterface> m_interface;
    quint8 m_localNodeId = 101;
    quint32 m_uptimeSeconds = 0;

    // One transfer-id counter per peer node, masked to the 5 bits CAN carries.
    std::array<std::uint8_t, 128> m_mitTransferId{};
    std::uint8_t m_heartbeatTransferId = 0;
};

#endif // TRANSPORT_CYPHAL_BRIDGE_H
