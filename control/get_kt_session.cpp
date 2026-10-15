#include "control/get_kt_session.h"

#include "control/get_kt_worker.h"
#include "core/drive_registers.h"
#include "transport/bench_link.h"

#include <algorithm>
#include <iterator>

GetKtSession::GetKtSession(DriveLink *link, BenchLink *bench, QObject *parent)
    : RegisterTestSession(link, bench, parent)
{
    connect(m_bench, &BenchLink::availabilityChanged, this,
            &GetKtSession::onBenchAvailabilityChanged);
}

GetKtSession::~GetKtSession()
{
    // Only the thread is stopped here: the link may already be gone during shutdown.
    // MainWindow stops a running session properly before the window closes.
    if (m_worker)
        m_worker->stop();
}

void GetKtSession::start(quint8 nodeId, const GetKtSpec &spec)
{
    if (isActive())
        return;
    m_run = GetKtRun{};
    m_run.spec = spec;
    m_resumeStep = 0;
    startSession(nodeId, {{QString::fromLatin1(registers::kTorqueConstant), GetKtSpec::kRunKt}});
}

void GetKtSession::statusUpdated()
{
    if (m_worker)
        m_worker->setStatus(m_temperature, m_busVoltage, m_busCurrent);
}

void GetKtSession::onBenchAvailabilityChanged(bool brake, bool sensor)
{
    Q_UNUSED(brake);
    if (!sensor && (state() == State::Preparing || isRunPhase()))
        abort(tr("The torque sensor stopped sending, and the test cannot measure without it."));
}

void GetKtSession::startMotion()
{
    m_worker = std::make_unique<GetKtWorker>(m_nodeId, m_link, m_bench, m_run.spec,
                                             m_resumeStep, coolDownTemperature());
    m_worker->setStatus(m_temperature, m_busVoltage, m_busCurrent);
    // Queued signals from a worker already stopped may still arrive; the state checks
    // below drop them.
    connect(m_worker.get(), &GetKtWorker::setpointsProduced, this,
            [this](const TrajectoryBatch &outputs) {
                if (state() == State::Running)
                    emit setpointsProduced(outputs);
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &GetKtWorker::stepStarted, this,
            [this](int index) {
                if (state() == State::Running && index < m_run.spec.stepCount()) {
                    emit stepChanged(index, m_run.spec.stepCount(),
                                     m_run.spec.currents[static_cast<size_t>(index)]);
                }
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &GetKtWorker::coolingNeeded, this,
            [this] {
                if (state() == State::Running)
                    pauseForCooling();
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &GetKtWorker::completed, this,
            [this] {
                if (state() == State::Running)
                    finish(true, QString());
            },
            Qt::QueuedConnection);

    setRunning();
    m_worker->start();
}

void GetKtSession::collectSamples()
{
    takeWorkerSamples(m_run.spec.stepCount());
}

bool GetKtSession::pauseMotion()
{
    if (!m_worker)
        return false;
    m_worker->stop();
    m_resumeStep = m_worker->nextStep();
    // The step the pause cut short is recorded again from its start.
    takeWorkerSamples(m_resumeStep);
    return m_resumeStep < m_run.spec.stepCount();
}

void GetKtSession::takeWorkerSamples(int keepBefore)
{
    if (!m_worker)
        return;
    // Joins the thread, so no command can follow a zero one sent after this.
    m_worker->stop();
    TestSamples samples = m_worker->takeSamples();
    m_worker.reset();
    if (keepBefore < m_run.spec.stepCount()) {
        const double end = keepBefore * GetKtSpec::stepDuration();
        samples.erase(std::find_if(samples.begin(), samples.end(),
                                   [end](const TestSample &s) { return s.t >= end; }),
                      samples.end());
    }
    // The rows recorded before a cooling pause are already there, on the same time
    // axis.
    m_run.samples.insert(m_run.samples.end(), std::make_move_iterator(samples.begin()),
                         std::make_move_iterator(samples.end()));
}

void GetKtSession::emitFinished()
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
