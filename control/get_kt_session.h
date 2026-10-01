#ifndef CONTROL_GET_KT_SESSION_H
#define CONTROL_GET_KT_SESSION_H

#include "control/get_kt.h"
#include "control/register_test_session.h"
#include "control/test_recording.h"
#include "control/trajectory.h"

#include <QDateTime>
#include <QMetaType>
#include <QString>

#include <memory>

class BenchLink;
class DriveLink;
class GetKtWorker;

/// Everything a finished - or interrupted - run hands over for analysis and saving.
struct GetKtRun
{
    GetKtSpec spec;
    TestSamples samples;
    quint8 nodeId = 0;
    QDateTime started;
    /// kt as it was in the drive before the run set it to 1.0 (REQ-KT-02).
    double ktRegister = TestSample::kNaN;
    /// Stopped before the end of the recording, by the user or by a fault.
    bool interrupted = false;
    /// Why the run was stopped when the user did not ask for it; empty otherwise.
    QString failure;
    /// Set when kt could not be written back; it holds the value it had before the
    /// run, so it can be put back by hand.
    QString restoreError;
    /// Set when is_on = false was not confirmed.
    QString disableError;
};

/// One Get k_t run, from Run Test to the drive being switched off again.
///
/// The run sets the kt register to 1.0, so that MIT.torq = current * gear commands
/// that current, and puts the original value back on every way out (REQ-KT-02,
/// REQ-KT-03); RegisterTestSession takes care of both. The brake is left alone: the
/// shaft is held by the user.
///
/// The DYN-200 torque is what the test measures, so the run is stopped when the
/// torque sensor goes away.
class GetKtSession : public RegisterTestSession
{
    Q_OBJECT

public:
    GetKtSession(DriveLink *link, BenchLink *bench, QObject *parent = nullptr);
    ~GetKtSession() override;

    void start(quint8 nodeId, const GetKtSpec &spec);

signals:
    /// Step `index` (from 0) of `total`, at `current` amperes, has begun.
    void stepChanged(int index, int total, double current);
    void setpointsProduced(const TrajectoryBatch &outputs);
    /// The recording ended, completely or not. The drive has been released.
    void finished(const GetKtRun &run);

protected:
    void startMotion() override;
    void collectSamples() override;
    void emitFinished() override;
    void statusUpdated() override;

private:
    void onBenchAvailabilityChanged(bool brake, bool sensor);

    std::unique_ptr<GetKtWorker> m_worker;
    GetKtRun m_run;
};

Q_DECLARE_METATYPE(GetKtRun)

#endif // CONTROL_GET_KT_SESSION_H
