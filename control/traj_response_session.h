#ifndef CONTROL_TRAJ_RESPONSE_SESSION_H
#define CONTROL_TRAJ_RESPONSE_SESSION_H

#include "app_types.h"
#include "control/register_test_session.h"
#include "control/traj_response.h"
#include "control/trajectory.h"

#include <QDateTime>
#include <QMetaType>
#include <QString>

#include <memory>

class BenchLink;
class DriveLink;
class TrajRespWorker;

/// Everything a finished - or interrupted - run hands over for analysis and saving.
struct TrajRespRun
{
    TrajRespSpec spec;
    TrajRespRegisters registers; ///< what the run was asked to apply
    TrajRespSamples samples;
    quint8 nodeId = 0;
    QDateTime started;
    /// kt as it was in the drive before the run replaced it.
    double ktRegister = TrajRespSample::kNaN;
    /// Stopped before the end of the recording, by the user or by a fault.
    bool interrupted = false;
    /// Why the run was stopped when the user did not ask for it; empty otherwise.
    QString failure;
    /// Set when the original registers could not be written back; it lists the
    /// values they had before the run, so they can be put back by hand.
    QString restoreError;
    /// Set when is_on = false was not confirmed.
    QString disableError;
    /// Set when torque_dyno has gaps: the torque sensor stopped sending during the run.
    QString benchWarning;
};

/// One Trajectory Response run, from Run Test to the drive being switched off again.
///
/// Before enabling the drive the run reads kt, kp, ki and kd, keeps them for the
/// restore and writes the values from the panel that differ; RegisterTestSession
/// takes care of that and of the finishing sequence.
class TrajRespSession : public RegisterTestSession
{
    Q_OBJECT

public:
    TrajRespSession(DriveLink *link, BenchLink *bench, QObject *parent = nullptr);
    ~TrajRespSession() override;

    void start(quint8 nodeId, const TrajRespSpec &spec, const TrajRespRegisters &registers);

signals:
    void progressChanged(int completedPeriods, int totalPeriods);
    void setpointsProduced(const TrajectoryBatch &outputs);
    /// The recording ended, completely or not. The drive has been released.
    void finished(const TrajRespRun &run);

protected:
    void startMotion() override;
    void collectSamples() override;
    void emitFinished() override;
    void statusUpdated() override;

private:
    std::unique_ptr<TrajRespWorker> m_worker;
    /// The torque sensor was sending when the recording started.
    bool m_sensorAtStart = false;
    TrajRespRun m_run;
};

Q_DECLARE_METATYPE(TrajRespRun)

#endif // CONTROL_TRAJ_RESPONSE_SESSION_H
