#ifndef CONTROL_TORQUE_DEVIATION_SESSION_H
#define CONTROL_TORQUE_DEVIATION_SESSION_H

#include "control/register_test_session.h"
#include "control/test_recording.h"
#include "control/torque_deviation.h"
#include "control/trajectory.h"

#include <QDateTime>
#include <QMetaType>
#include <QString>

#include <memory>

class BenchLink;
class DriveLink;
class TorqueDevWorker;

/// Everything a finished - or interrupted - run hands over for analysis and saving.
struct TorqueDevRun
{
    TorqueDevSpec spec;
    TestSamples samples;
    quint8 nodeId = 0;
    QDateTime started;
    /// Stopped before the end of the recording, by the user or by a fault.
    bool interrupted = false;
    /// Why the run was stopped when the user did not ask for it; empty otherwise.
    QString failure;
    /// Set when is_on = false was not confirmed.
    QString disableError;
};

/// One Torque Deviation run, from Run Test to the drive being switched off again.
///
/// No register is changed: the torque is commanded with the kt the drive holds. The
/// brake is left alone: the shaft is held by the user.
///
/// The DYN-200 torque is what the test measures, so the run is stopped when the
/// torque sensor goes away.
///
/// A stator over its limit pauses the run for cooling (RegisterTestSession), and the
/// step it cut short is recorded again from its start. A step does not begin either
/// while the stator is above the threshold a cooling pause waits for: the run pauses
/// the same way and goes on with that step.
class TorqueDevSession : public RegisterTestSession
{
    Q_OBJECT

public:
    TorqueDevSession(DriveLink *link, BenchLink *bench, QObject *parent = nullptr);
    ~TorqueDevSession() override;

    void start(quint8 nodeId, const TorqueDevSpec &spec);

signals:
    /// Step `index` (from 0) of `total`, at `torque` N*m, has begun.
    void stepChanged(int index, int total, double torque);
    void setpointsProduced(const TrajectoryBatch &outputs);
    /// The recording ended, completely or not. The drive has been released.
    void finished(const TorqueDevRun &run);

protected:
    void startMotion() override;
    void collectSamples() override;
    void emitFinished() override;
    void statusUpdated() override;
    bool pausesForCooling() const override { return true; }
    bool pauseMotion() override;

private:
    void onBenchAvailabilityChanged(bool brake, bool sensor);

    /// Joins the worker, if there is one, and adds its rows to the run - only those
    /// before step `keepBefore`.
    void takeWorkerSamples(int keepBefore);

    std::unique_ptr<TorqueDevWorker> m_worker;
    TorqueDevRun m_run;
    /// The step the next worker starts with.
    int m_resumeStep = 0;
};

Q_DECLARE_METATYPE(TorqueDevRun)

#endif // CONTROL_TORQUE_DEVIATION_SESSION_H
