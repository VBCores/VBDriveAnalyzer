#ifndef MAINWINDOW_H
#define MAINWINDOW_H

#include "app_types.h"
#include "control/traj_response.h"
#include "control/trajectory.h"
#include "core/register_value.h"
#include "storage/test_index.h"
#include "storage/traj_resp_files.h"
#include "transport/drive_link.h"
#include "ui/live_plot_controller.h"
#include "ui/spinbox_setup.h"

#include <QFutureWatcher>
#include <QHash>
#include <QList>
#include <QMainWindow>
#include <QMap>
#include <QSet>
#include <QString>
#include <QVector>

QT_BEGIN_NAMESPACE
namespace Ui {
class MainWindow;
}
class QAbstractButton;
class QComboBox;
class QDoubleSpinBox;
class QLabel;
class QTimer;
class QTreeWidgetItem;
QT_END_NAMESPACE

class DriveLink;
class LiveTestSession;
class LivePlotController;
class RegisterPanel;
class ResultPlotController;
class ResultsCardController;
class TranslationController;
class TrajRespSession;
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
    void setupNavigationUi();
    void setupPlotUi();
    void setupSpinBoxesUi();
    void setupLiveTestUi();
    void setupTrajRespUi();
    void setupSaveUi();
    void setupHeaderUi();
    void setupRecentResultsUi();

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

    // --- preferences ------------------------------------------------------------
    void onPreferencesClicked();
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

    // --- header -----------------------------------------------------------------
    /// 50 Hz: re-reads the status registers of the selected actuator.
    void onPollTick();
    /// 30 Hz: shows the latest register values in HeaderGroupBox.
    void updateHeaderLabels();
    /// Takes the spin box limits from the selected actuator's registers.
    void applyDriveLimits();
    /// Re-applies every range that follows the actuator limits or the angle unit.
    void refreshDriveDependentRanges();
    /// The three texts of page1_start, which follow the connection state.
    void updateStartPage();
    /// Latest value of a register of the selected actuator; empty when unknown.
    RegisterValue currentValue(const char *name) const;

    // --- navigation -----------------------------------------------------------
    /// Always switches by page pointer. The page order in MainStackedWidget does not
    /// follow the page names, so an index would silently open the wrong panel.
    void showPage(QWidget *page);
    void onNewTestSelected(int index);
    void showStartPage();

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
    /// Feeds the 50 Hz status registers to the live plots that are showing the drive.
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
    /// Shows or hides the progress side of the panel: status, progress, live readings
    /// and plot. They appear with Run Test and are hidden again on reopening.
    void setTrajRespRunVisible(bool visible);
    /// Button caption, status line and live readings, which retranslateUi() resets.
    void updateTrajRespTexts();
    /// 30 Hz: the drive's position, velocity and torque while a run is on.
    void updateTrajRespLiveValues();
    /// Live Test or an automated test holds the drive.
    bool testActive() const;

    // --- recent results -------------------------------------------------------
    /// Reads the list of stored tests again, in the background (REQ-FS-19).
    void rescanRecentTests();
    void onRecentTestsScanned();
    /// Fills TestListTreeWidget with the tests of the type CTestTypeComboBox shows,
    /// newest first, and selects `selectFolder` when it is among them.
    void populateTestList(const QString &selectFolder = QString());
    const storage::TestEntry *entryForItem(const QTreeWidgetItem *item) const;
    void onTestItemActivated(QTreeWidgetItem *item);
    void openResultsCard(const storage::TestEntry &entry);
    /// A test that has just been saved joins the list without a rescan (REQ-FS-21).
    void addTestToList(const storage::TestEntry &entry, bool open);
    void onTestListContextMenu(const QPoint &pos);
    void renameStoredTest(QTreeWidgetItem *item);
    void deleteStoredTest(QTreeWidgetItem *item);
    /// Fills the Trajectory Response panel with the conditions of the open card.
    void onRunAgainClicked();
    void onResultsSaveClicked();
    /// Asks before any of `files` is overwritten; true when saving may go ahead.
    bool confirmOverwrite(const QStringList &files);

    // --- plots ----------------------------------------------------------------
    /// Fills a live-signal combo with the signals a test page can show. The entries
    /// are created here rather than in the .ui because they carry a PlotSignal in
    /// their item data and have to be retranslated by hand.
    void fillLiveSignalCombo(QComboBox *combo, const QVector<PlotSignal> &available);
    void onLiveSignalChanged(QComboBox *combo, LivePlotController *plot);
    void setLivePlotPaused(bool paused);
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
    /// State of the testbench board devices. Nothing talks to the board yet, so both
    /// stay false and page1_start lists them as not connected.
    bool m_benchTorqueSensorConnected = false;
    bool m_benchBrakeConnected = false;

    QTimer *m_pollTimer = nullptr;   ///< 50 Hz register poll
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

    LivePlotController *m_getKtPlot = nullptr;
    LivePlotController *m_perfPlot = nullptr;
    LivePlotController *m_bwPlot = nullptr;
    LivePlotController *m_freqRespPlot = nullptr;
    LivePlotController *m_trajRespPlot = nullptr;
    LivePlotController *m_liveTestPlot = nullptr;
    ResultPlotController *m_resultsPlot = nullptr;
    ResultPlotController *m_comparePlot = nullptr;
    ResultsCardController *m_resultsCard = nullptr;

    /// Every stored test found under recent_tests, of every type.
    QVector<storage::TestEntry> m_tests;
    /// The recent_tests folder m_tests was read from.
    QString m_recentTestsRoot;
    QFutureWatcher<QVector<storage::TestEntry>> *m_scanWatcher = nullptr;

    QLabel *m_statusMessageLabel = nullptr;
    QTimer *m_statusMessageTimer = nullptr;

    /// The angle unit the spin boxes were last configured for.
    AngleUnit m_appliedAngleUnit = AngleUnit::Radians;
    bool m_haveAppliedAngleUnit = false;

    /// Guards the widget handlers while this class is populating widgets itself.
    bool m_updatingWidgets = false;
};

#endif // MAINWINDOW_H
