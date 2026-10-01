#include "control/performance_session.h"

#include "control/performance_worker.h"
#include "core/drive_registers.h"
#include "transport/bench_link.h"

PerformanceSession::PerformanceSession(DriveLink *link, BenchLink *bench, QObject *parent)
    : RegisterTestSession(link, bench, parent)
{
    connect(m_bench, &BenchLink::availabilityChanged, this,
            &PerformanceSession::onBenchAvailabilityChanged);
}

PerformanceSession::~PerformanceSession()
{
    // Only the thread is stopped here: the link may already be gone during shutdown.
    // MainWindow stops a running session properly before the window closes.
    if (m_worker)
        m_worker->stop();
}

void PerformanceSession::start(quint8 nodeId, const PerfStageSpec &spec)
{
    if (isActive())
        return;
    m_run = PerfStageRun{};
    m_run.spec = spec;
    QVector<RegisterTarget> targets;
    if (spec.stage == PerfStage::Stall)
        targets.append({QString::fromLatin1(registers::kTorqueConstant), PerfStageSpec::kStallKt});
    startSession(nodeId, targets);
}

void PerformanceSession::statusUpdated()
{
    if (m_worker)
        m_worker->setStatus(m_temperature, m_busVoltage);
}

void PerformanceSession::onBenchAvailabilityChanged(bool brake, bool sensor)
{
    if (state() != State::Preparing && state() != State::Running)
        return;
    const PerfStage stage = m_run.spec.stage;
    if (stage == PerfStage::Loaded && !brake) {
        abort(tr("The testbench board stopped answering, so the brake can be neither set "
                 "nor released."));
    } else if (stage != PerfStage::NoLoad && !sensor) {
        abort(tr("The torque sensor stopped sending, and the test cannot measure without it."));
    }
}

void PerformanceSession::startMotion()
{
    m_worker = std::make_unique<PerformanceWorker>(m_nodeId, m_link, m_bench, m_run.spec);
    m_worker->setStatus(m_temperature, m_busVoltage);
    // Queued signals from a worker already stopped may still arrive; the state checks
    // below drop them.
    connect(m_worker.get(), &PerformanceWorker::setpointsProduced, this,
            [this](const TrajectoryBatch &outputs) {
                if (state() == State::Running)
                    emit setpointsProduced(outputs);
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &PerformanceWorker::stepStarted, this,
            [this](int index) {
                const PerfStageSpec &spec = m_run.spec;
                if (state() != State::Running || index >= spec.stepCount())
                    return;
                if (spec.stage == PerfStage::Loaded)
                    m_bench->setBrakeCurrent(performance::brakeCurrent(spec, index));
                emit stepChanged(index, spec.stepCount(), performance::stepValue(spec, index));
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &PerformanceWorker::shaftMoved, this,
            [this](double displacement) {
                if (state() == State::Running) {
                    abort(tr("The shaft moved by %1 rad during the stall: it is not locked.")
                                  .arg(displacement, 0, 'f', 3));
                }
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &PerformanceWorker::completed, this,
            [this] {
                if (state() == State::Running)
                    finish(true, QString());
            },
            Qt::QueuedConnection);

    setRunning();
    m_worker->start();
}

void PerformanceSession::collectSamples()
{
    if (!m_worker)
        return;
    // Joins the thread, so no command can follow a zero one sent after this.
    m_worker->stop();
    m_run.samples = m_worker->takeSamples();
    m_worker.reset();
}

void PerformanceSession::emitFinished()
{
    m_run.started = m_started;
    m_run.interrupted = m_interrupted;
    m_run.failure = m_failure;
    m_run.restoreError = m_restoreError;
    m_run.disableError = m_disableError;
    emit finished(m_run);
}
