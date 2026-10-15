#ifndef TRANSPORT_DRIVE_LINK_H
#define TRANSPORT_DRIVE_LINK_H

#include "app_types.h"
#include "core/register_value.h"

#include <QElapsedTimer>
#include <QHash>
#include <QList>
#include <QObject>
#include <QPair>
#include <QQueue>
#include <QString>
#include <QTimer>
#include <QVector>

class CyphalBridge;

using RegisterWrite = QPair<QString, RegisterValue>;
using RegisterWrites = QVector<RegisterWrite>;

/// What discovery learned about one node that turned out to be a VBDrive.
struct DriveProbe
{
    quint8 nodeId = 0;
    QString model;           ///< name
    bool faultKnown = false; ///< is_fault could be read
    bool fault = false;
};

/// The CAN/Cyphal link to the actuator bus.
///
/// Ported from VBDriveWizard's CyphalService, minus its Serial abstraction: the
/// analyzer only ever talks Cyphal over CAN FD. register.Access is a service whose
/// answers are correlated by transfer id. Unlike the Wizard, which keeps one request
/// in flight, reads are pipelined: behind a CAN-over-Ethernet gateway every round trip
/// costs its aggregation period (10 ms by default), and five status registers read
/// one after another could not be refreshed at 50-100 Hz. Writes still go one at a time,
/// with nothing else in flight, so a batch reaches the drive strictly in order.
///
/// Connecting opens the interface and listens for heartbeats for five seconds. Every
/// node heard is probed by reading device: a node counts as an actuator only when
/// that read says "vbdrive", which is how the torque sensor board and any other node
/// on the bus are kept out of the actuator list. Its name is read next, as the model. Unlike the Wizard, nothing is
/// enabled here: is_on is written only when a test starts, and only with
/// SafetySettings::use_is_on on.
class DriveLink : public QObject
{
    Q_OBJECT

public:
    /// How long connectBtn listens for heartbeats before reporting the result.
    static constexpr int kDiscoveryWindowMs = 5000;
    /// A node that has not sent a heartbeat for this long counts as lost.
    static constexpr int kHeartbeatTimeoutMs = 3000;
    static constexpr int kAccessTimeoutMs = 1000;
    /// How long the transfer id of a request that timed out is kept out of use. An
    /// answer that is merely late would otherwise be taken for the answer to a newer
    /// request under the same id - the value of one register reported as another's.
    static constexpr int kLateAnswerMs = 3000;
    /// Reads outstanding per node at once. Measured on VBDrive: it answers four
    /// concurrent register.Access requests, and a fifth goes unanswered.
    static constexpr int kMaxReadsInFlight = 4;

    explicit DriveLink(QObject *parent = nullptr);
    ~DriveLink() override;

    /// True from a successful open until closeLink(), discovery window included.
    bool isOpen() const { return m_open; }
    bool isDiscovering() const { return m_discovering; }
    QString interfaceName() const { return m_interfaceName; }

    /// Opens the interface and starts the discovery window. Answered by either
    /// discoveryFinished() or connectionFailed().
    void connectToInterface(const QString &interfaceName, quint8 localNodeId);
    void closeLink();

    void readRegister(quint8 nodeId, const QString &name);
    void readRegisters(quint8 nodeId, const QStringList &names);
    /// Queues the writes as one batch and returns its id, which writeBatchFinished()
    /// carries back so that several callers can tell their batches apart.
    int writeRegisters(quint8 nodeId, const RegisterWrites &writes);
    /// Puts one write on the bus at once, ahead of the queue and untracked: its answer
    /// is never reported. For the last word before the link closes, when a queued
    /// write would be dropped with everything else still waiting behind the reads.
    void writeRegisterNow(quint8 nodeId, const QString &name, const RegisterValue &value);
    /// True while register requests for `nodeId` wait to be sent. The status poll
    /// skips a tick while this holds, so the queue can never grow without bound;
    /// requests merely in flight do not hold it back, or every poll would wait out a
    /// full round trip before the next could start.
    bool hasQueuedAccess(quint8 nodeId) const;

    void sendMitCommand(quint8 nodeId, float position, float velocity, float torque,
                        float positionGain, float velocityGain);

    /// The newest telemetry sample of `nodeId`, readable from any thread while the
    /// link is open. False when the drive has not sent any yet.
    bool latestTelemetry(quint8 nodeId, TelemetrySample *sample) const;
    /// Every State sample of `nodeId` from now until takeTelemetryRecording(), for a
    /// test that must not miss any. One recording at a time; callable from any thread.
    void startTelemetryRecording(quint8 nodeId, int reserve);
    TelemetryBatch takeTelemetryRecording();

signals:
    /// End of the discovery window. `drives` is sorted by node id and may be empty;
    /// `otherNodes` are the nodes that sent heartbeats but are not actuators.
    void discoveryFinished(const QVector<DriveProbe> &drives, const QList<quint8> &otherNodes);
    /// The interface could not be opened at all.
    void connectionFailed(const QString &message);
    /// An actuator that was not on the bus during discovery has appeared.
    void driveDiscovered(const DriveProbe &drive);

    /// One register finished reading. `ok == false` means timeout or a drive-side error.
    void registerRead(quint8 nodeId, const QString &name, const RegisterValue &value, bool ok,
                      const QString &error);
    /// One register finished writing.
    void registerWritten(quint8 nodeId, const QString &name, bool ok, const QString &error);
    /// The whole batch handed to writeRegisters() has finished.
    void writeBatchFinished(quint8 nodeId, int batchId, bool ok, const QString &error);

    void telemetryReceived(quint8 nodeId, const TelemetryBatch &samples);

    /// A node stopped sending heartbeats for kHeartbeatTimeoutMs.
    void deviceLost(quint8 nodeId);
    /// A lost node started sending heartbeats again.
    void deviceReappeared(quint8 nodeId);

    /// Non-fatal problem worth showing in the status bar.
    void linkError(const QString &message);
    /// The link is about to close and the bus is still usable. Emitted synchronously
    /// from closeLink(), so a direct connection can stop anything that sends from
    /// another thread before the bridge goes away underneath it.
    void aboutToClose();
    /// The link is gone; MainWindow returns to the disconnected state.
    void linkClosed();

private slots:
    void onHeartbeat(quint8 nodeId, quint8 health, quint8 mode);
    void onAccessResponse(quint8 nodeId, int transferId, const RegisterValue &value,
                          bool writable);
    void onDiscoveryWindowElapsed();
    void onMaintenanceTick();

private:
    struct PendingAccess
    {
        quint8 nodeId = 0;
        QString name;
        bool isWrite = false;
        /// Part of the discovery probe: answered internally, never emitted.
        bool isProbe = false;
        RegisterValue value;
        int transferId = -1;
        qint64 deadlineMs = 0;
        int batchId = -1;
        bool endsBatch = false;
    };

    struct Probe
    {
        bool deviceDone = false;
        bool nameDone = false;
        bool faultDone = false;
        bool isDrive = false;
        DriveProbe result;
    };

    struct NodeState
    {
        qint64 lastHeartbeatMs = 0;
        bool lost = false;
        quint8 health = 0;
        quint8 mode = 0;
        QQueue<PendingAccess> queue;
        /// Sent and not yet answered, oldest first.
        QList<PendingAccess> inFlight;
        /// Registers not written so far, with the reason, per write batch still in
        /// progress.
        QHash<int, QStringList> batchFailures;
        /// Next transfer id to try, and ids that may still be answered late, with the
        /// time (m_clock) they become usable again.
        quint8 nextTransferId = 0;
        QHash<int, qint64> quarantinedIds;
        Probe probe;
    };

    void startProbe(quint8 nodeId);
    void finishProbeStep(quint8 nodeId, const QString &name, bool ok, const RegisterValue &value);
    bool probesPending() const;
    void tryFinishDiscovery();

    /// A transfer id for a new request to `node` that no answer can be under way
    /// for: neither in flight nor quarantined. -1 when all 32 are taken.
    int allocateTransferId(NodeState &node);
    /// Keeps `transferId` of `node` unused for kLateAnswerMs.
    void quarantine(NodeState &node, int transferId);
    void enqueue(PendingAccess request);
    void pump(quint8 nodeId);
    /// Takes the in-flight request with `transferId` off the node and completes it.
    void finish(quint8 nodeId, int transferId, bool ok, const RegisterValue &value,
                const QString &error);
    /// Reports a request that is no longer in flight, then sends what the queue holds.
    void complete(quint8 nodeId, const PendingAccess &request, bool ok,
                  const RegisterValue &value, const QString &error);
    void failAllFor(quint8 nodeId, const QString &reason);

    CyphalBridge *m_bridge;
    QHash<quint8, NodeState> m_nodes;
    QTimer m_discoveryTimer;
    QTimer m_maintenanceTimer; ///< sweeps timeouts, heartbeat liveness and the queues
    QTimer m_heartbeatTimer;   ///< publishes our own heartbeat
    QElapsedTimer m_clock;
    bool m_open = false;
    bool m_discovering = false;
    bool m_windowElapsed = false;
    int m_nextBatchId = 1;
    QString m_interfaceName;
};

Q_DECLARE_METATYPE(DriveProbe)

#endif // TRANSPORT_DRIVE_LINK_H
