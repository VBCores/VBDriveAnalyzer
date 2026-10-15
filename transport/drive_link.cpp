#include "transport/drive_link.h"

#include "core/drive_registers.h"
#include "transport/cyphal_bridge.h"

#include <QSignalBlocker>

#include <algorithm>
#include <cmath>
#include <utility>

namespace {
constexpr int kMaintenanceIntervalMs = 20;
constexpr int kOwnHeartbeatIntervalMs = 1000;
} // namespace

DriveLink::DriveLink(QObject *parent)
    : QObject(parent)
    , m_bridge(new CyphalBridge(this))
{
    m_clock.start();

    // The bridge emits from libcxxcanard's RX thread, so every hop into this object
    // must be queued.
    connect(m_bridge, &CyphalBridge::heartbeatReceived, this, &DriveLink::onHeartbeat,
            Qt::QueuedConnection);
    connect(m_bridge, &CyphalBridge::accessResponse, this, &DriveLink::onAccessResponse,
            Qt::QueuedConnection);
    connect(m_bridge, &CyphalBridge::bridgeError, this, &DriveLink::linkError,
            Qt::QueuedConnection);

    m_discoveryTimer.setSingleShot(true);
    connect(&m_discoveryTimer, &QTimer::timeout, this, &DriveLink::onDiscoveryWindowElapsed);

    m_maintenanceTimer.setInterval(kMaintenanceIntervalMs);
    connect(&m_maintenanceTimer, &QTimer::timeout, this, &DriveLink::onMaintenanceTick);

    m_heartbeatTimer.setInterval(kOwnHeartbeatIntervalMs);
    connect(&m_heartbeatTimer, &QTimer::timeout, this, [this] { m_bridge->publishHeartbeat(); });
}

DriveLink::~DriveLink()
{
    // Destruction is not a user action, so nobody is told the link closed.
    const QSignalBlocker blocker(this);
    closeLink();
}

void DriveLink::connectToInterface(const QString &interfaceName, quint8 localNodeId)
{
    closeLink();
    m_interfaceName = interfaceName;

    QString error;
    if (!m_bridge->open(interfaceName, localNodeId, &error)) {
        emit connectionFailed(error);
        return;
    }

    m_open = true;
    m_discovering = true;
    m_windowElapsed = false;
    m_maintenanceTimer.start();
    m_heartbeatTimer.start();
    m_discoveryTimer.start(kDiscoveryWindowMs);
}

void DriveLink::closeLink()
{
    if (m_open)
        emit aboutToClose();
    m_discoveryTimer.stop();
    m_maintenanceTimer.stop();
    m_heartbeatTimer.stop();
    m_discovering = false;
    m_windowElapsed = false;
    const bool wasOpen = m_open;
    m_open = false;

    const QList<quint8> nodeIds = m_nodes.keys();
    for (quint8 nodeId : nodeIds)
        failAllFor(nodeId, tr("The CAN connection was closed."));
    m_nodes.clear();

    m_bridge->close();
    if (wasOpen)
        emit linkClosed();
}

// --- discovery and liveness ---------------------------------------------------------

void DriveLink::onHeartbeat(quint8 nodeId, quint8 health, quint8 mode)
{
    if (!m_open)
        return;  // a heartbeat still queued from before the link closed

    NodeState &node = m_nodes[nodeId];
    const bool isNew = node.lastHeartbeatMs == 0;
    const bool wasLost = node.lost;
    node.lastHeartbeatMs = m_clock.elapsed();
    node.lost = false;
    node.health = health;
    node.mode = mode;

    if (isNew)
        startProbe(nodeId);
    else if (wasLost)
        emit deviceReappeared(nodeId);
}

void DriveLink::startProbe(quint8 nodeId)
{
    // name and is_fault are only asked of a node that has already proven to be a drive,
    // so a node that does not serve registers costs one timeout, not three.
    PendingAccess request;
    request.nodeId = nodeId;
    request.name = QString::fromLatin1(registers::kDevice);
    request.isProbe = true;
    enqueue(request);
}

void DriveLink::finishProbeStep(quint8 nodeId, const QString &name, bool ok,
                                const RegisterValue &value)
{
    Probe &probe = m_nodes[nodeId].probe;
    probe.result.nodeId = nodeId;

    const auto probeNext = [this, nodeId](const char *next) {
        PendingAccess request;
        request.nodeId = nodeId;
        request.name = QString::fromLatin1(next);
        request.isProbe = true;
        enqueue(request);
    };

    if (name == QLatin1String(registers::kDevice)) {
        probe.deviceDone = true;
        probe.isDrive = ok && registers::isVbDrive(value);
        if (probe.isDrive)
            probeNext(registers::kName);
        return;
    }
    if (name == QLatin1String(registers::kName)) {
        // A drive whose name cannot be read is still a drive, just without a model.
        probe.nameDone = true;
        if (ok)
            probe.result.model = value.toString().trimmed();
        probeNext(registers::kIsFault);
        return;
    }

    probe.faultDone = true;
    probe.result.faultKnown = ok;
    probe.result.fault = ok && value.toBool();

    // After the window has closed, a newly powered drive is announced on its own. A
    // probe cut short by a lost node or a closing link announces nothing.
    if (m_open && !m_discovering && probe.isDrive && !m_nodes[nodeId].lost)
        emit driveDiscovered(probe.result);
}

bool DriveLink::probesPending() const
{
    for (const NodeState &node : m_nodes) {
        // A node we only addressed, never heard, is not being probed.
        if (node.lastHeartbeatMs == 0)
            continue;
        if (!node.probe.deviceDone
            || (node.probe.isDrive && (!node.probe.nameDone || !node.probe.faultDone)))
            return true;
    }
    return false;
}

void DriveLink::onDiscoveryWindowElapsed()
{
    m_windowElapsed = true;
    tryFinishDiscovery();
}

void DriveLink::tryFinishDiscovery()
{
    // A probe that started near the end of the window is allowed to finish, so a
    // drive whose heartbeat came in late is not reported missing. Each probe is
    // bounded by the access timeout, so this adds at most three seconds.
    if (!m_discovering || !m_windowElapsed || probesPending())
        return;
    m_discovering = false;

    QVector<DriveProbe> drives;
    QList<quint8> others;
    for (auto it = m_nodes.constBegin(); it != m_nodes.constEnd(); ++it) {
        if (it->lastHeartbeatMs == 0)
            continue;
        if (it->probe.isDrive)
            drives.append(it->probe.result);
        else
            others.append(it.key());
    }
    std::sort(drives.begin(), drives.end(),
              [](const DriveProbe &a, const DriveProbe &b) { return a.nodeId < b.nodeId; });
    std::sort(others.begin(), others.end());
    emit discoveryFinished(drives, others);
}

void DriveLink::onMaintenanceTick()
{
    const qint64 now = m_clock.elapsed();

    // Drain the telemetry the RX thread buffered since the last tick.
    const QHash<quint8, TelemetryBatch> telemetry = m_bridge->takeTelemetry();
    for (auto it = telemetry.constBegin(); it != telemetry.constEnd(); ++it) {
        if (!it.value().isEmpty())
            emit telemetryReceived(it.key(), it.value());
    }

    const QList<quint8> nodeIds = m_nodes.keys();
    for (quint8 nodeId : nodeIds) {
        auto it = m_nodes.find(nodeId);
        if (it == m_nodes.end())
            continue;  // removed by a slot connected to one of our signals
        NodeState &node = it.value();

        // Heartbeat liveness. The node is kept in the map so a later heartbeat can
        // revive it.
        if (!node.lost && node.lastHeartbeatMs != 0
            && now - node.lastHeartbeatMs > kHeartbeatTimeoutMs) {
            node.lost = true;
            failAllFor(nodeId, tr("The node stopped answering."));
            emit deviceLost(nodeId);
            continue;
        }

        // The oldest request is the first to expire; any others follow on later ticks.
        if (!node.inFlight.isEmpty() && now > node.inFlight.first().deadlineMs) {
            const PendingAccess oldest = node.inFlight.first();
            quarantine(node, oldest.transferId);
            finish(nodeId, oldest.transferId, false, RegisterValue{},
                   tr("The actuator did not answer register '%1' in time.").arg(oldest.name));
            continue;
        }
        pump(nodeId);
    }

    tryFinishDiscovery();
}

// --- register access ------------------------------------------------------------------

int DriveLink::allocateTransferId(NodeState &node)
{
    const qint64 now = m_clock.elapsed();
    for (auto it = node.quarantinedIds.begin(); it != node.quarantinedIds.end();) {
        if (it.value() <= now)
            it = node.quarantinedIds.erase(it);
        else
            ++it;
    }
    // Ids are handed out in order, as a sequential counter would, skipping any that
    // an answer may still arrive under.
    constexpr int kIdCount = 32; // the 5-bit transfer id of Cyphal/CAN
    for (int step = 0; step < kIdCount; ++step) {
        const int id = (node.nextTransferId + step) % kIdCount;
        if (node.quarantinedIds.contains(id))
            continue;
        const bool inFlight = std::any_of(node.inFlight.cbegin(), node.inFlight.cend(),
                                          [id](const PendingAccess &pending) {
                                              return pending.transferId == id;
                                          });
        if (inFlight)
            continue;
        node.nextTransferId = static_cast<quint8>((id + 1) % kIdCount);
        return id;
    }
    return -1;
}

void DriveLink::quarantine(NodeState &node, int transferId)
{
    if (transferId >= 0)
        node.quarantinedIds.insert(transferId, m_clock.elapsed() + kLateAnswerMs);
}

void DriveLink::enqueue(PendingAccess request)
{
    m_nodes[request.nodeId].queue.enqueue(request);
    pump(request.nodeId);
}

void DriveLink::pump(quint8 nodeId)
{
    auto it = m_nodes.find(nodeId);
    if (it == m_nodes.end())
        return;
    NodeState &node = it.value();

    // Reported only once the loop is done: complete() pumps again, and a slot it
    // reaches may close the link underneath `node`.
    QList<QPair<PendingAccess, QString>> failed;

    while (!node.queue.isEmpty() && !node.lost && m_open) {
        // A write goes out alone and holds everything behind it until it is answered,
        // so a batch is applied in order and nothing is read half-way through it.
        const bool writeNext = node.queue.head().isWrite;
        if (!node.inFlight.isEmpty()
            && (writeNext || node.inFlight.last().isWrite
                || node.inFlight.size() >= kMaxReadsInFlight)) {
            break;
        }

        // Transfer ids wrap every 32 requests, which the status poll gets through in
        // under a tenth of a second. An answer carries nothing but its id - not the
        // register's name - so an id is never reused while an answer to it may still
        // arrive; with none free, the queue waits.
        const int transferId = allocateTransferId(node);
        if (transferId < 0)
            break;

        PendingAccess request = node.queue.dequeue();
        request.transferId = transferId;
        // An empty value reads the register; anything else writes it.
        if (!m_bridge->sendAccessRequest(nodeId, request.name,
                                         request.isWrite ? request.value : RegisterValue{},
                                         static_cast<quint8>(transferId))) {
            failed.append({request, tr("Could not send the request.")});
            break;
        }

        request.deadlineMs = m_clock.elapsed() + kAccessTimeoutMs;
        node.inFlight.append(request);
    }

    for (const auto &[request, error] : std::as_const(failed))
        complete(nodeId, request, false, RegisterValue{}, error);
}

void DriveLink::onAccessResponse(quint8 nodeId, int transferId, const RegisterValue &value,
                                 bool writable)
{
    const auto it = m_nodes.find(nodeId);
    if (it == m_nodes.end())
        return;
    const auto match = std::find_if(
            it->inFlight.cbegin(), it->inFlight.cend(),
            [transferId](const PendingAccess &request) { return request.transferId == transferId; });
    if (match == it->inFlight.cend()) {
        // A late answer to a request that already timed out. Its id was kept out of
        // use for exactly this; now that the answer is in, it can be used again.
        it->quarantinedIds.remove(transferId);
        return;
    }

    const PendingAccess request = *match;

    // Two requests can only be told apart by their transfer ids. Should an answer ever
    // be paired with the wrong one anyway, its type gives it away in most cases, and it
    // is dropped instead of being reported as the value of another register.
    // Discovery is left out: it runs before anything else is on the wire, and a
    // firmware that serves device or name differently must not hide the drive.
    const RegisterType expected = registers::expectedType(request.name);
    if (!request.isProbe && !value.isEmpty() && expected != RegisterType::Empty
        && value.type() != expected) {
        finish(nodeId, transferId, false, RegisterValue{},
               tr("The answer for register '%1' is of the wrong type and was ignored.")
                       .arg(request.name));
        return;
    }

    if (request.isWrite) {
        // The firmware echoes the stored value. An empty answer means the write was
        // refused.
        if (value.isEmpty()) {
            finish(nodeId, transferId, false, value,
                   writable ? tr("The actuator did not accept the value.")
                            : tr("Register '%1' is read-only.").arg(request.name));
            return;
        }
        // A switch such as is_on can be answered with its old state when the drive
        // refuses the change (not calibrated, in fault), so the echo is checked.
        if (request.value.type() == RegisterType::Bool && value.toBool() != request.value.toBool()) {
            finish(nodeId, transferId, false, value,
                   tr("The actuator kept '%1' at %2.")
                           .arg(request.name)
                           .arg(value.toBool() ? QStringLiteral("true") : QStringLiteral("false")));
            return;
        }
        finish(nodeId, transferId, true, value, QString());
        return;
    }

    if (value.isEmpty()) {
        finish(nodeId, transferId, false, value,
               tr("Register '%1' is not available on this actuator.").arg(request.name));
        return;
    }
    finish(nodeId, transferId, true, value, QString());
}

void DriveLink::finish(quint8 nodeId, int transferId, bool ok, const RegisterValue &value,
                       const QString &error)
{
    auto it = m_nodes.find(nodeId);
    if (it == m_nodes.end())
        return;
    const auto match = std::find_if(
            it->inFlight.begin(), it->inFlight.end(),
            [transferId](const PendingAccess &request) { return request.transferId == transferId; });
    if (match == it->inFlight.end())
        return;

    const PendingAccess request = *match;
    it->inFlight.erase(match);
    complete(nodeId, request, ok, value, error);
}

void DriveLink::complete(quint8 nodeId, const PendingAccess &request, bool ok,
                         const RegisterValue &value, const QString &error)
{
    if (request.isProbe) {
        finishProbeStep(nodeId, request.name, ok, value);
    } else if (request.isWrite) {
        emit registerWritten(nodeId, request.name, ok, error);
        if (!ok) {
            auto node = m_nodes.find(nodeId);
            if (node != m_nodes.end())
                node->batchFailures[request.batchId]
                        << QStringLiteral("%1 (%2)").arg(request.name, error);
        }
    } else {
        emit registerRead(nodeId, request.name, value, ok, error);
    }

    // A slot may have closed the link, which empties the map.
    auto it = m_nodes.find(nodeId);
    if (it == m_nodes.end())
        return;

    if (request.endsBatch) {
        const QStringList failures = it->batchFailures.take(request.batchId);
        const bool batchOk = failures.isEmpty();
        const QString message = batchOk
                ? QString()
                : tr("These registers were not written: %1")
                          .arg(failures.join(QStringLiteral("; ")));
        emit writeBatchFinished(nodeId, request.batchId, batchOk, message);
    }

    pump(nodeId);
}

void DriveLink::failAllFor(quint8 nodeId, const QString &reason)
{
    auto it = m_nodes.find(nodeId);
    if (it == m_nodes.end())
        return;

    // Taken out first: the signals below may reach slots that touch the queue. The
    // node may be only slow rather than gone, so what was sent may still be answered.
    QQueue<PendingAccess> pending;
    for (const PendingAccess &request : std::as_const(it->inFlight)) {
        quarantine(*it, request.transferId);
        pending.enqueue(request);
    }
    it->inFlight.clear();
    while (!it->queue.isEmpty())
        pending.enqueue(it->queue.dequeue());
    it->batchFailures.clear();

    // A batch's last write is always queued behind its others, so every batch with a
    // write in `pending` is unfinished and is reported failed exactly once.
    QList<int> failedBatches;
    for (const PendingAccess &request : std::as_const(pending)) {
        if (request.isProbe) {
            finishProbeStep(nodeId, request.name, false, RegisterValue{});
        } else if (request.isWrite) {
            emit registerWritten(nodeId, request.name, false, reason);
            if (!failedBatches.contains(request.batchId))
                failedBatches << request.batchId;
        } else {
            emit registerRead(nodeId, request.name, RegisterValue{}, false, reason);
        }
    }

    for (int batchId : std::as_const(failedBatches))
        emit writeBatchFinished(nodeId, batchId, false, reason);
}

bool DriveLink::hasQueuedAccess(quint8 nodeId) const
{
    const auto it = m_nodes.constFind(nodeId);
    return it != m_nodes.constEnd() && !it->queue.isEmpty();
}

void DriveLink::readRegister(quint8 nodeId, const QString &name)
{
    PendingAccess request;
    request.nodeId = nodeId;
    request.name = name;
    enqueue(request);
}

void DriveLink::readRegisters(quint8 nodeId, const QStringList &names)
{
    for (const QString &name : names)
        readRegister(nodeId, name);
}

int DriveLink::writeRegisters(quint8 nodeId, const RegisterWrites &writes)
{
    const int batchId = m_nextBatchId++;

    // A value of another type than the register's, or a real that is not a number, is
    // never sent: the firmware could take the bits for something else entirely. The
    // whole batch is refused, so nothing of it is applied half-way.
    QStringList refused;
    for (const RegisterWrite &write : writes) {
        const RegisterType expected = registers::expectedType(write.first);
        const bool wrongType = expected != RegisterType::Empty && write.second.type() != expected;
        const bool notANumber = write.second.type() == RegisterType::Real32
                && !std::isfinite(write.second.toDouble());
        if (wrongType || notANumber || write.second.isEmpty())
            refused << write.first;
    }
    if (!refused.isEmpty()) {
        const QString message = tr("These values were not sent because they do not fit the "
                                   "register: %1")
                                        .arg(refused.join(QStringLiteral(", ")));
        QTimer::singleShot(0, this, [this, nodeId, batchId, message] {
            emit writeBatchFinished(nodeId, batchId, false, message);
        });
        return batchId;
    }

    if (writes.isEmpty()) {
        // Deferred, so the caller has the id before the answer arrives.
        QTimer::singleShot(0, this, [this, nodeId, batchId] {
            emit writeBatchFinished(nodeId, batchId, true, QString());
        });
        return batchId;
    }

    for (int i = 0; i < writes.size(); ++i) {
        PendingAccess request;
        request.nodeId = nodeId;
        request.name = writes.at(i).first;
        request.value = writes.at(i).second;
        request.isWrite = true;
        request.batchId = batchId;
        request.endsBatch = (i == writes.size() - 1);
        enqueue(request);
    }
    return batchId;
}

void DriveLink::writeRegisterNow(quint8 nodeId, const QString &name, const RegisterValue &value)
{
    if (!m_open)
        return;
    NodeState &node = m_nodes[nodeId];
    // The answer is never looked at, but it must not be taken for another request's.
    int transferId = allocateTransferId(node);
    if (transferId < 0) {
        // Every id is busy; the link is about to close, so this word goes out anyway.
        transferId = node.nextTransferId;
        node.nextTransferId = static_cast<quint8>((transferId + 1) % 32);
    }
    quarantine(node, transferId);
    m_bridge->sendAccessRequest(nodeId, name, value, static_cast<quint8>(transferId));
}

void DriveLink::sendMitCommand(quint8 nodeId, float position, float velocity, float torque,
                               float positionGain, float velocityGain)
{
    m_bridge->sendMit(nodeId, position, velocity, torque, positionGain, velocityGain);
}

bool DriveLink::latestTelemetry(quint8 nodeId, TelemetrySample *sample) const
{
    return m_bridge->latestTelemetry(nodeId, sample);
}

void DriveLink::startTelemetryRecording(quint8 nodeId, int reserve)
{
    m_bridge->startRecording(nodeId, reserve);
}

TelemetryBatch DriveLink::takeTelemetryRecording()
{
    return m_bridge->takeRecording();
}
