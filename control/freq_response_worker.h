#ifndef CONTROL_FREQ_RESPONSE_WORKER_H
#define CONTROL_FREQ_RESPONSE_WORKER_H

#include "control/freq_response.h"
#include "control/trajectory.h"

#include <QMutex>
#include <QObject>
#include <QThread>

#include <atomic>
#include <vector>

class DriveLink;

/// Runs a Frequency Response sweep on its own thread: for every frequency, half a
/// second of zero set-point and twelve periods of the sine, one MIT command and one
/// recorded row per millisecond, the way freq_response.py loops.
///
/// Timing follows TrajRespWorker: a steady-clock deadline, missed slots dropped rather
/// than caught up, the reference taken at the measured instant. Each step records the
/// full State stream beside its rows and aligns it to them when the step ends
/// (test_recording::fillState()). The step is then analysed on this thread, which
/// takes a few milliseconds while the drive holds a zero reference with the gains of
/// the test, and the next step starts from that zero.
///
/// The sweep ends by itself after the last frequency and completed() is emitted; the
/// owner then calls stop() to join the thread and takeSteps() to collect the data. The
/// owner must stop the worker before the link closes.
class FreqRespWorker : public QObject
{
    Q_OBJECT

public:
    static constexpr int kRateHz = 1000;

    /// No parent: it moves itself to its thread.
    FreqRespWorker(quint8 nodeId, DriveLink *link, const FreqRespSpec &spec);
    ~FreqRespWorker() override;

    void start();
    /// Blocks until the thread has finished, so no command can follow it.
    void stop();

    /// The latest 50 Hz status readings, held on the 1 kHz grid until the next ones
    /// arrive. Callable from any thread. NaN leaves a value unknown.
    void setStatus(double temperatureC, double busVoltage);

    /// Every step recorded so far, a step cut short by stop() last and marked partial.
    /// Only valid once stop() has returned.
    std::vector<FreqRespStep> takeSteps();

signals:
    /// Every command sent since the previous report, about 100 times a second.
    void setpointsProduced(const TrajectoryBatch &outputs);
    /// Step `index` (from 0) at `frequency` has begun.
    void stepStarted(int index, double frequency);
    /// Step `index` has been recorded and analysed.
    void stepFinished(int index, const FreqRespPoint &point);
    /// The last step has finished.
    void completed();

private slots:
    void run();

private:
    /// Records one step; false when stop() cut it short.
    bool runStep(int index, double frequency);
    void sendHold();

    quint8 m_nodeId;
    DriveLink *m_link;
    FreqRespSpec m_spec;

    QThread m_thread;
    std::atomic_bool m_stopRequested{false};

    mutable QMutex m_statusMutex;
    double m_temperature = TestSample::kNaN;
    double m_busVoltage = TestSample::kNaN;

    /// Written by the worker thread only; read once it has been joined.
    std::vector<FreqRespStep> m_steps;
};

#endif // CONTROL_FREQ_RESPONSE_WORKER_H
