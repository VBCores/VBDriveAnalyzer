#include "control/traj_response_session.h"

#include "control/traj_response_worker.h"
#include "core/drive_registers.h"
#include "transport/bench_link.h"

TrajRespSession::TrajRespSession(DriveLink *link, BenchLink *bench, QObject *parent)
    : RegisterTestSession(link, bench, parent)
{
}

TrajRespSession::~TrajRespSession()
{
    // Only the thread is stopped here: the link may already be gone during shutdown.
    // MainWindow stops a running session properly before the window closes.
    if (m_worker)
        m_worker->stop();
}

void TrajRespSession::start(quint8 nodeId, const TrajRespSpec &spec,
                            const TrajRespRegisters &values)
{
    if (isActive())
        return;
    m_run = TrajRespRun{};
    m_run.spec = spec;
    m_run.registers = values;
    startSession(nodeId, {{QString::fromLatin1(registers::kTorqueConstant), values.kt},
                          {QString::fromLatin1(registers::kCurrentKp), values.iKp},
                          {QString::fromLatin1(registers::kCurrentKi), values.iKi},
                          {QString::fromLatin1(registers::kCurrentKd), values.iKd}});
}

void TrajRespSession::statusUpdated()
{
    if (m_worker)
        m_worker->setStatus(m_temperature, m_busVoltage, m_busCurrent);
}

void TrajRespSession::startMotion()
{
    m_worker = std::make_unique<TrajRespWorker>(m_nodeId, m_link, m_bench, m_run.spec);
    m_sensorAtStart = m_bench->sensorAvailable();
    m_worker->setStatus(m_temperature, m_busVoltage, m_busCurrent);
    // Queued signals from a worker already stopped may still arrive; the state checks
    // below drop them.
    connect(m_worker.get(), &TrajRespWorker::setpointsProduced, this,
            [this](const TrajectoryBatch &outputs) {
                if (state() == State::Running)
                    emit setpointsProduced(outputs);
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &TrajRespWorker::progress, this,
            [this](int done) {
                if (state() == State::Running)
                    emit progressChanged(done, m_run.spec.nPeriods);
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &TrajRespWorker::completed, this,
            [this] {
                if (state() == State::Running)
                    finish(true, QString());
            },
            Qt::QueuedConnection);

    setRunning();
    emit progressChanged(0, m_run.spec.nPeriods);
    m_worker->start();
}

void TrajRespSession::collectSamples()
{
    if (!m_worker)
        return;
    // Joins the thread, so no command can follow a zero one sent after this.
    m_worker->stop();
    m_run.samples = m_worker->takeSamples();
    const bool benchComplete = m_worker->benchComplete();
    m_worker.reset();

    // The run goes on without the DYN-200: its torque is a reading beside the test,
    // not something the test steers by. A sensor that was missing from the start was
    // agreed to before Run Test, so only one lost on the way is reported.
    if (!benchComplete && m_sensorAtStart && !m_run.samples.empty()) {
        m_run.benchWarning = tr("The torque sensor stopped sending during the test, so "
                                "torque_dyno has gaps.");
    }
}

void TrajRespSession::emitFinished()
{
    m_run.nodeId = m_nodeId;
    m_run.started = m_started;
    m_run.ktRegister = originalValue(registers::kTorqueConstant);
    m_run.interrupted = m_interrupted;
    m_run.failure = m_failure;
    m_run.restoreError = m_restoreError;
    m_run.disableError = m_disableError;
    emit finished(m_run);
}
