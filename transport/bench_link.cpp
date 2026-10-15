#include "transport/bench_link.h"

#include "transport/can_interface_list.h"
#include "transport/cyphal_bridge.h"
#include "transport/drive_link.h"

#include <cyphal/allocators/sys/sys_allocator.h>
#include <cyphal/cyphal.h>
#include <cyphal/providers/LinuxCAN.h>

#include <uavcan/node/Heartbeat_1_0.hpp>
#include <uavcan/primitive/scalar/Real32_1_0.hpp>

#include <QMutexLocker>
#include <QSignalBlocker>

#include <algorithm>
#include <chrono>
#include <cmath>

namespace {

using Heartbeat = uavcan_node_Heartbeat_1_0;
using Real32 = uavcan_primitive_scalar_Real32_1_0;

constexpr quint16 kHeartbeatPort = CyphalBridge::kHeartbeatPort;
constexpr std::uint64_t kQueueLength = 64;
/// Cap on readings buffered for the GUI, so a stalled GUI cannot grow it without bound.
constexpr int kMaxBufferedSamples = 4000;
constexpr int kTickMs = 20;
/// A held brake current is sent again this often.
constexpr int kBrakeRepeatMs = 100;
/// 0 A is sent this many more times after the first, kBrakeRepeatMs apart.
constexpr int kZeroRepeats = 2;
constexpr int kOwnHeartbeatIntervalMs = 1000;

QString healthName(int health)
{
    switch (health) {
    case uavcan_node_Health_1_0_CAUTION:
        return QStringLiteral("CAUTION");
    case uavcan_node_Health_1_0_WARNING:
        return QStringLiteral("WARNING");
    default:
        return QString::number(health);
    }
}

} // namespace

BenchLink::BenchLink(QObject *parent)
    : QObject(parent)
{
    m_tickTimer.setInterval(kTickMs);
    connect(&m_tickTimer, &QTimer::timeout, this, &BenchLink::onTick);

    m_brakeTimer.setInterval(kBrakeRepeatMs);
    connect(&m_brakeTimer, &QTimer::timeout, this, [this] {
        if (m_brakeCurrent > 0.0) {
            publishBrake(brakeCommand(m_brakeCurrent));
            return;
        }
        if (m_zeroRepeats > 0) {
            --m_zeroRepeats;
            publishBrake(0.0);
        }
        if (m_zeroRepeats <= 0)
            m_brakeTimer.stop();
    });

    m_heartbeatTimer.setInterval(kOwnHeartbeatIntervalMs);
    connect(&m_heartbeatTimer, &QTimer::timeout, this, &BenchLink::publishHeartbeat);
}

BenchLink::~BenchLink()
{
    // Destruction is not a user action, so nobody is told the devices went away.
    const QSignalBlocker blocker(this);
    close();
}

qint64 BenchLink::nowUs()
{
    return std::chrono::duration_cast<std::chrono::microseconds>(
                   std::chrono::steady_clock::now().time_since_epoch())
            .count();
}

bool BenchLink::open(const QString &interfaceName, quint8 localNodeId, const BenchPorts &ports,
                     bool publishHeartbeat)
{
    close();
    m_interfaceName = interfaceName;
    m_openError.clear();
    m_ports = ports;
    m_publishHeartbeat = publishHeartbeat;

    if (interfaceName.isEmpty()) {
        m_openError = tr("No CAN interface is selected for the testbench board.");
        return false;
    }
    // LinuxCAN cannot report a usable error for a missing, down or classic-CAN
    // interface, so the selection is validated before the socket is opened.
    const CanInterfaceInfo info = CanInterfaceList::describe(interfaceName);
    if (!info.usable()) {
        m_openError = info.problem();
        return false;
    }

    m_lastHeartbeatUs.store(0);
    m_lastTorqueUs.store(0);
    m_health.store(0);
    {
        QMutexLocker locker(&m_mutex);
        m_buffer.clear();
        m_lastVelocity = 0.0;
        m_recording = false;
        m_recordingBuffer.clear();
    }
    m_brakeTransferId = 0;
    m_heartbeatTransferId = 0;
    m_uptimeSeconds = 0;
    m_faultReported = false;
    m_faultReason.clear();

    // The error handler is called from deep inside the CAN loop; a GUI must survive a
    // malformed frame, so it only reports.
    UtilityConfig config(_micros_64, [this] {
        emit linkError(tr("The Cyphal stack of the testbench bus reported an internal error."));
    });

    try {
        m_interface = CyphalInterface::create_heap<LinuxCAN, SystemAllocator>(
                localNodeId, interfaceName.toStdString(), kQueueLength, config);
    } catch (const std::exception &e) {
        m_interface.reset();
        m_openError = QString::fromUtf8(e.what());
        return false;
    }
    if (!m_interface || !LinuxCAN::last_construction_ok()) {
        m_interface.reset();
        const std::string &reason = LinuxCAN::last_construction_error();
        m_openError = reason.empty() ? tr("Could not open CAN interface %1.").arg(interfaceName)
                                     : QString::fromStdString(reason);
        return false;
    }

    subscribeAll();
    m_interface->start_threads();
    m_tickTimer.start();
    if (m_publishHeartbeat)
        m_heartbeatTimer.start();
    return true;
}

void BenchLink::close()
{
    if (m_interface) {
        // The last word to the brake, while the bus is still there.
        if (m_brakeEverApplied || m_brakeCurrent > 0.0)
            publishBrake(0.0);
        m_interface.reset();
    }
    m_brakeCurrent = 0.0;
    m_zeroRepeats = 0;
    m_brakeEverApplied = false;
    m_brakeTimer.stop();
    m_tickTimer.stop();
    m_heartbeatTimer.stop();
    {
        QMutexLocker locker(&m_mutex);
        m_buffer.clear();
    }
    m_faultReported = false;
    m_faultReason.clear();
    if (m_brakeAvailable || m_sensorAvailable) {
        m_brakeAvailable = false;
        m_sensorAvailable = false;
        emit availabilityChanged(false, false);
    }
}

void BenchLink::setScales(double torqueScale, double velocityScale)
{
    m_torqueScale.store(torqueScale);
    m_velocityScale.store(velocityScale);
}

void BenchLink::setTorqueLimit(double limit)
{
    m_torqueLimit.store(limit);
}

void BenchLink::subscribeAll()
{
    const CanardNodeID boardId = m_ports.nodeId;

    m_interface->subscribe(kHeartbeatPort,
                           [this, boardId](const Heartbeat &heartbeat, CanardRxTransfer *transfer) {
                               if (transfer->metadata.remote_node_id != boardId)
                                   return;
                               m_health.store(static_cast<int>(heartbeat.health.value));
                               m_lastHeartbeatUs.store(nowUs());
                           });

    m_interface->subscribe(m_ports.velocitySubject,
                           [this, boardId](const Real32 &message, CanardRxTransfer *transfer) {
                               if (transfer->metadata.remote_node_id != boardId)
                                   return;
                               const double velocity =
                                       static_cast<double>(message.value) * m_velocityScale.load();
                               QMutexLocker locker(&m_mutex);
                               m_lastVelocity = velocity;
                           });

    // A torque reading makes a sample, carrying the newest velocity along: the two
    // come in pairs from the board, and the torque is what the tests record.
    m_interface->subscribe(m_ports.torqueSubject,
                           [this, boardId](const Real32 &message, CanardRxTransfer *transfer) {
                               if (transfer->metadata.remote_node_id != boardId)
                                   return;
                               BenchSample sample;
                               sample.t_us = nowUs();
                               sample.torque =
                                       static_cast<double>(message.value) * m_torqueScale.load();
                               m_lastTorqueUs.store(sample.t_us);
                               // Now and then the board relays a failed read as 0xFFFF
                               // (±655.35 N*m). Such a reading is dropped rather than
                               // clipped: the recording and the plots interpolate over
                               // the gap, while a clipped one would still be a spike.
                               if (std::abs(sample.torque) > m_torqueLimit.load())
                                   return;

                               QMutexLocker locker(&m_mutex);
                               sample.velocity = m_lastVelocity;
                               if (m_buffer.size() >= kMaxBufferedSamples)
                                   m_buffer.remove(0, m_buffer.size() - kMaxBufferedSamples + 1);
                               m_buffer.push_back(sample);
                               if (m_recording)
                                   m_recordingBuffer.push_back(sample);
                           });
}

void BenchLink::onTick()
{
    BenchBatch drained;
    {
        QMutexLocker locker(&m_mutex);
        drained.swap(m_buffer);
    }
    if (!drained.isEmpty())
        emit samplesReceived(drained);

    const qint64 now = nowUs();
    const qint64 heartbeat = m_lastHeartbeatUs.load();
    const qint64 torque = m_lastTorqueUs.load();
    const bool brake = heartbeat != 0
            && now - heartbeat <= qint64(DriveLink::kHeartbeatTimeoutMs) * 1000;
    const bool sensor = brake && torque != 0 && now - torque <= qint64(kDataTimeoutMs) * 1000;

    if (brake != m_brakeAvailable || sensor != m_sensorAvailable) {
        m_brakeAvailable = brake;
        m_sensorAvailable = sensor;
        emit availabilityChanged(brake, sensor);
    }

    // CAUTION and WARNING are the levels at which a Cyphal node reports it is failing.
    const int health = m_health.load();
    const bool fault = brake && health >= uavcan_node_Health_1_0_CAUTION;
    if (fault && !m_faultReported) {
        m_faultReported = true;
        m_faultReason = tr("The testbench board (node %1) reports health %2.")
                                .arg(m_ports.nodeId)
                                .arg(healthName(health));
        emit boardFault(m_faultReason);
    } else if (!fault) {
        m_faultReported = false;
        m_faultReason.clear();
    }
}

QString BenchLink::missingReason() const
{
    if (!isOpen()) {
        return m_openError.isEmpty() ? tr("The testbench board is not connected.") : m_openError;
    }
    if (!m_brakeAvailable) {
        return tr("No heartbeat from the testbench board (node %1) on %2.")
                .arg(m_ports.nodeId)
                .arg(m_interfaceName);
    }
    if (!m_sensorAvailable) {
        return tr("The testbench board sends no torque readings (subject %1).")
                .arg(m_ports.torqueSubject);
    }
    return QString();
}

// --- brake ------------------------------------------------------------------------

void BenchLink::setBrakeCurrent(double amps)
{
    if (!std::isfinite(amps))
        amps = 0.0;
    amps = std::clamp(amps, 0.0, kMaxBrakeCurrent);
    if (amps <= 0.0) {
        releaseBrake();
        return;
    }
    m_brakeCurrent = amps;
    m_zeroRepeats = 0;
    m_brakeEverApplied = true;
    publishBrake(brakeCommand(amps));
    m_brakeTimer.start();
}

void BenchLink::releaseBrake()
{
    m_brakeCurrent = 0.0;
    if (!isOpen()) {
        m_brakeTimer.stop();
        return;
    }
    publishBrake(0.0);
    m_zeroRepeats = kZeroRepeats;
    m_brakeTimer.start();
}

void BenchLink::setBrakeConversion(double offset, double divisor)
{
    m_brakeOffset = std::isfinite(offset) ? offset : 0.0;
    // ConfigManager already keeps the divisor positive; a bad one sends nothing wild.
    m_brakeDivisor = std::isfinite(divisor) && divisor > 0.0 ? divisor : 1.0;
}

double BenchLink::brakeCommand(double amps) const
{
    return (amps + m_brakeOffset) / m_brakeDivisor;
}

void BenchLink::publishBrake(double value)
{
    if (!m_interface)
        return;
    Real32 command{};
    command.value = static_cast<float>(value);
    CanardTransferID transferId = m_brakeTransferId;
    m_interface->send_msg(&command, static_cast<CanardPortID>(m_ports.brakeSubject), &transferId);
    m_brakeTransferId = transferId;
}

void BenchLink::publishHeartbeat()
{
    if (!m_interface)
        return;
    Heartbeat heartbeat{};
    heartbeat.uptime = m_uptimeSeconds++;
    heartbeat.health.value = uavcan_node_Health_1_0_NOMINAL;
    heartbeat.mode.value = uavcan_node_Mode_1_0_OPERATIONAL;
    CanardTransferID transferId = m_heartbeatTransferId;
    m_interface->send_msg(&heartbeat, kHeartbeatPort, &transferId);
    m_heartbeatTransferId = transferId;
}

// --- readings ---------------------------------------------------------------------

void BenchLink::startRecording(int reserve)
{
    BenchBatch recording;
    recording.reserve(qMax(0, reserve));
    QMutexLocker locker(&m_mutex);
    m_recordingBuffer.swap(recording);
    m_recording = true;
}

BenchBatch BenchLink::takeRecording()
{
    BenchBatch recording;
    QMutexLocker locker(&m_mutex);
    m_recording = false;
    recording.swap(m_recordingBuffer);
    return recording;
}
