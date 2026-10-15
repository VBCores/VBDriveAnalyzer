#ifndef CONTROL_PERFORMANCE_SESSION_H
#define CONTROL_PERFORMANCE_SESSION_H

#include "control/performance.h"
#include "control/register_test_session.h"
#include "control/test_recording.h"
#include "control/trajectory.h"

#include <QDateTime>
#include <QMetaType>
#include <QString>

#include <memory>

class BenchLink;
class DriveLink;
class PerformanceWorker;

/// Everything a finished - or interrupted - stage hands over for analysis and saving.
struct PerfStageRun
{
    PerfStageSpec spec;
    TestSamples samples;
    QDateTime started;
    /// Stopped before the end of the recording, by the user or by a fault.
    bool interrupted = false;
    /// Why the stage was stopped when the user did not ask for it; empty otherwise.
    QString failure;
    /// Set when kt could not be written back after a stall; it holds the value it had
    /// before, so it can be put back by hand.
    QString restoreError;
    /// Set when is_on = false was not confirmed.
    QString disableError;
};

/// One stage of a Performance test, from the first command to the zero one. A test runs
/// its stages as separate sessions, so between them - while the user rebuilds the bench
/// - the MIT command is all zeros and the brake released (REQ-PERF-02). is_on is left
/// as it is: the drive must be on already.
///
/// No-load and Loaded change no register. Stall sets kt to 1.0 so that MIT.torq =
/// current commands that current, and RegisterTestSession puts the original
/// value back on every way out.
///
/// Loaded sets the brake current at the start of each step, during its pause, so the
/// regulator has settled when the shaft starts turning. Losing the brake or the
/// DYN-200 there, or the DYN-200 during a stall, stops the stage: the test measures
/// with them. A shaft that moves away from where the stall began is not locked, and
/// stops it too.
///
/// A stator over its limit pauses the stage for cooling (RegisterTestSession), the
/// brake held at the current of the step it cut short, and that step is recorded again
/// from its start. A step does not begin either while the stator is above the
/// threshold a cooling pause waits for (temporary): the stage pauses the same way and
/// goes on with that step.
class PerformanceSession : public RegisterTestSession
{
    Q_OBJECT

public:
    PerformanceSession(DriveLink *link, BenchLink *bench, QObject *parent = nullptr);
    ~PerformanceSession() override;

    void start(quint8 nodeId, const PerfStageSpec &spec);
    PerfStage stage() const { return m_run.spec.stage; }

signals:
    /// Step `index` (from 0) of `total` has begun; `value` is its brake current in
    /// Loaded, its motor current in Stall, A.
    void stepChanged(int index, int total, double value);
    void setpointsProduced(const TrajectoryBatch &outputs);
    /// The recording ended, completely or not. The drive has been released.
    void finished(const PerfStageRun &run);

protected:
    void startMotion() override;
    void collectSamples() override;
    void emitFinished() override;
    void statusUpdated() override;
    /// is_on is never written: the drive is stopped by zeroing every MIT field.
    bool switchesDrive() const override { return false; }
    bool pausesForCooling() const override { return true; }
    bool pauseMotion() override;

private:
    void onBenchAvailabilityChanged(bool brake, bool sensor);

    /// Joins the worker, if there is one, and adds its rows to the run - only those
    /// before step `keepBefore`.
    void takeWorkerSamples(int keepBefore);

    std::unique_ptr<PerformanceWorker> m_worker;
    PerfStageRun m_run;
    /// The step the next worker starts with.
    int m_resumeStep = 0;
    /// Where the stall is locked, rad, for the worker that goes on after a pause.
    double m_lockedPosition = TestSample::kNaN;
};

Q_DECLARE_METATYPE(PerfStageRun)

#endif // CONTROL_PERFORMANCE_SESSION_H
