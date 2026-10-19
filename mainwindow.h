#ifndef MAINWINDOW_H
#define MAINWINDOW_H

#include "app_types.h"
#include "analysis/freq_resp_analysis.h"
#include "control/bandwidth.h"
#include "control/freq_response.h"
#include "control/get_kt.h"
#include "control/performance.h"
#include "control/torque_deviation.h"
#include "control/traj_response.h"
#include "savefiledialog.h"
#include "control/trajectory.h"
#include "core/register_value.h"
#include "storage/bandwidth_files.h"
#include "storage/freq_resp_files.h"
#include "storage/get_kt_files.h"
#include "storage/performance_files.h"
#include "storage/test_index.h"
#include "storage/torque_deviation_files.h"
#include "storage/traj_resp_files.h"
#include "transport/drive_link.h"
#include "ui/live_plot_controller.h"
#include "ui/spinbox_setup.h"

#include <QElapsedTimer>
#include <QFutureWatcher>
#include <QHash>
#include <QList>
#include <QMainWindow>
#include <QMap>
#include <QSet>
#include <QString>
#include <QVector>

#include <functional>
#include <limits>
#include <optional>

namespace storage {
struct TestParams;
}

QT_BEGIN_NAMESPACE
namespace Ui {
class MainWindow;
}
class QAbstractButton;
class QComboBox;
class QDoubleSpinBox;
class QLabel;
class QPushButton;
class QSlider;
class QTimer;
class QTreeWidgetItem;
QT_END_NAMESPACE

class BenchLink;
class CompareController;
class DriveLink;
class FreqRespSession;
class GetKtSession;
class LiveTestSession;
class LivePlotController;
class PerformanceSession;
class RegisterPanel;
class ResizableColumns;
class ResultPlotController;
class ResultsCardController;
class SignalPreview;
class TorqueDevSession;
class TranslationController;
class TrajRespSession;
struct FreqRespRun;
struct GetKtRun;
struct PerfStageRun;
struct TorqueDevRun;
struct TrajRespRun;

/// The one window of the application.
///
/// The layout lives in mainwindow.ui and its widget names are fixed by the
/// specification, so this class only wires behaviour onto them. Each panel gets one
/// setup*Ui() function, and the banners below match the ones in the .cpp.
class MainWindow : public QMainWindow
{
    Q_OBJECT

public:
    explicit MainWindow(TranslationController *translation, QWidget *parent = nullptr);
    ~MainWindow() override;

protected:
    void closeEvent(QCloseEvent *event) override;
    void changeEvent(QEvent *event) override;

private:
    // --- construction ---------------------------------------------------------
    void setupCardLayoutUi();
    void setupNavigationUi();
    void setupPlotUi();
    void setupSpinBoxesUi();
    void setupLiveTestUi();
    void setupTrajRespUi();
    void setupFreqRespUi();
    void setupBandwidthUi();
    void setupGetKtUi();
    void setupTorqueDevUi();
    void setupPerformanceUi();
    void setupSaveUi();
    void setupHeaderUi();
    void setupRecentResultsUi();
    void setupCompareUi();

    // --- settings, theme and language -----------------------------------------
    void loadSettings();
    void saveSettings();
    /// Single fan-out of everything the settings affect: application style, every
    /// plot, and the restore icons. Called on startup and whenever Preferences
    /// applies a change.
    void applyUiSettings();
    /// Translates what QEvent::LanguageChange does not reach: plot axes and the
    /// combo boxes this class fills from code.
    void retranslateDynamicTexts();
    AngleUnit angleUnit() const;
    /// Spin boxes whose value is an angle or an angular velocity right now.
    QVector<QDoubleSpinBox *> angularEditors() const;
    /// The sliders of the test condition pages and the spin boxes they follow.
    QVector<QPair<QSlider *, QDoubleSpinBox *>> conditionSliders() const;
    /// Re-seats the condition sliders after their spin boxes changed range, value or
    /// enabled state with the signals blocked.
    void syncConditionSliders();

    // --- preferences ------------------------------------------------------------
    /// `connectionTab` opens the dialog on its Connection tab, for the Configure
    /// buttons of the start page's TESTBENCH card.
    void openPreferences(bool connectionTab = false);
    /// Takes over a configuration from the Preferences dialog: applies language,
    /// theme and every other setting at once and saves the file.
    void applyConfig(const AppConfig &config);

    // --- connection -------------------------------------------------------------
    void onConnectClicked();
    /// Opens the actuator interface from Preferences and starts discovery. A silent
    /// attempt (auto-connect at startup) reports problems in the status bar only.
    void startConnection(bool silent);
    /// Disconnect as the user asks for it: a Live Test in progress is stopped and
    /// is_on = false confirmed before the link closes, or the wait runs out.
    void requestDisconnect();
    void disconnectLink();
    void onConnectionFailed(const QString &message);
    /// Opens the testbench board's interface from Preferences. A failure is kept in
    /// the link and reported with the result of discovery.
    void openBenchLink();
    void onBenchAvailabilityChanged(bool brake, bool sensor);
    void onBenchSamples(const BenchBatch &samples);
    /// Hands the DYN-200 factors of Preferences to the board link, times m_benchSign.
    void applyBenchScales();
    /// The ang_dir of the current actuator, or empty - and the user is told so - when
    /// it is not known.
    std::optional<int> driveAngleDirection(const QString &title);
    /// What the Live Test plot multiplies the DYN-200 torque by to show it in the frame
    /// of the current actuator: -1 for ang_dir = 1 (CCW), 1 for -1 (CW) or while
    /// ang_dir is unknown. A Get k_t or Torque Deviation run turns the readings into
    /// that frame already (m_benchSign), and then this is 1.
    double liveDynoTorqueSign() const;
    /// After discovery: what of the testbench and the actuator is missing, and why.
    void reportMissingDevices(bool noActuator);
    void onDiscoveryFinished(const QVector<DriveProbe> &drives, const QList<quint8> &otherNodes);
    void onDriveDiscovered(const DriveProbe &drive);
    void onLinkClosed();
    void onDeviceLost(quint8 nodeId);
    void onDeviceReappeared(quint8 nodeId);
    void onRegisterRead(quint8 nodeId, const QString &name, const RegisterValue &value, bool ok,
                        const QString &error);
    /// Adds an actuator to NodeIdComboBox, keeping the list sorted by node id.
    void addDrive(quint8 nodeId, const QString &model);
    void onNodeIdSelected(int index);
    void reportConnectionProblem(const QString &title, const QString &message);
    void lockConnectButtonWidth();
    /// The dot beside Connect: grey without a link, amber while it changes or has
    /// no actuator to work with, green with one.
    void updateConnectionDot();

    // --- header -----------------------------------------------------------------
    /// 100 Hz: re-reads the status registers of the selected actuator.
    void onPollTick();
    /// 30 Hz: shows the latest register values in HeaderGroupBox.
    void updateHeaderLabels();
    /// Takes the spin box limits from the selected actuator's registers.
    void applyDriveLimits();
    /// Re-applies every range that follows the actuator limits or the angle unit.
    void refreshDriveDependentRanges();
    /// page1_start: the headline, its actions and the TESTBENCH card, which follow
    /// the connection state and the stored tests.
    void updateStartPage();
    /// Latest value of a register of the selected actuator; empty when unknown.
    RegisterValue currentValue(const char *name) const;

    // --- navigation -----------------------------------------------------------
    /// Always switches by page pointer. The page order in MainStackedWidget does not
    /// follow the page names, so an index would silently open the wrong panel.
    void showPage(QWidget *page);
    void onNewTestClicked(int index);
    /// Checks the NEW TEST entry of the page on screen, and only that one.
    void syncNewTestButtons();
    void showStartPage();
    /// Names of the NEW TEST entries, which are created in code.
    void retranslateNewTestButtons();

    // --- starting without a connection ----------------------------------------
    /// Asked by Run Test, or by Live Test's entry, while the link is down: connects
    /// on Yes, and once the actuator is ready opens `page` or, with `run`, presses
    /// its Run Test.
    void offerConnection(const QString &title, QWidget *page, QPushButton *run);
    void onPendingStartTick();
    void cancelPendingStart();
    /// The selected actuator has answered its identity and status registers and
    /// sends telemetry: what a test needs before it can start.
    bool driveReady() const;

    // --- test conditions ------------------------------------------------------
    void restoreConditions();
    void storeConditions();

    // --- reference value ------------------------------------------------------
    /// Applies the units and the gain enabling that follow a Reference Value choice
    /// on one of the sweep pages.
    void applyRefValue(RefValue ref, QDoubleSpinBox *amplitude, QDoubleSpinBox *kp,
                       QDoubleSpinBox *kd);
    void refreshFreqRespUnits();
    void refreshBandwidthUnits();
    void refreshTrajRespUnits();
    /// Position with "+derivative" checked reads as PositionVelocity.
    RefValue trajRespRefValue() const;
    void checkTrajRespRefValue(RefValue ref);
    void refreshLiveTestUnits();

    // --- live test ------------------------------------------------------------
    void syncMitTargetsStack();
    void onMitTrajectoryKindChanged();
    /// Gives the Live Test sliders their spans, in the current units, and re-seats
    /// the handles from their spin boxes.
    void syncLiveSliders();
    /// The drive limits with the torque bound replaced by the Live Test torque span.
    spinbox_setup::DriveLimits liveTorqueLimits() const;
    /// The Live Test set-point as the panel shows it, in drive-native units.
    TrajectoryParams collectLiveParams() const;
    /// Any edit of the shape, targets or gains reaches a running drive at once.
    void onLiveParamsEdited();
    void onRunLiveTestClicked();
    void onLiveSessionStateChanged();
    void onLiveSetpoints(const TrajectoryBatch &outputs);
    /// Draws the commanded targets of a batch on a plot; a target that is merely left
    /// at zero gets no reference line.
    static void appendSetpoints(LivePlotController *plot, const TrajectoryBatch &outputs);
    void onTelemetry(quint8 nodeId, const TelemetryBatch &samples);
    /// Feeds the polled status registers to the live plots that are showing the drive.
    void feedLivePlotStatus(const QString &name, const RegisterValue &value);
    /// Reads kt, kp, ki and kd into RegistersGroupBox.
    void refreshLiveRegisters();
    void onWriteLiveRegistersClicked();
    void onWriteBatchFinished(quint8 nodeId, int batchId, bool ok, const QString &error);
    void onRestartWaitExpired();
    /// Closes the link after the selected actuator stopped sending heartbeats.
    void handleCurrentDriveLost(quint8 nodeId);
    void onMeasurementChanged(const PlotMeasurement &measurement);
    /// Enables what depends on the testbench board: the brake and the DYN-200 signals.
    void updateBenchAvailability();

    // --- automated tests ---------------------------------------------------------
    /// The checks every automated test makes before it enables the drive: the safety
    /// limits, telemetry, the shaft at rest, the expected length of the test and, for a
    /// position reference, the pull to zero. Asks where the user has a say; true when
    /// the test may start.
    bool checkReadyToStart(const QString &title, quint8 nodeId, bool positionMode,
                           double seconds);
    /// "about 12 min 30 s" style text for a test length.
    static QString durationText(double seconds);
    /// Asks whether the data of a test stopped before its end are kept; true to save.
    bool askSaveInterrupted(const QString &title, const QString &failure);
    /// A finished test being analysed and written.
    bool testSaving() const;

    // --- trajectory response ----------------------------------------------------
    /// Checks the conditions that make a run meaningless (REQ-TEST-05), marks the
    /// fields at fault and returns whether Run Test may be pressed.
    bool validateTrajRespConditions();
    /// The panel's conditions in drive-native units.
    TrajRespSpec collectTrajRespSpec() const;
    TrajRespRegisters collectTrajRespRegisters() const;
    void onTrajRespRunClicked();
    /// Asks before a test expected to run longer than Preferences' long-test threshold;
    /// true when it may start.
    bool confirmLongTest(const QString &title, double seconds);
    void onTrajRespStateChanged();
    void onTrajRespProgress(int completedPeriods, int totalPeriods);
    void onTrajRespStartFailed(const QString &reason);
    void onTrajRespFinished(const TrajRespRun &run);
    /// Analyses the run and writes its folder off the GUI thread.
    void saveTrajRespRun(TrajRespRun run);
    void onTrajRespSaved();
    /// Reads kt, kp, ki and kd into the panel's register fields.
    void refreshTrajRespRegisters();
    /// Enables the conditions on the left of the panel, or locks them for a run.
    void setTrajRespConditionsEnabled(bool enabled);
    void setTrajRespStatus(const QString &text);
    /// Button caption, status line and live readings, which retranslateUi() resets.
    void updateTrajRespTexts();
    /// 30 Hz: the drive's position, velocity and torque while a run is on.
    void updateTrajRespLiveValues();
    /// Live Test or an automated test holds the drive.
    bool testActive() const;

    // --- frequency response -----------------------------------------------------
    /// Checks the conditions that make a sweep meaningless (REQ-TEST-05), marks the
    /// fields at fault and returns whether Run Test may be pressed.
    bool validateFreqRespConditions();
    /// The panel's conditions in drive-native units.
    FreqRespSpec collectFreqRespSpec() const;
    void onFreqRespRunClicked();
    void onFreqRespStateChanged();
    void onFreqRespStep(int index, int total, double frequency);
    void onFreqRespStartFailed(const QString &reason);
    void onFreqRespFinished(const FreqRespRun &run);
    /// Analyses the sweep and writes its folder off the GUI thread.
    void saveFreqRespRun(FreqRespRun run);
    void onFreqRespSaved();
    /// Enables the conditions on the left of the panel, or locks them for a sweep.
    void setFreqRespConditionsEnabled(bool enabled);
    void setFreqRespStatus(const QString &text);
    /// Button caption, status line, current frequency and live readings, which
    /// retranslateUi() resets.
    void updateFreqRespTexts();
    /// 30 Hz: the drive's position, velocity and torque while a sweep is on.
    void updateFreqRespLiveValues();

    // --- bandwidth ----------------------------------------------------------------
    /// Checks the conditions that make the test meaningless (REQ-TEST-05), marks the
    /// fields at fault and returns whether Run Test may be pressed.
    bool validateBandwidthConditions();
    /// The panel's conditions in drive-native units.
    BandwidthSpec collectBandwidthSpec() const;
    void onBandwidthRunClicked();
    void onBandwidthStateChanged();
    void onBandwidthStep(int sweep, int index, int total, double frequency);
    void onBandwidthStepFinished(int sweep, int index);
    void onBandwidthStartFailed(const QString &reason);
    void onBandwidthFinished(const FreqRespRun &run);
    /// Works out the bandwidth of every pair and writes the folder off the GUI thread.
    void saveBandwidthRun(FreqRespRun run);
    void onBandwidthSaved();
    /// Enables the conditions on the left of the panel, or locks them for a test.
    void setBandwidthConditionsEnabled(bool enabled);
    void setBandwidthStatus(const QString &text);
    /// Button caption, status line, current frequency and gains and live readings,
    /// which retranslateUi() resets.
    void updateBandwidthTexts();
    /// 30 Hz: the drive's position, velocity and torque while the test is on.
    void updateBandwidthLiveValues();
    /// The number of runs and how long they may take, under the conditions
    /// (REQ-BW-05).
    void updateBandwidthEstimate();

    // --- get k_t ------------------------------------------------------------------
    /// Checks the conditions that make the test meaningless (REQ-TEST-05), marks the
    /// fields at fault and returns whether Run Test may be pressed.
    bool validateGetKtConditions();
    /// The panel's conditions, with the gear of the selected actuator.
    GetKtSpec collectGetKtSpec() const;
    /// The current fields may not ask for more than the actuator's max_i.
    void refreshGetKtRanges();
    void onGetKtRunClicked();
    void onGetKtStateChanged();
    void onGetKtStep(int index, int total, double current);
    void onGetKtStartFailed(const QString &reason);
    void onGetKtFinished(const GetKtRun &run);
    /// Works out the torque constants and writes the folder off the GUI thread.
    void saveGetKtRun(GetKtRun run);
    void onGetKtSaved();
    /// Enables the conditions on the left of the panel, or locks them for a run.
    void setGetKtConditionsEnabled(bool enabled);
    void setGetKtStatus(const QString &text);
    /// Button caption, status line, set current and live readings, which
    /// retranslateUi() resets.
    void updateGetKtTexts();
    /// 30 Hz: the drive's position, velocity and torque while a run is on.
    void updateGetKtLiveValues();

    // --- torque deviation -------------------------------------------------------------
    /// Checks the conditions that make the test meaningless (REQ-TEST-05), marks the
    /// fields at fault and returns whether Run Test may be pressed.
    bool validateTorqueDevConditions();
    TorqueDevSpec collectTorqueDevSpec() const;
    /// The torque fields may not ask for more than the actuator's torque limit.
    void refreshTorqueDevRanges();
    void onTorqueDevRunClicked();
    void onTorqueDevStateChanged();
    void onTorqueDevStep(int index, int total, double torque);
    void onTorqueDevStartFailed(const QString &reason);
    void onTorqueDevFinished(const TorqueDevRun &run);
    /// Works out the deviations and writes the folder off the GUI thread.
    void saveTorqueDevRun(TorqueDevRun run);
    void onTorqueDevSaved();
    /// Enables the conditions on the left of the panel, or locks them for a run.
    void setTorqueDevConditionsEnabled(bool enabled);
    void setTorqueDevStatus(const QString &text);
    /// Button caption, status line, set torque and live readings, which
    /// retranslateUi() resets.
    void updateTorqueDevTexts();
    /// 30 Hz: the drive's position, velocity and torque while a run is on.
    void updateTorqueDevLiveValues();

    // --- performance --------------------------------------------------------------
    /// Checks the conditions that make the test meaningless (REQ-TEST-05), marks the
    /// fields at fault and returns whether Run Test may be pressed.
    bool validatePerfConditions();
    /// The panel's conditions in drive-native units, with the stall settings of
    /// Preferences and the limits of the selected actuator.
    PerfConditions collectPerfConditions() const;
    /// The brake fields may not ask for more than Preferences allow.
    void refreshPerfRanges();
    void onPerfRunClicked();
    /// Shows the instruction for the next enabled stage (REQ-PERF-02) and starts it,
    /// skips it or ends the test, as the user decides.
    void nextPerfStage();
    void startPerfStage(PerfStage stage);
    /// What `stage` needs from the testbench and does not have; empty when ready.
    QString perfStageMissing(PerfStage stage) const;
    void onPerfStateChanged();
    void onPerfStep(int index, int total, double value);
    void onPerfStartFailed(const QString &reason);
    void onPerfStageFinished(const PerfStageRun &run);
    /// The test is over: the stages recorded so far are saved, or dropped when the
    /// user says so for an interrupted test.
    void finishPerfTest(bool interrupted, const QString &failure);
    /// Works out the results and writes the folder off the GUI thread.
    void savePerfTest(PerfRecordings recordings, bool interrupted);
    void onPerfSaved();
    /// Enables the conditions on the left of the panel, or locks them for a test.
    void setPerfConditionsEnabled(bool enabled);
    void setPerfStatus(const QString &text);
    /// "Stage 2/3: loaded" for the stage in progress.
    QString perfStagePrefix() const;
    /// The status line of the stage in progress, followed by `text`.
    void setPerfStageStatus(const QString &text);
    /// Progress bar units the stage takes: its steps in Loaded, one otherwise.
    int perfStageUnits(PerfStage stage) const;
    /// Button caption, status line, brake current and live readings, which
    /// retranslateUi() resets.
    void updatePerfTexts();
    /// 30 Hz: the drive's position, velocity and torque while a stage is on.
    void updatePerfLiveValues();
    bool perfActive() const;

    // --- recent results -------------------------------------------------------
    /// Reads the list of stored tests again, in the background (REQ-FS-19).
    void rescanRecentTests();
    void onRecentTestsScanned();
    /// Fills TestListTreeWidget with the tests of the type CTestTypeComboBox shows,
    /// newest first, and selects `selectFolder` when it is among them.
    void populateTestList(const QString &selectFolder = QString());
    /// The test the list marks as selected: the one on the results card, or the
    /// second test of a comparison.
    QString selectedTestFolder() const;
    const storage::TestEntry *entryForItem(const QTreeWidgetItem *item) const;
    void onTestItemActivated(QTreeWidgetItem *item);
    void openResultsCard(const storage::TestEntry &entry);
    /// The most recently started stored test of any type, or null.
    const storage::TestEntry *latestTest() const;
    /// The start page's Open Last Result: the card of latestTest(), with the list
    /// switched to its type.
    void openLatestResult();
    /// A test that has just been saved joins the list without a rescan (REQ-FS-21).
    void addTestToList(const storage::TestEntry &entry, bool open);
    void onTestListContextMenu(const QPoint &pos);
    void renameStoredTest(QTreeWidgetItem *item);
    void deleteStoredTest(QTreeWidgetItem *item);
    /// Opens the panel of the open card's test type, filled with its conditions.
    void onRunAgainClicked();
    /// Run Again for each type; `adjusted` gets the fields that could not take the
    /// stored value.
    void runAgainTrajResp(const storage::TestParams &params, QStringList *adjusted);
    void runAgainFreqResp(const storage::TestParams &params, QStringList *adjusted);
    void runAgainBandwidth(const storage::TestParams &params, QStringList *adjusted);
    void runAgainGetKt(const storage::TestParams &params, QStringList *adjusted);
    void runAgainTorqueDev(const storage::TestParams &params, QStringList *adjusted);
    void runAgainPerformance(const storage::TestParams &params, QStringList *adjusted);
    /// Writes k_t.mean of the open Get k_t card into the kt register after asking
    /// (REQ-UI-RESULTS-12).
    void onWriteKtClicked();
    void onResultsSaveClicked();

    // --- compare mode ---------------------------------------------------------
    /// Opens page3_compare with the test of the open card as the main one.
    void onCompareClicked();
    /// Page3_compare is on screen: the list picks the second test rather than
    /// opening a card (REQ-UI-RECENT-05).
    bool compareActive() const;
    /// Whether `entry` may be put beside the main test: the same type, whatever its
    /// view asks besides, and not the main test itself. `reason` says why not.
    bool canCompareWith(const storage::TestEntry &entry, QString *reason) const;
    void selectCompareTest(const storage::TestEntry &entry);
    void onCompareSaveClicked();
    /// Asks before any of `files` is overwritten; true when saving may go ahead.
    bool confirmOverwrite(const QStringList &files);
    /// The save dialog for a results plot: asks for the options and the overwrite,
    /// saves through `save` and reports the outcome.
    void runPlotSaveDialog(const QString &suggestedName,
                           const std::function<QStringList(const SaveFileDialog::Options &)>
                                   &plannedFiles,
                           const std::function<bool(const SaveFileDialog::Options &, QString *)>
                                   &save);

    // --- plots ----------------------------------------------------------------
    /// Fills a live-signal combo with the signals a test page can show. The entries
    /// are created here rather than in the .ui because they carry a PlotSignal in
    /// their item data and have to be retranslated by hand.
    void fillLiveSignalCombo(QComboBox *combo, const QVector<PlotSignal> &available);
    void onLiveSignalChanged(QComboBox *combo, LivePlotController *plot);
    void setLivePlotPaused(bool paused);
    /// Icon and caption of the Live Test pause button, for its current state.
    void updatePauseButton();
    /// Redraws the previews of the test pages from their conditions.
    void updateSignalPreviews();
    /// Why a test page's Run Test cannot be pressed, or nothing when it can.
    /// `otherTestActive` is any other test running on the actuator.
    QString runBlockedReason(bool conditionsValid, bool otherTestActive) const;
    /// The picked-point coordinates and distances under the Live Test plot.
    void setMeasurementReadoutVisible(bool visible);

    // --- state ----------------------------------------------------------------
    /// One central sweep: every enabled state in the window is decided here, so the
    /// function is a complete statement of what is usable when.
    void updateUiState();
    void showStatusMessage(const QString &message);

    Ui::MainWindow *ui;
    TranslationController *m_translation = nullptr; ///< owned by main()

    AppConfig m_config;
    QString m_configPath;

    /// What the application knows about one actuator found on the bus.
    struct DriveState
    {
        QString model;
        /// Latest successful read of every register, keyed by register name.
        QHash<QString, RegisterValue> values;
    };

    DriveLink *m_link = nullptr;
    /// Actuators on the bus, by node id. Only these are listed in NodeIdComboBox.
    QMap<quint8, DriveState> m_drives;
    /// Node id of the actuator the program talks to, or -1.
    int m_currentNode = -1;
    /// Discovery finished with at least one actuator; cleared when the link closes.
    bool m_connected = false;
    /// Between Connect and the end of discovery.
    bool m_connecting = false;
    bool m_silentConnect = false;
    /// The testbench board: the DYN-200 torque sensor and the brake regulator.
    BenchLink *m_benchLink = nullptr;
    /// State of the testbench board devices, as BenchLink last reported it.
    bool m_benchTorqueSensorConnected = false;
    bool m_benchBrakeConnected = false;
    /// What the DYN-200 readings are multiplied by on top of their factors: -1 while a
    /// Get k_t or Torque Deviation run turns them into the frame of a drive whose
    /// ang_dir is not the one the bench is set up for, 1 otherwise.
    double m_benchSign = 1.0;

    QTimer *m_pollTimer = nullptr;   ///< 100 Hz register poll
    int m_pollTick = 0;              ///< rounds sent; every second one reads the slow registers
    QTimer *m_headerTimer = nullptr; ///< 30 Hz header refresh

    LiveTestSession *m_liveSession = nullptr;
    RegisterPanel *m_registerPanel = nullptr;
    /// Registers of RegistersGroupBox whose next read is shown in the editors. Only a
    /// requested refresh may overwrite what the user has typed.
    QSet<QString> m_liveRegistersToRefresh;
    /// The RegistersGroupBox write in progress, or -1.
    int m_registerWriteBatch = -1;
    RegisterWrites m_registerWritesInFlight;
    /// Runs for a while after a register write: an actuator that drops off the bus
    /// meanwhile is restarting to apply the values, not lost.
    QTimer *m_writeGraceTimer = nullptr;
    /// How long a restarting actuator is waited for before it counts as lost.
    QTimer *m_restartTimer = nullptr;
    bool m_waitingForRestart = false;

    /// Close was requested while Live Test ran; the window closes once the drive has
    /// been switched off, or when the wait runs out.
    bool m_closePending = false;
    bool m_closeWaitExpired = false;
    /// The same for Disconnect: the link closes once the drive has been switched off.
    bool m_disconnectPending = false;
    QTimer *m_disconnectTimer = nullptr;

    /// Last points picked on the Live Test plot, re-shown after a language change.
    PlotMeasurement m_measurement;

    /// Limits that follow the connected drive. Until a drive is connected these stay
    /// at the defaults of the [REQ-UI-SPIN-01] table.
    spinbox_setup::DriveLimits m_driveLimits;

    TrajRespSession *m_trajSession = nullptr;
    /// Name, comment and drive of the run in progress, as they were at Run Test.
    TrajRespRecord m_trajRecord;
    /// Registers of the Trajectory Response panel whose next read fills its fields.
    QSet<QString> m_trajRegistersToRefresh;
    /// Per register filled in from the drive: the value its field showed, and the
    /// value the drive holds.
    QHash<QString, QPair<double, double>> m_trajRegisterBaseline;
    bool m_trajConditionsValid = true;
    /// The drive dropped off while the run waited for it to restart.
    bool m_trajDriveLost = false;
    /// Result of analysing and saving a run: the folder, or why there is none.
    struct TrajRespSaveResult
    {
        QString folder;
        QString error;
    };
    QFutureWatcher<TrajRespSaveResult> *m_trajSaveWatcher = nullptr;
    QString m_trajStatusText;
    /// The latest reading shown under the Trajectory Response status line.
    TelemetrySample m_trajLiveSample;
    bool m_trajLiveDirty = false;

    FreqRespSession *m_freqSession = nullptr;
    /// Name, comment and drive of the sweep in progress, as they were at Run Test.
    FreqRespRecord m_freqRecord;
    bool m_freqConditionsValid = true;
    /// Result of analysing and saving a sweep: the folder, or why there is none, and
    /// where the bandwidth was found.
    struct FreqRespSaveResult
    {
        QString folder;
        QString error;
        BandwidthStatus bandwidthStatus = BandwidthStatus::NoData;
    };
    QFutureWatcher<FreqRespSaveResult> *m_freqSaveWatcher = nullptr;
    QString m_freqStatusText;
    /// Frequency of the step in progress, Hz; NaN before the first one.
    double m_freqCurrent = std::numeric_limits<double>::quiet_NaN();
    /// The latest reading shown under the Frequency Response status line.
    TelemetrySample m_freqLiveSample;
    bool m_freqLiveDirty = false;

    /// Bandwidth runs its pairs as the sweeps of one FreqRespSession.
    FreqRespSession *m_bwSession = nullptr;
    /// Name, comment, drive and grid of the test in progress, as they were at Run Test.
    BandwidthRecord m_bwRecord;
    bool m_bwConditionsValid = true;
    /// Result of analysing and saving a test: the folder, or why there is none, the
    /// best pair and how many pairs have a bandwidth outside the swept range.
    struct BandwidthSaveResult
    {
        QString folder;
        QString error;
        BandwidthResults results;
        int outOfRangePairs = 0;
    };
    QFutureWatcher<BandwidthSaveResult> *m_bwSaveWatcher = nullptr;
    QString m_bwStatusText;
    /// Frequency and gains of the step in progress; NaN before the first one.
    double m_bwCurrentFreq = std::numeric_limits<double>::quiet_NaN();
    double m_bwCurrentKp = std::numeric_limits<double>::quiet_NaN();
    double m_bwCurrentKd = std::numeric_limits<double>::quiet_NaN();
    /// The latest reading shown under the Bandwidth status line.
    TelemetrySample m_bwLiveSample;
    bool m_bwLiveDirty = false;

    GetKtSession *m_getKtSession = nullptr;
    /// Name, comment and drive of the run in progress, as they were at Run Test.
    GetKtRecord m_getKtRecord;
    bool m_getKtConditionsValid = true;
    /// The drive dropped off while the run waited for it to restart.
    bool m_getKtDriveLost = false;
    /// Result of working out and saving a run: the folder, or why there is none, and
    /// the torque constants.
    struct GetKtSaveResult
    {
        QString folder;
        QString error;
        GetKtResults results;
    };
    QFutureWatcher<GetKtSaveResult> *m_getKtSaveWatcher = nullptr;
    QString m_getKtStatusText;
    /// Current set-point of the step in progress, A; NaN before the first one.
    double m_getKtCurrent = std::numeric_limits<double>::quiet_NaN();
    /// The latest reading shown under the Get k_t status line.
    TelemetrySample m_getKtLiveSample;
    bool m_getKtLiveDirty = false;
    /// The live plot's clock restarts when the recording first starts, not on the
    /// resume after a cooling pause.
    bool m_getKtClockPending = false;

    TorqueDevSession *m_torqueDevSession = nullptr;
    /// Name, comment and drive of the run in progress, as they were at Run Test.
    TorqueDevRecord m_torqueDevRecord;
    bool m_torqueDevConditionsValid = true;
    /// Result of working out and saving a run: the folder, or why there is none, and
    /// the deviations.
    struct TorqueDevSaveResult
    {
        QString folder;
        QString error;
        TorqueDevResults results;
    };
    QFutureWatcher<TorqueDevSaveResult> *m_torqueDevSaveWatcher = nullptr;
    QString m_torqueDevStatusText;
    /// Torque set-point of the step in progress, N*m; NaN before the first one.
    double m_torqueDevTorque = std::numeric_limits<double>::quiet_NaN();
    /// The latest reading shown under the Torque Deviation status line.
    TelemetrySample m_torqueDevLiveSample;
    bool m_torqueDevLiveDirty = false;
    /// The live plot's clock restarts when the recording first starts, not on the
    /// resume after a cooling pause.
    bool m_torqueDevClockPending = false;

    /// Each stage of a Performance test is a run of its own.
    PerformanceSession *m_perfSession = nullptr;
    /// Name, comment, drive and conditions of the test in progress, as they were at
    /// Run Test.
    PerformanceRecord m_perfRecord;
    /// From Run Test until the last stage is over: the stages and what they recorded.
    struct PerfProgress
    {
        bool inProgress = false;
        QVector<PerfStage> stages; ///< the enabled ones, in order
        int stageIndex = -1;       ///< into stages
        PerfRecordings recordings;
        /// Progress bar units: one per No-load and Stall, one per Loaded step.
        int unitsDone = 0;
        int unitsTotal = 0;
    } m_perf;
    bool m_perfConditionsValid = true;
    /// The drive dropped off while a stall waited for it to restart.
    bool m_perfDriveLost = false;
    /// Result of working out and saving a test: the folder, or why there is none, and
    /// the results.
    struct PerfSaveResult
    {
        QString folder;
        QString error;
        PerfResults results;
        /// The Loaded torque came out negative on average.
        bool negativeTorque = false;
    };
    QFutureWatcher<PerfSaveResult> *m_perfSaveWatcher = nullptr;
    QString m_perfStatusText;
    /// Brake current of the step in progress, A; NaN outside a run.
    double m_perfBrakeCurrent = std::numeric_limits<double>::quiet_NaN();
    /// The latest reading shown under the Performance status line.
    TelemetrySample m_perfLiveSample;
    bool m_perfLiveDirty = false;
    /// The live plot's clock restarts when a stage first starts, not on the resume
    /// after a cooling pause.
    bool m_perfClockPending = false;

    LivePlotController *m_getKtPlot = nullptr;
    LivePlotController *m_torqueDevPlot = nullptr;
    LivePlotController *m_perfPlot = nullptr;
    LivePlotController *m_bwPlot = nullptr;
    LivePlotController *m_freqRespPlot = nullptr;
    LivePlotController *m_trajRespPlot = nullptr;
    LivePlotController *m_liveTestPlot = nullptr;
    ResultPlotController *m_resultsPlot = nullptr;
    ResultPlotController *m_comparePlot = nullptr;
    SignalPreview *m_trajPreview = nullptr;
    SignalPreview *m_freqPreview = nullptr;
    SignalPreview *m_bwPreview = nullptr;
    SignalPreview *m_getKtPreview = nullptr;
    SignalPreview *m_torqueDevPreview = nullptr;
    QTimer *m_previewTimer = nullptr;
    ResultsCardController *m_resultsCard = nullptr;
    CompareController *m_compare = nullptr;

    /// Every stored test found under recent_tests, of every type.
    QVector<storage::TestEntry> m_tests;
    /// The recent_tests folder m_tests was read from.
    QString m_recentTestsRoot;
    QFutureWatcher<QVector<storage::TestEntry>> *m_scanWatcher = nullptr;
    ResizableColumns *m_testListColumns = nullptr;

    QLabel *m_statusMessageLabel = nullptr;
    /// Glyph, state and theme the start page's status icon was last drawn for.
    QString m_startIconKey;
    QTimer *m_statusMessageTimer = nullptr;

    /// The angle unit the spin boxes were last configured for.
    AngleUnit m_appliedAngleUnit = AngleUnit::Radians;
    bool m_haveAppliedAngleUnit = false;

    /// Guards the widget handlers while this class is populating widgets itself.
    bool m_updatingWidgets = false;

    /// One entry of the NEW TEST list and the page it opens.
    struct NewTestButton
    {
        QPushButton *button = nullptr;
        QWidget *page = nullptr;
        /// The close button in the header of the page.
        QPushButton *close = nullptr;
        /// Untranslated, in the MainWindow context.
        const char *title = nullptr;
    };
    QVector<NewTestButton> m_newTestButtons;

    /// What to do once the connection asked for by offerConnection() is up.
    struct PendingStart
    {
        QString title;
        /// The page on screen when it was asked for; leaving it cancels the start.
        QWidget *origin = nullptr;
        QWidget *page = nullptr;
        /// Null to only open the page.
        QPushButton *run = nullptr;
        /// The page's fields when Run Test was pressed: the actuator's limits may
        /// change them as it connects, and then the test is not started blind.
        QStringList conditions;
    };
    std::optional<PendingStart> m_pendingStart;
    QTimer *m_pendingStartTimer = nullptr;
    /// Since discovery found the actuator; the wait for it to be ready is bounded.
    QElapsedTimer m_pendingSinceConnected;
};

#endif // MAINWINDOW_H
