#include "control/torque_deviation_session.h"

#include "control/torque_deviation_worker.h"
#include "transport/bench_link.h"

#include <algorithm>
#include <iterator>

TorqueDevSession::TorqueDevSession(DriveLink *link, BenchLink *bench, QObject *parent)
    : RegisterTestSession(link, bench, parent)
{
    connect(m_bench, &BenchLink::availabilityChanged, this,
            &TorqueDevSession::onBenchAvailabilityChanged);
}

TorqueDevSession::~TorqueDevSession()
{
    // Only the thread is stopped here: the link may already be gone during shutdown.
    // MainWindow stops a running session properly before the window closes.
    if (m_worker)
        m_worker->stop();
}

void TorqueDevSession::start(quint8 nodeId, const TorqueDevSpec &spec)
{
    if (isActive())
        return;
    m_run = TorqueDevRun{};
    m_run.spec = spec;
    m_resumeStep = 0;
    startSession(nodeId, {});
}

void TorqueDevSession::statusUpdated()
{
    if (m_worker)
        m_worker->setStatus(m_temperature, m_busVoltage, m_busCurrent);
}

void TorqueDevSession::onBenchAvailabilityChanged(bool brake, bool sensor)
{
    Q_UNUSED(brake);
    if (!sensor && (state() == State::Preparing || isRunPhase()))
        abort(tr("The torque sensor stopped sending, and the test cannot measure without it."));
}

void TorqueDevSession::startMotion()
{
    m_worker = std::make_unique<TorqueDevWorker>(m_nodeId, m_link, m_bench, m_run.spec,
                                             m_resumeStep, coolDownTemperature());
    m_worker->setStatus(m_temperature, m_busVoltage, m_busCurrent);
    // Queued signals from a worker already stopped may still arrive; the state checks
    // below drop them.
    connect(m_worker.get(), &TorqueDevWorker::setpointsProduced, this,
            [this](const TrajectoryBatch &outputs) {
                if (state() == State::Running)
                    emit setpointsProduced(outputs);
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &TorqueDevWorker::stepStarted, this,
            [this](int index) {
                if (state() == State::Running && index < m_run.spec.stepCount()) {
                    emit stepChanged(index, m_run.spec.stepCount(),
                                     m_run.spec.torques[static_cast<size_t>(index)]);
                }
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &TorqueDevWorker::coolingNeeded, this,
            [this] {
                if (state() == State::Running)
                    pauseForCooling();
            },
            Qt::QueuedConnection);
    connect(m_worker.get(), &TorqueDevWorker::completed, this,
            [this] {
                if (state() == State::Running)
                    finish(true, QString());
            },
            Qt::QueuedConnection);

    setRunning();
    m_worker->start();
}

void TorqueDevSession::collectSamples()
{
    takeWorkerSamples(m_run.spec.stepCount());
}

bool TorqueDevSession::pauseMotion()
{
    if (!m_worker)
        return false;
    m_worker->stop();
    m_resumeStep = m_worker->nextStep();
    // The step the pause cut short is recorded again from its start.
    takeWorkerSamples(m_resumeStep);
    return m_resumeStep < m_run.spec.stepCount();
}

void TorqueDevSession::takeWorkerSamples(int keepBefore)
{
    if (!m_worker)
        return;
    // Joins the thread, so no command can follow a zero one sent after this.
    m_worker->stop();
    TestSamples samples = m_worker->takeSamples();
    m_worker.reset();
    if (keepBefore < m_run.spec.stepCount()) {
        const double end = keepBefore * TorqueDevSpec::stepDuration();
        samples.erase(std::find_if(samples.begin(), samples.end(),
                                   [end](const TestSample &s) { return s.t >= end; }),
                      samples.end());
    }
    // The rows recorded before a cooling pause are already there, on the same time
    // axis.
    m_run.samples.insert(m_run.samples.end(), std::make_move_iterator(samples.begin()),
                         std::make_move_iterator(samples.end()));
}

void TorqueDevSession::emitFinished()
{
    m_run.nodeId = m_nodeId;
    m_run.started = m_started;
    m_run.interrupted = m_interrupted;
    m_run.failure = m_failure;
    m_run.disableError = m_disableError;
    emit finished(m_run);
}
