#include "mainwindow.h"
#include "./ui_mainwindow.h"

#include "control/freq_response_session.h"
#include "control/get_kt_session.h"
#include "control/torque_deviation_session.h"
#include "control/live_test_session.h"
#include "control/performance_session.h"
#include "control/safety_monitor.h"
#include "control/traj_response_session.h"
#include "core/drive_registers.h"
#include "core/units.h"
#include "savefiledialog.h"
#include "storage/test_storage.h"
#include "transport/bench_link.h"
#include "transport/can_interface_list.h"
#include "transport/drive_link.h"
#include "ui/compare_controller.h"
#include "ui/config_manager.h"
#include "ui/language_manager.h"
#include "ui/live_plot_controller.h"
#include "ui/metric_names.h"
#include "ui/preferences_dialog.h"
#include "ui/register_panel.h"
#include "ui/resizable_columns.h"
#include "ui/restore_label.h"
#include "ui/result_plot_controller.h"
#include "ui/results_card_controller.h"
#include "ui/spinbox_setup.h"
#include "ui/test_result_view.h"
#include "ui/perf_preview.h"
#include "ui/signal_preview.h"
#include "ui/theme_manager.h"
#include "ui/translation_controller.h"
#include "ui/vertical_scroll_area.h"
#include "version.h"

#include <QAbstractSpinBox>
#include <QApplication>
#include <QCheckBox>
#include <QCloseEvent>
#include <QComboBox>
#include <QDir>
#include <QDoubleSpinBox>
#include <QFileInfo>
#include <QGuiApplication>
#include <QHeaderView>
#include <QInputDialog>
#include <QLabel>
#include <QLayout>
#include <QLineEdit>
#include <QMenu>
#include <QMessageBox>
#include <QRadioButton>
#include <QScreen>
#include <QScrollBar>
#include <QShortcut>
#include <QSignalBlocker>
#include <QSlider>
#include <QStandardItemModel>
#include <QStatusBar>
#include <QStyle>
#include <QTimer>
#include <QTreeWidget>
#include <QtConcurrent/QtConcurrentRun>

#include <algorithm>
#include <cmath>
#include <functional>

namespace {

/// How often a start waiting for the connection looks whether the actuator is ready.
constexpr int kPendingStartTickMs = 100;
/// How long an actuator that was found is given to answer its registers and send
/// telemetry before a waiting start gives up.
constexpr int kPendingStartReadyMs = 5000;

/// Pages of MitTargetsStack, in the order mainwindow.ui declares them.
constexpr int kMitStepPage = 0;
constexpr int kMitTrajectoryPage = 1;

/// Live Test slider spans. They are a comfortable dragging range, not the drive's
/// limits: a value typed beyond them is still accepted and the handle sits at the end.
/// Angular spans are in radians and follow the angle unit on screen.
constexpr double kLivePositionSpan = 6.28;  // rad
constexpr double kLiveVelocitySpan = 60.0;  // rad/s
constexpr double kLiveTorqueSpan = 20.0;    // as MIT.torq takes it
constexpr double kLiveKpSpan = 40.0;
constexpr double kLiveKdSpan = 4.0;
constexpr double kLiveFrequencySpan = 100.0; // Hz
constexpr double kLiveAmplitudeStep = 0.1;
/// Live Test shows every value to hundredths, whatever the unit, matching the
/// sliders' resolution.
constexpr int kLiveDecimals = 2;
/// Trajectory Response shows its amplitude to hundredths, whatever the unit.
constexpr int kTrajRespAmplitudeDecimals = 2;

/// How long a status bar message stays up.
constexpr int kStatusMessageMs = 6000;

/// The bus registers are polled at 100 Hz, the other status registers on every second
/// tick, at 50 Hz; the header is redrawn at 30 Hz.
constexpr int kRegisterPollHz = 100;
constexpr int kSlowPollDivider = 2;
constexpr int kHeaderRefreshHz = 30;

/// Shown in the header for a value that is not known.
const QString kNoValue = QStringLiteral("—");

/// Height of the VBCORES logo in the header, in logical pixels.
constexpr int kLogoHeight = 20;
/// Size of the status glyph at the head of the start page, in logical pixels.
constexpr int kStartIconSize = 56;

/// Gaps between the cards of the main window and from the cards to its edges, in
/// logical pixels. These four are the only source of those distances.
constexpr int kVGroupBoxDistance = 8;
constexpr int kHGroupBoxDistance = 8;
constexpr int kVMargin = 8;
constexpr int kHMargin = 8;

/// Share of a temperature limit from which the header shows the reading as a warning.
constexpr double kTempWarningShare = 0.9;

/// The Date column of the recent-results list: "25.09 16:55" for a test of this
/// year, and the year instead of the time for an older one, so no two years read
/// alike. The seconds are in the row's tooltip.
QString listDate(const storage::TestEntry &entry)
{
    if (!entry.started.isValid())
        return entry.date;
    if (entry.started.date().year() == QDate::currentDate().year())
        return entry.started.toString(QStringLiteral("dd.MM HH:mm"));
    return entry.started.toString(QStringLiteral("dd.MM.yyyy"));
}

/// After a register write, an actuator that stops sending heartbeats within this
/// window is taken to be restarting to apply the values. It covers the heartbeat
/// timeout plus a margin.
constexpr int kWriteGraceMs = DriveLink::kHeartbeatTimeoutMs + 3000;
/// How long a restarting actuator is waited for before it counts as lost.
constexpr int kRestartWaitMs = 15000;
/// How long closing the window waits for Live Test to switch the actuator off.
constexpr int kCloseWaitMs = 1500;
/// The same for the automated tests, whose finishing sequence also pauses for half a
/// second and, for Trajectory Response, writes the original registers back.
constexpr int kTrajCloseWaitMs = 4000;

/// A test starts only with the shaft at rest (REQ-SAFE-06).
constexpr double kMaxStartVelocity = 0.5; // rad/s
/// Past this distance from zero the user is asked before a position test pulls the
/// shaft to the absolute zero its reference starts from.
constexpr double kPositionStartWarning = 0.1; // rad

/// The ang_dir of the drive the sign of the DYN-200 torque scale was set up with: on it
/// the sensor and the drive agree.
constexpr int kBenchAngleDirection = -1;

/// What the DYN-200 readings are multiplied by to be in the frame of a drive with
/// `angDir`: tau_drive = -ang_dir * tau_DYN-200.
double dynoSign(int angDir)
{
    return angDir == kBenchAngleDirection ? 1.0 : -1.0;
}

/// Registers read whenever an actuator becomes the selected one.
QStringList identityRegisters()
{
    return {QString::fromLatin1(registers::kName),       QString::fromLatin1(registers::kFirmwareRev),
            QString::fromLatin1(registers::kGear),       QString::fromLatin1(registers::kTorqueConstant),
            QString::fromLatin1(registers::kMinAngle),   QString::fromLatin1(registers::kMaxAngle),
            QString::fromLatin1(registers::kMaxSpeed),   QString::fromLatin1(registers::kMaxTorque),
            QString::fromLatin1(registers::kMaxCurrent), QString::fromLatin1(registers::kRatedMaxTorque),
            QString::fromLatin1(registers::kRatedMaxCurrent), QString::fromLatin1(registers::kAngleDirection)};
}

/// Registers edited in RegistersGroupBox of the Live Test panel.
QStringList liveTestRegisters()
{
    return {QString::fromLatin1(registers::kTorqueConstant),
            QString::fromLatin1(registers::kCurrentKp), QString::fromLatin1(registers::kCurrentKi),
            QString::fromLatin1(registers::kCurrentKd)};
}

/// Registers polled on every tick, at 100 Hz.
QStringList busRegisters()
{
    return {QString::fromLatin1(registers::kBusVoltage), QString::fromLatin1(registers::kBusCurrent)};
}

/// Registers polled on every second tick, at 50 Hz.
QStringList slowStatusRegisters()
{
    return {QString::fromLatin1(registers::kTempStator), QString::fromLatin1(registers::kTempMcu),
            QString::fromLatin1(registers::kIsFault)};
}

/// All the polled registers. None of them is carried by the telemetry message.
QStringList statusRegisters()
{
    return busRegisters() + slowStatusRegisters();
}

/// What every field of `page` shows, to notice that something has changed them.
QStringList fieldValues(const QWidget *page)
{
    QStringList values;
    for (const QAbstractSpinBox *box : page->findChildren<QAbstractSpinBox *>())
        values << box->text();
    return values;
}

/// Sets a dynamic property only when it changes: the restyle it forces is not free,
/// and the header refreshes 30 times a second.
void setStyleState(QWidget *widget, const char *state)
{
    const QVariant value = QString::fromLatin1(state);
    if (widget->property("state") == value)
        return;
    widget->setProperty("state", value);
    widget->style()->unpolish(widget);
    widget->style()->polish(widget);
}

/// The signals every test page can plot, per [REQ-UI-RUN-04].
QVector<PlotSignal> testPageSignals()
{
    return {PlotSignal::Position,  PlotSignal::Velocity,   PlotSignal::Torque,
            PlotSignal::ExtTorque, PlotSignal::BusCurrent, PlotSignal::Temperature,
            PlotSignal::BusVoltage};
}

/// The Live Test panel draws the DYN-200 velocity and torque over the drive's own
/// (LivePlotController::setBenchOverlay()) instead of listing them.
QVector<PlotSignal> liveTestSignals()
{
    return {PlotSignal::Position,   PlotSignal::Velocity,    PlotSignal::Torque,
            PlotSignal::BusCurrent, PlotSignal::Temperature, PlotSignal::BusVoltage};
}

QString plotSignalName(PlotSignal signal)
{
    switch (signal) {
    case PlotSignal::Position:
        return MainWindow::tr("Position");
    case PlotSignal::Velocity:
        return MainWindow::tr("Velocity");
    case PlotSignal::Torque:
        return MainWindow::tr("Torque");
    case PlotSignal::ExtTorque:
        return MainWindow::tr("Torque (DYN-200)");
    case PlotSignal::ExtVelocity:
        return MainWindow::tr("Velocity (DYN-200)");
    case PlotSignal::BusCurrent:
        return MainWindow::tr("Bus Current");
    case PlotSignal::Temperature:
        return MainWindow::tr("Motor Temp");
    case PlotSignal::BusVoltage:
        return MainWindow::tr("Bus Voltage");
    }
    return QString();
}

/// Enables or disables one entry of a combo box built on the default item model, with
/// the reason in its tooltip. A disabled entry cannot be picked from the popup.
void setComboItemEnabled(QComboBox *combo, int row, bool enabled, const QString &reason)
{
    auto *model = qobject_cast<QStandardItemModel *>(combo->model());
    if (!model || row < 0 || row >= model->rowCount())
        return;
    QStandardItem *item = model->item(row);
    item->setEnabled(enabled);
    item->setToolTip(enabled ? QString() : reason);
}

/// Shows or hides every widget of `layout`, nested layouts included: the progress side
/// of a test page appears with Run Test and is hidden again on reopening.
void setLayoutWidgetsVisible(QLayout *layout, bool visible)
{
    for (int i = 0; i < layout->count(); ++i) {
        QLayoutItem *item = layout->itemAt(i);
        if (QWidget *widget = item->widget())
            widget->setVisible(visible);
        else if (QLayout *child = item->layout())
            setLayoutWidgetsVisible(child, visible);
    }
}

/// Puts a test page into its idle or its running look: before Run Test the right
/// side previews the signal, from Run Test on it shows the progress and the live
/// plot. The preview sits in the same column, so only one of the two is ever shown.
void showRunSide(QLayout *runLayout, QLayout *previewHeader, QWidget *previewPlot, bool running)
{
    setLayoutWidgetsVisible(runLayout, running);
    setLayoutWidgetsVisible(previewHeader, !running);
    previewPlot->setVisible(!running);
}

/// Which of the four Reference Value radio buttons is on.
RefValue refValueFromRadios(const QRadioButton *position, const QRadioButton *positionVelocity,
                            const QRadioButton *velocity, const QRadioButton *torque)
{
    if (positionVelocity && positionVelocity->isChecked())
        return RefValue::PositionVelocity;
    if (velocity && velocity->isChecked())
        return RefValue::Velocity;
    if (torque && torque->isChecked())
        return RefValue::Torque;
    Q_UNUSED(position)
    return RefValue::Position;
}

void checkRefValueRadio(RefValue ref, QRadioButton *position, QRadioButton *positionVelocity,
                        QRadioButton *velocity, QRadioButton *torque)
{
    QRadioButton *target = position;
    switch (ref) {
    case RefValue::PositionVelocity:
        target = positionVelocity;
        break;
    case RefValue::Velocity:
        target = velocity;
        break;
    case RefValue::Torque:
        target = torque;
        break;
    case RefValue::Position:
        break;
    }
    if (target)
        target->setChecked(true);
}

} // namespace

// --- construction -----------------------------------------------------------------

MainWindow::MainWindow(TranslationController *translation, QWidget *parent)
    : QMainWindow(parent)
    , ui(new Ui::MainWindow)
    , m_translation(translation)
{
    ui->setupUi(this);
    setupCardLayoutUi();

    // Tagged before the first polish, so the stylesheet picks the variant up without
    // an explicit unpolish/polish round.
    for (QPushButton *button : {ui->connectBtn, ui->StartConnectPushButton,
                                ui->GetKtRunTestPushButton, ui->TorqueDevRunTestPushButton,
                                ui->PerfRunTestPushButton,
                                ui->BwRunTestPushButton, ui->FreqRespRunTestPushButton,
                                ui->TrajRespRunTestPushButton, ui->RunLiveTestPushButton}) {
        button->setProperty("variant", "primary");
    }
    for (QPushButton *button :
         {ui->closePage2PushButton, ui->closeComparePushButton, ui->PreferencesPushButton}) {
        button->setProperty("variant", "ghost");
    }

    m_statusMessageLabel = new QLabel(this);
    m_statusMessageLabel->setProperty("role", "caption");
    statusBar()->addWidget(m_statusMessageLabel, 1);
    m_statusMessageTimer = new QTimer(this);
    m_statusMessageTimer->setSingleShot(true);
    connect(m_statusMessageTimer, &QTimer::timeout, m_statusMessageLabel, &QLabel::clear);

    setupNavigationUi();
    setupPlotUi();
    setupSpinBoxesUi();
    setupHeaderUi();
    setupLiveTestUi();
    setupTrajRespUi();
    setupFreqRespUi();
    setupBandwidthUi();
    setupGetKtUi();
    setupTorqueDevUi();
    setupPerformanceUi();
    setupSaveUi();
    setupRecentResultsUi();
    setupCompareUi();

    loadSettings();
    rescanRecentTests();

    updateUiState();
    retranslateDynamicTexts();

    // Deferred so the window is up before discovery starts; a failure is only
    // reported in the status bar, since nobody asked for this connection.
    if (m_config.can.auto_connect && !m_config.can.drive_interface.isEmpty())
        QTimer::singleShot(0, this, [this] { startConnection(true); });
}

MainWindow::~MainWindow()
{
    delete ui;
}

/// The spacing and margins set in mainwindow.ui are overridden here. The cards
/// have no margin band of their own (cardStyle), so a gap between two frames is
/// exactly the spacing of the layout that holds them. The stack pages carry no
/// margins, so a page card lines up with the header and the sidebar.
void MainWindow::setupCardLayoutUi()
{
    ui->MainLayout->setContentsMargins(kHMargin, kVMargin, kHMargin, kVMargin);
    ui->MainLayout->setSpacing(kVGroupBoxDistance);
    ui->BodyLayout->setSpacing(kHGroupBoxDistance);
    ui->SidebarLayout->setSpacing(kVGroupBoxDistance);
    ui->ResultsPageLayout->setSpacing(kVGroupBoxDistance);
    ui->ResultsBodyLayout->setSpacing(kHGroupBoxDistance);
    for (int i = 0; i < ui->MainStackedWidget->count(); ++i)
        ui->MainStackedWidget->widget(i)->layout()->setContentsMargins(0, 0, 0, 0);
}

void MainWindow::setupNavigationUi()
{
    // The NEW TEST list, in the order of a session on the bench: setting up, then
    // characterising. Created here, so retranslateNewTestButtons() names them.
    m_newTestButtons = {
        {nullptr, ui->page9_newLiveTest, ui->closeLiveTestPushButton,
         QT_TRANSLATE_NOOP("MainWindow", "Live Test")},
        {nullptr, ui->page4_newGetKt, ui->closeGetKtPushButton,
         QT_TRANSLATE_NOOP("MainWindow", "Get k_t")},
        {nullptr, ui->page10_newTorqueDev, ui->closeTorqueDevPushButton,
         QT_TRANSLATE_NOOP("MainWindow", "Torque Deviation")},
        {nullptr, ui->page5_newPerformance, ui->closePerfPushButton,
         QT_TRANSLATE_NOOP("MainWindow", "Performance")},
        {nullptr, ui->page6_newBandwidth, ui->closeBwPushButton,
         QT_TRANSLATE_NOOP("MainWindow", "Bandwidth")},
        {nullptr, ui->page7_newFreqResp, ui->closeFreqRespPushButton,
         QT_TRANSLATE_NOOP("MainWindow", "Frequency Response")},
        {nullptr, ui->page8_newTrajResp, ui->closeTrajRespPushButton,
         QT_TRANSLATE_NOOP("MainWindow", "Trajectory Response")},
    };
    for (int i = 0; i < m_newTestButtons.size(); ++i) {
        // Checked while its page is open; ThemeManager styles role="testNav".
        auto *button = new QPushButton(ui->NewTestGroupBox);
        button->setCheckable(true);
        button->setProperty("role", "testNav");
        m_newTestButtons[i].button = button;
        ui->NewTestButtonsLayout->addWidget(button);
        connect(button, &QPushButton::clicked, this, [this, i] { onNewTestClicked(i); });
        // Ctrl+1 opens the first test of the list; a disabled entry ignores it.
        auto *shortcut = new QShortcut(QKeySequence(Qt::CTRL | Qt::Key(Qt::Key_1 + i)), this);
        connect(shortcut, &QShortcut::activated, button, &QPushButton::click);

        QPushButton *close = m_newTestButtons[i].close;
        close->setProperty("variant", "ghost");
        connect(close, &QPushButton::clicked, this, &MainWindow::showStartPage);
    }
    retranslateNewTestButtons();
    // Switching between the test pages leaves the column of conditions in place.
    VerticalScrollArea::shareWidth({ui->LiveTestControlsScrollArea, ui->GetKtConditionsScrollArea,
                                    ui->TorqueDevConditionsScrollArea,
                                    ui->PerfConditionsScrollArea, ui->BwConditionsScrollArea,
                                    ui->FreqRespConditionsScrollArea,
                                    ui->TrajRespConditionsScrollArea});

    m_pendingStartTimer = new QTimer(this);
    m_pendingStartTimer->setInterval(kPendingStartTickMs);
    connect(m_pendingStartTimer, &QTimer::timeout, this, &MainWindow::onPendingStartTick);

    // The close buttons lead back to the start page, which is the neutral state; the
    // results card's is wired with the card, the test pages' with the NEW TEST list.
    connect(ui->closeComparePushButton, &QPushButton::clicked, this, &MainWindow::showStartPage);

    // The start page repeats the header's Connect and the newest test of the list, and
    // leads from a device that is missing to the settings it depends on.
    connect(ui->StartConnectPushButton, &QPushButton::clicked, this, &MainWindow::onConnectClicked);
    connect(ui->StartOpenLastPushButton, &QPushButton::clicked, this,
            &MainWindow::openLatestResult);
    for (QPushButton *button :
         {ui->StartInterfaceConfigurePushButton, ui->StartActuatorConfigurePushButton,
          ui->StartTestbenchConfigurePushButton}) {
        // A row that comes and goes must not shift the texts beside it.
        QSizePolicy policy = button->sizePolicy();
        policy.setRetainSizeWhenHidden(true);
        button->setSizePolicy(policy);
        connect(button, &QPushButton::clicked, this, [this] { openPreferences(true); });
    }

    showPage(ui->page1_start);
}

void MainWindow::setupPlotUi()
{
    m_getKtPlot = new LivePlotController(this);
    m_torqueDevPlot = new LivePlotController(this);
    m_perfPlot = new LivePlotController(this);
    m_bwPlot = new LivePlotController(this);
    m_freqRespPlot = new LivePlotController(this);
    m_trajRespPlot = new LivePlotController(this);
    m_liveTestPlot = new LivePlotController(this);
    m_resultsPlot = new ResultPlotController(this);
    m_comparePlot = new ResultPlotController(this);

    // The placeholders from the .ui are bare native widgets; each controller installs
    // its own layout and QCustomPlot on the one it is given.
    m_getKtPlot->setupPlot(ui->GetKtLivePlotLabel);
    m_torqueDevPlot->setupPlot(ui->TorqueDevLivePlotLabel);
    m_perfPlot->setupPlot(ui->PerfLivePlotLabel);
    m_bwPlot->setupPlot(ui->BwLivePlotLabel);
    m_freqRespPlot->setupPlot(ui->FreqRespLivePlotLabel);
    m_trajRespPlot->setupPlot(ui->TrajRespLivePlotLabel);
    m_liveTestPlot->setupPlot(ui->TrajRespLivePlotLabel_2);
    m_resultsPlot->setupPlot(ui->ResultsPlotLabel);
    m_comparePlot->setupPlot(ui->ComparePlotLabel);
    connect(ui->CrosshairPushButton, &QPushButton::toggled, m_resultsPlot,
            &ResultPlotController::setCrosshairEnabled);
    connect(ui->CrosshairPushButton_2, &QPushButton::toggled, m_comparePlot,
            &ResultPlotController::setCrosshairEnabled);
    connect(ui->FitPushButton, &QPushButton::clicked, m_resultsPlot,
            &ResultPlotController::resetView);
    connect(ui->FitPushButton_2, &QPushButton::clicked, m_comparePlot,
            &ResultPlotController::resetView);
    connect(ui->CrosshairPltBtn, &QPushButton::toggled, m_liveTestPlot,
            &LivePlotController::setCrosshairEnabled);
    connect(ui->FitPltBtn, &QPushButton::clicked, m_liveTestPlot,
            &LivePlotController::fitToData);

    const QVector<PlotSignal> pageSignals = testPageSignals();
    const QVector<QPair<QComboBox *, LivePlotController *>> pageCombos = {
        {ui->GetKtLiveSignalComboBox, m_getKtPlot},
        {ui->TorqueDevLiveSignalComboBox, m_torqueDevPlot},
        {ui->PerfLiveSignalComboBox, m_perfPlot},
        {ui->BwLiveSignalComboBox, m_bwPlot},
        {ui->FreqRespLiveSignalComboBox, m_freqRespPlot},
        {ui->TrajRespLiveSignalComboBox, m_trajRespPlot},
    };
    for (const auto &[combo, plot] : pageCombos) {
        fillLiveSignalCombo(combo, pageSignals);
        connect(combo, &QComboBox::currentIndexChanged, this,
                [this, combo, plot] { onLiveSignalChanged(combo, plot); });
    }

    fillLiveSignalCombo(ui->DataTypeLiveSignalComboBox, liveTestSignals());
    connect(ui->DataTypeLiveSignalComboBox, &QComboBox::currentIndexChanged, this,
            [this] { onLiveSignalChanged(ui->DataTypeLiveSignalComboBox, m_liveTestPlot); });

    // Measuring by clicking the plot is only allowed while it is paused, so pause is
    // wired here and the measurement itself arrives with the Live Test panel.
    ui->PausePltBtn->setCheckable(true);
    connect(ui->PausePltBtn, &QPushButton::toggled, this, &MainWindow::setLivePlotPaused);
    setMeasurementReadoutVisible(ui->PausePltBtn->isChecked());
    ui->FitPltBtn->setEnabled(ui->PausePltBtn->isChecked());

    m_trajPreview = new SignalPreview(this);
    m_freqPreview = new SignalPreview(this);
    m_bwPreview = new SignalPreview(this);
    m_getKtPreview = new SignalPreview(this);
    m_torqueDevPreview = new SignalPreview(this);
    m_trajPreview->setupPlot(ui->TrajRespPreviewPlotLabel);
    m_freqPreview->setupPlot(ui->FreqRespPreviewPlotLabel);
    m_bwPreview->setupPlot(ui->BwPreviewPlotLabel);
    m_getKtPreview->setupPlot(ui->GetKtPreviewPlotLabel);
    m_torqueDevPreview->setupPlot(ui->TorqueDevPreviewPlotLabel);

    // The previews follow the conditions as they are typed. A burst of changes (a
    // held arrow key, conditions restored from the config) is drawn once.
    m_previewTimer = new QTimer(this);
    m_previewTimer->setSingleShot(true);
    m_previewTimer->setInterval(50);
    connect(m_previewTimer, &QTimer::timeout, this, &MainWindow::updateSignalPreviews);
    for (QGroupBox *page : {ui->TrajRespGroupBox, ui->FreqRespGroupBox, ui->BwGroupBox,
                            ui->GetKtGroupBox, ui->TorqueDevGroupBox, ui->PerfGroupBox}) {
        for (QSpinBox *box : page->findChildren<QSpinBox *>())
            connect(box, &QSpinBox::valueChanged, m_previewTimer, qOverload<>(&QTimer::start));
        for (QDoubleSpinBox *box : page->findChildren<QDoubleSpinBox *>()) {
            connect(box, &QDoubleSpinBox::valueChanged, m_previewTimer,
                    qOverload<>(&QTimer::start));
        }
        for (QRadioButton *button : page->findChildren<QRadioButton *>())
            connect(button, &QRadioButton::toggled, m_previewTimer, qOverload<>(&QTimer::start));
        for (QCheckBox *box : page->findChildren<QCheckBox *>())
            connect(box, &QCheckBox::toggled, m_previewTimer, qOverload<>(&QTimer::start));
    }
}

void MainWindow::updateSignalPreviews()
{
    const AngleUnit unit = angleUnit();

    // The spec carries the drive's units; the preview shows the amplitude as typed.
    if (validateTrajRespConditions()) {
        TrajRespSpec spec = collectTrajRespSpec();
        spec.amplitude = ui->TrajRespAmplitudeSpinBox->value();
        m_trajPreview->setCurve(SignalPreview::trajRespCurve(spec),
                                SignalPreview::valueLabel(spec.ref, unit));
        ui->TrajRespPreviewSummaryLabel->setText(
                tr("Duration: %1").arg(durationText(spec.duration())));
    } else {
        m_trajPreview->clear();
        ui->TrajRespPreviewSummaryLabel->clear();
    }

    if (validateFreqRespConditions()) {
        const FreqRespSpec spec = collectFreqRespSpec();
        m_freqPreview->setCurve(SignalPreview::sweepCurve(spec), SignalPreview::frequencyLabel());
        ui->FreqRespPreviewSummaryLabel->setText(tr("%1 frequencies · Duration: %2")
                                                         .arg(spec.frequencies.size())
                                                         .arg(durationText(spec.duration())));
    } else {
        m_freqPreview->clear();
        ui->FreqRespPreviewSummaryLabel->clear();
    }

    // Every pair of the grid sends the same sweep; one of them stands for all.
    const BandwidthSpec bandwidth = collectBandwidthSpec();
    if (validateBandwidthConditions() && bandwidth.pairCount() > 0) {
        FreqRespSpec sweep;
        sweep.frequencies = bandwidth.frequencies;
        m_bwPreview->setCurve(SignalPreview::sweepCurve(sweep), SignalPreview::frequencyLabel());
        ui->BwPreviewSummaryLabel->setText(
                bandwidth.pairCount() == 1
                        ? tr("Duration: %1").arg(durationText(sweep.duration()))
                        : tr("One of %1 runs · %2 each")
                                  .arg(bandwidth.pairCount())
                                  .arg(durationText(sweep.duration())));
    } else {
        m_bwPreview->clear();
        ui->BwPreviewSummaryLabel->clear();
    }

    const GetKtSpec getKt = collectGetKtSpec();
    if (validateGetKtConditions() && getKt.stepCount() > 0) {
        m_getKtPreview->setCurve(SignalPreview::getKtCurve(getKt), SignalPreview::currentLabel(),
                                 SignalPreview::getKtWindows(getKt));
        ui->GetKtPreviewSummaryLabel->setText(tr("Steps: %1 · Duration: %2")
                                                      .arg(getKt.stepCount())
                                                      .arg(durationText(getKt.duration())));
        ui->GetKtPreviewNoteLabel->setText(
                tr("Shaded: the averaged part of each half-wave. kt is set to 1.0 for the test "
                   "and restored afterwards."));
    } else {
        m_getKtPreview->clear();
        ui->GetKtPreviewSummaryLabel->clear();
        ui->GetKtPreviewNoteLabel->clear();
    }

    const TorqueDevSpec torqueDev = collectTorqueDevSpec();
    if (validateTorqueDevConditions() && torqueDev.stepCount() > 0) {
        m_torqueDevPreview->setCurve(SignalPreview::torqueDevCurve(torqueDev),
                                     SignalPreview::valueLabel(RefValue::Torque, unit),
                                     SignalPreview::torqueDevWindows(torqueDev));
        ui->TorqueDevPreviewSummaryLabel->setText(tr("Steps: %1 · Duration: %2")
                                                          .arg(torqueDev.stepCount())
                                                          .arg(durationText(torqueDev.duration())));
        ui->TorqueDevPreviewNoteLabel->setText(
                tr("Shaded: the averaged part of each direction. The torque is commanded "
                   "with the kt the actuator holds."));
    } else {
        m_torqueDevPreview->clear();
        ui->TorqueDevPreviewSummaryLabel->clear();
        ui->TorqueDevPreviewNoteLabel->clear();
    }

    // The time the bench is rebuilt by hand before each stage cannot be known.
    if (validatePerfConditions()) {
        const PerfConditions perf = collectPerfConditions();
        const perf_preview::Preview preview = perf_preview::build(
                perf, unit, perf.stallMaxCurrent < m_config.safety.stall_max_current,
                m_config.ui.theme);
        ui->PerfPreviewStagesLabel->setText(preview.html);
        ui->PerfPreviewSummaryLabel->setText(tr("Stages: %1 · Duration: %2 + bench setup")
                                                     .arg(preview.stageCount)
                                                     .arg(durationText(preview.duration)));
    } else {
        ui->PerfPreviewStagesLabel->clear();
        ui->PerfPreviewSummaryLabel->clear();
    }
}

void MainWindow::setupSpinBoxesUi()
{
    // A dot decimal separator whatever the interface language is, so what is typed
    // matches what is written to YAML and CSV.
    spinbox_setup::applyCLocale(this);

    const QVector<QPair<QRadioButton *, void (MainWindow::*)()>> refRadios = {
        {ui->FreqRespRefPositionRadioButton, &MainWindow::refreshFreqRespUnits},
        {ui->FreqRespRefPositionVelocityRadioButton, &MainWindow::refreshFreqRespUnits},
        {ui->FreqRespRefVelocityRadioButton, &MainWindow::refreshFreqRespUnits},
        {ui->FreqRespRefTorqueRadioButton, &MainWindow::refreshFreqRespUnits},
        {ui->BwRefPositionRadioButton, &MainWindow::refreshBandwidthUnits},
        {ui->BwRefPositionVelocityRadioButton, &MainWindow::refreshBandwidthUnits},
        {ui->BwRefVelocityRadioButton, &MainWindow::refreshBandwidthUnits},
        {ui->TrajRespRefPositionRadioButton, &MainWindow::refreshTrajRespUnits},
        {ui->TrajRespRefVelocityRadioButton, &MainWindow::refreshTrajRespUnits},
        {ui->TrajRespRefTorqueRadioButton, &MainWindow::refreshTrajRespUnits},
    };
    for (const auto &[radio, handler] : refRadios) {
        connect(radio, &QRadioButton::toggled, this, [this, handler](bool checked) {
            if (checked && !m_updatingWidgets)
                (this->*handler)();
        });
    }

    // Performance drives the shaft by velocity only, so its reference never changes
    // units and is configured once.
    spinbox_setup::configureAngularVelocity(ui->PerfRefVelocitySpinBox, angleUnit(),
                                            m_driveLimits, false);

    for (const auto &[slider, box] : conditionSliders())
        spinbox_setup::pairWithSlider(slider, box);
    spinbox_setup::pairWithSlider(ui->TrajRespNPerSlider, ui->TrajRespNPerSpinBox);
}

void MainWindow::setupLiveTestUi()
{
    const QVector<QPair<QSlider *, QDoubleSpinBox *>> pairs = {
        {ui->MitStepPosSlider, ui->MitStepPosDoubleSpinBox},
        {ui->MitStepVelSlider, ui->MitStepVelDoubleSpinBox},
        {ui->MitStepTorqSlider, ui->MitStepTorqDoubleSpinBox},
        {ui->MitStepKpSlider, ui->MitStepKpDoubleSpinBox},
        {ui->MitStepKdSlider, ui->MitStepKdDoubleSpinBox},
        {ui->MitTrajAmpSlider, ui->MitTrajAmpDoubleSpinBox},
        {ui->MitTrajFreqSlider, ui->MitTrajFreqDoubleSpinBox},
        {ui->MitTrajKpSlider, ui->MitTrajKpDoubleSpinBox},
        {ui->MitTrajKdSlider, ui->MitTrajKdDoubleSpinBox},
        // Despite its name this is the brake current spin box, not a group box.
        {ui->brakeCurrentSlider, ui->brakeCurrentGroupBox},
    };
    for (const auto &[slider, box] : pairs)
        spinbox_setup::pairWithSlider(slider, box);

    for (QRadioButton *radio : {ui->MitStepRadioBtn, ui->MitSinRadioBtn, ui->MitMeanderRadioBtn,
                                ui->MitTriangleRadioBtn}) {
        connect(radio, &QRadioButton::toggled, this, [this](bool checked) {
            if (!checked)
                return;
            syncMitTargetsStack();
            onLiveParamsEdited();
        });
    }

    for (QRadioButton *radio : {ui->MitTrajPositionRadioBtn, ui->MitTrajVelocityRadioBtn,
                                ui->MitTrajTorqueRadioBtn}) {
        connect(radio, &QRadioButton::toggled, this, [this](bool checked) {
            if (!checked || m_updatingWidgets)
                return;
            onMitTrajectoryKindChanged();
            onLiveParamsEdited();
        });
    }

    // Every control of the set-point reaches a running drive at once.
    for (QDoubleSpinBox *box :
         {ui->MitStepPosDoubleSpinBox, ui->MitStepVelDoubleSpinBox, ui->MitStepTorqDoubleSpinBox,
          ui->MitStepKpDoubleSpinBox, ui->MitStepKdDoubleSpinBox, ui->MitTrajAmpDoubleSpinBox,
          ui->MitTrajFreqDoubleSpinBox, ui->MitTrajKpDoubleSpinBox, ui->MitTrajKdDoubleSpinBox}) {
        connect(box, &QDoubleSpinBox::valueChanged, this, &MainWindow::onLiveParamsEdited);
    }
    connect(ui->MitDerivativeCheckBox, &QCheckBox::toggled, this,
            &MainWindow::onLiveParamsEdited);
    // The brake follows the box on the fly as well, but only reaches the brake between
    // Run and Stop.
    connect(ui->brakeCurrentGroupBox, &QDoubleSpinBox::valueChanged, this, [this](double amps) {
        if (m_liveSession)
            m_liveSession->setBrakeCurrent(m_benchBrakeConnected ? amps : 0.0);
    });

    // The stack is synchronised at start-up too, not only on a later toggle, so the
    // panel opens showing the page its radio button already selects.
    syncMitTargetsStack();
    onMitTrajectoryKindChanged();

    m_registerPanel = new RegisterPanel(this);
    m_registerPanel->addBinding(registers::kTorqueConstant, ui->TorqueConstDoubleSpinBox,
                                ui->ArrowKtLabel);
    m_registerPanel->addBinding(registers::kCurrentKp, ui->CurrentKpDoubleSpinBox, ui->label_8);
    m_registerPanel->addBinding(registers::kCurrentKi, ui->CurrentKiDoubleSpinBox, ui->label_9);
    m_registerPanel->addBinding(registers::kCurrentKd, ui->CurrentKdDoubleSpinBox, ui->label_10);
    connect(ui->WriteRegisterLiveTestPushButton, &QPushButton::clicked, this,
            &MainWindow::onWriteLiveRegistersClicked);

    m_writeGraceTimer = new QTimer(this);
    m_writeGraceTimer->setSingleShot(true);
    m_restartTimer = new QTimer(this);
    m_restartTimer->setSingleShot(true);
    connect(m_restartTimer, &QTimer::timeout, this, &MainWindow::onRestartWaitExpired);
    // Gives up waiting for is_on = false; closing the link still sends it, unconfirmed.
    m_disconnectTimer = new QTimer(this);
    m_disconnectTimer->setSingleShot(true);
    m_disconnectTimer->setInterval(kCloseWaitMs);
    connect(m_disconnectTimer, &QTimer::timeout, this, &MainWindow::disconnectLink);

    m_liveSession = new LiveTestSession(m_link, m_benchLink, this);
    connect(m_liveSession, &LiveTestSession::stateChanged, this,
            &MainWindow::onLiveSessionStateChanged);
    connect(m_liveSession, &LiveTestSession::setpointsProduced, this,
            &MainWindow::onLiveSetpoints);
    connect(m_liveSession, &LiveTestSession::statusMessage, this,
            &MainWindow::showStatusMessage);
    connect(m_liveSession, &LiveTestSession::startFailed, this, [this](const QString &reason) {
        showStatusMessage(reason);
        QMessageBox::critical(this, tr("Live Test"), reason);
    });
    connect(m_liveSession, &LiveTestSession::aborted, this, [this](const QString &reason) {
        const QString text = tr("Live Test was stopped: %1").arg(reason);
        showStatusMessage(text);
        // Deferred: the abort may come from inside a register answer.
        QTimer::singleShot(0, this, [this, text] {
            QMessageBox::warning(this, tr("Live Test stopped"), text);
        });
    });
    connect(ui->RunLiveTestPushButton, &QPushButton::clicked, this,
            &MainWindow::onRunLiveTestClicked);

    m_liveTestPlot->setMeasurementEnabled(true);
    connect(m_liveTestPlot, &LivePlotController::measurementChanged, this,
            &MainWindow::onMeasurementChanged);
    onMeasurementChanged(PlotMeasurement{});
}

void MainWindow::setupSaveUi()
{
    connect(ui->SaveAsPushButton, &QPushButton::clicked, this, &MainWindow::onResultsSaveClicked);
    connect(ui->CompareSaveAsPushButton, &QPushButton::clicked, this,
            &MainWindow::onCompareSaveClicked);

    connect(ui->SavePltBtn, &QPushButton::clicked, this, [this] {
        SaveFileDialog dialog(this);
        dialog.setDefaults(m_config.ui, m_config.ui.theme);
        dialog.setSuggestedName(QStringLiteral("live_test"));
        if (dialog.exec() != QDialog::Accepted)
            return;
        const SaveFileDialog::Options options = dialog.options();
        if (options.path.isEmpty()) {
            showStatusMessage(tr("No file was selected."));
            return;
        }
        if (!confirmOverwrite({options.path}))
            return;
        QString error;
        bool ok = false;
        switch (options.format) {
        case SaveFileDialog::Format::Csv:
            ok = m_liveTestPlot->saveCsv(options.path, &error);
            break;
        case SaveFileDialog::Format::Png:
            ok = m_liveTestPlot->saveImage(options.path, plot_export::ImageFormat::Png,
                                           options.theme, options.dpi, &error);
            break;
        case SaveFileDialog::Format::Jpg:
            ok = m_liveTestPlot->saveImage(options.path, plot_export::ImageFormat::Jpg,
                                           options.theme, options.dpi, &error);
            break;
        case SaveFileDialog::Format::Svg:
            ok = m_liveTestPlot->saveImage(options.path, plot_export::ImageFormat::Svg,
                                           options.theme, options.dpi, &error);
            break;
        }
        showStatusMessage(ok ? tr("Saved to %1.").arg(options.path) : error);
        if (!ok)
            QMessageBox::warning(this, tr("Save plot"), error);
    });
}

// --- settings, theme and language ---------------------------------------------------

void MainWindow::loadSettings()
{
    m_configPath = ConfigManager::resolveConfigFilePath();

    QString message;
    ConfigManager::LoadStatus status = ConfigManager::LoadStatus::Loaded;
    m_config = ConfigManager::loadConfig(m_configPath, &message, &status);
    if (status != ConfigManager::LoadStatus::Loaded)
        showStatusMessage(message);

    // Restore the window geometry only if it still lands on an attached screen: a
    // position saved on a monitor that is now unplugged would open off-screen.
    const QRect stored(m_config.window.x, m_config.window.y, m_config.window.width,
                       m_config.window.height);
    const QScreen *target = nullptr;
    for (const QScreen *screen : QGuiApplication::screens()) {
        if (screen->availableGeometry().intersects(stored)) {
            target = screen;
            break;
        }
    }
    // A size saved on a larger monitor, or the default on a small one, is cut to the
    // screen: otherwise the bottom of the window, Run Test with it, is out of reach.
    const QRect available = (target ? target : QGuiApplication::primaryScreen())
                                    ->availableGeometry();
    QRect bounds(stored.topLeft(), stored.size().boundedTo(available.size()));
    if (target) {
        bounds.moveRight(qMin(bounds.right(), available.right()));
        bounds.moveBottom(qMin(bounds.bottom(), available.bottom()));
        bounds.moveTopLeft({qMax(bounds.left(), available.left()),
                            qMax(bounds.top(), available.top())});
        setGeometry(bounds);
    } else {
        resize(bounds.size());
    }
    if (m_config.window.maximized)
        showMaximized();

    restoreConditions();
    applyUiSettings();
}

void MainWindow::saveSettings()
{
    // normalGeometry() is the size the window would return to; geometry() while
    // maximized would store the screen size and lose the user's real layout.
    const QRect geo = isMaximized() ? normalGeometry() : geometry();
    m_config.window.x = geo.x();
    m_config.window.y = geo.y();
    m_config.window.width = geo.width();
    m_config.window.height = geo.height();
    m_config.window.maximized = isMaximized();

    storeConditions();

    QString error;
    if (!ConfigManager::saveConfig(m_configPath, m_config, &error))
        showStatusMessage(error);
}

void MainWindow::applyUiSettings()
{
    auto *application = qobject_cast<QApplication *>(QCoreApplication::instance());
    if (application)
        ThemeManager::applyApplicationTheme(*application, m_config.ui);

    const AngleUnit unit = angleUnit();
    for (LivePlotController *plot : {m_getKtPlot, m_torqueDevPlot, m_perfPlot, m_bwPlot,
                                     m_freqRespPlot, m_trajRespPlot, m_liveTestPlot}) {
        plot->applySettings(m_config.ui);
        plot->applyTheme(m_config.ui.theme);
        plot->setAngleUnit(unit);
    }
    for (ResultPlotController *plot : {m_resultsPlot, m_comparePlot}) {
        plot->applySettings(m_config.ui);
        plot->applyTheme(m_config.ui.theme);
    }
    m_resultsCard->setAngleUnit(unit);
    m_resultsCard->setDecimals(m_config.ui.result_decimals);
    m_compare->setAngleUnit(unit);
    m_compare->setDecimals(m_config.ui.result_decimals);
    m_compare->applyTheme();

    const QColor restoreNormal = ThemeManager::restoreIconColor(m_config.ui.theme);
    const QColor restoreHover = ThemeManager::restoreIconHoverColor(m_config.ui.theme);
    for (RestoreLabel *label : findChildren<RestoreLabel *>())
        label->applyColors(restoreNormal, restoreHover);

    for (SignalPreview *preview :
         {m_trajPreview, m_freqPreview, m_bwPreview, m_getKtPreview, m_torqueDevPreview})
        preview->applySettings(m_config.ui);
    updatePauseButton();
    const QIcon closeIcon = ThemeManager::icon(QStringLiteral("close_white"), m_config.ui.theme, 14);
    for (QPushButton *button : {ui->closePage2PushButton, ui->closeComparePushButton})
        button->setIcon(closeIcon);
    for (const NewTestButton &entry : std::as_const(m_newTestButtons))
        entry.close->setIcon(closeIcon);
    ui->PreferencesPushButton->setIcon(
            ThemeManager::icon(QStringLiteral("settings_white"), m_config.ui.theme, 18));
    const QIcon crosshairIcon =
            ThemeManager::icon(QStringLiteral("crosshair_white"), m_config.ui.theme, 20);
    const QIcon fitIcon = ThemeManager::icon(QStringLiteral("home_white"), m_config.ui.theme, 20);
    const QIcon saveIcon = ThemeManager::icon(QStringLiteral("save_white"), m_config.ui.theme, 20);
    for (QPushButton *button :
         {ui->SaveAsPushButton, ui->CompareSaveAsPushButton, ui->SavePltBtn})
        button->setIcon(saveIcon);
    for (QPushButton *button :
         {ui->CrosshairPushButton, ui->CrosshairPushButton_2, ui->CrosshairPltBtn})
        button->setIcon(crosshairIcon);
    for (QPushButton *button : {ui->FitPushButton, ui->FitPushButton_2, ui->FitPltBtn})
        button->setIcon(fitIcon);
    // The fold arrow of Drive registers points down while the section is open.
    QIcon foldArrow;
    foldArrow.addPixmap(ThemeManager::icon(QStringLiteral("chevron_right_white"),
                                           m_config.ui.theme, 12).pixmap(12),
                        QIcon::Normal, QIcon::Off);
    foldArrow.addPixmap(ThemeManager::icon(QStringLiteral("chevron_down_white"),
                                           m_config.ui.theme, 12).pixmap(12),
                        QIcon::Normal, QIcon::On);
    ui->TrajRespRegistersToggleButton->setIcon(foldArrow);
    ui->LogoLabel->setPixmap(ThemeManager::logo(m_config.ui.theme, kLogoHeight,
                                                ui->LogoLabel->devicePixelRatioF()));
    // The dates in the recent-results list carry the theme's secondary text colour.
    populateTestList(selectedTestFolder());

    // Values typed in the old unit are converted rather than reinterpreted: 90 deg
    // must not become 90 rad, least of all on a drive Live Test is moving. They are
    // read before the new ranges are applied, which would clamp them.
    QVector<QPair<QDoubleSpinBox *, double>> angular;
    const bool unitChanged = m_haveAppliedAngleUnit && m_appliedAngleUnit != unit;
    if (unitChanged) {
        for (QDoubleSpinBox *box : angularEditors())
            angular.append({box, box->value()});
    }

    // A lower limit clamps a current already typed in, and through it the brake of a
    // Live Test that is running. The slider follows in refreshDriveDependentRanges().
    ui->brakeCurrentGroupBox->setMaximum(m_config.bench.max_brake_current);
    refreshPerfRanges();

    // The angle unit reaches the spin boxes through the same path a Reference Value
    // change does.
    refreshDriveDependentRanges();

    if (unitChanged) {
        m_updatingWidgets = true;
        for (const auto &[box, value] : std::as_const(angular))
            box->setValue(units::fromRadians(units::toRadians(value, m_appliedAngleUnit), unit));
        m_updatingWidgets = false;
        onLiveParamsEdited();
    }
    m_appliedAngleUnit = unit;
    m_haveAppliedAngleUnit = true;
    // The previews are drawn in the angle unit.
    m_previewTimer->start();
    updateTrajRespTexts();
    updateFreqRespTexts();
    updateBandwidthTexts();
    lockConnectButtonWidth();
}

QVector<QDoubleSpinBox *> MainWindow::angularEditors() const
{
    // Bandwidth has no torque reference, so its amplitude is always an angle or an
    // angular velocity.
    QVector<QDoubleSpinBox *> boxes = {ui->MitStepPosDoubleSpinBox, ui->MitStepVelDoubleSpinBox,
                                       ui->PerfRefVelocitySpinBox, ui->BwAmplitudeSpinBox};
    if (!ui->MitTrajTorqueRadioBtn->isChecked())
        boxes << ui->MitTrajAmpDoubleSpinBox;
    if (!ui->FreqRespRefTorqueRadioButton->isChecked())
        boxes << ui->FreqRespAmplitudeSpinBox;
    if (!ui->TrajRespRefTorqueRadioButton->isChecked())
        boxes << ui->TrajRespAmplitudeSpinBox;
    return boxes;
}

QVector<QPair<QSlider *, QDoubleSpinBox *>> MainWindow::conditionSliders() const
{
    return {
        {ui->GetKtFirstTorqueSlider, ui->GetKtFirstTorqueSpinBox},
        {ui->GetKtLastTorqueSlider, ui->GetKtLastTorqueSpinBox},
        {ui->GetKtStepSlider, ui->GetKtStepSpinBox},
        {ui->TorqueDevFirstTorqueSlider, ui->TorqueDevFirstTorqueSpinBox},
        {ui->TorqueDevLastTorqueSlider, ui->TorqueDevLastTorqueSpinBox},
        {ui->TorqueDevStepSlider, ui->TorqueDevStepSpinBox},
        {ui->PerfFirstExtCurrentSlider, ui->PerfFirstExtCurrentSpinBox},
        {ui->PerfLastExtCurrentSlider, ui->PerfLastExtCurrentSpinBox},
        {ui->PerfStepSlider, ui->PerfStepSpinBox},
        {ui->PerfRefVelocitySlider, ui->PerfRefVelocitySpinBox},
        {ui->PerfKdSlider, ui->PerfKdSpinBox},
        {ui->BwAmplitudeSlider, ui->BwAmplitudeSpinBox},
        {ui->BwFirstFreqSlider, ui->BwFirstFreqSpinBox},
        {ui->BwLastFreqSlider, ui->BwLastFreqSpinBox},
        {ui->BwStepFreqSlider, ui->BwStepFreqSpinBox},
        {ui->BwFirstKpSlider, ui->BwFirstKpSpinBox},
        {ui->BwLastKpSlider, ui->BwLastKpSpinBox},
        {ui->BwStepKpSlider, ui->BwStepKpSpinBox},
        {ui->BwFirstKdSlider, ui->BwFirstKdSpinBox},
        {ui->BwLastKdSlider, ui->BwLastKdSpinBox},
        {ui->BwStepKdSlider, ui->BwStepKdSpinBox},
        {ui->FreqRespAmplitudeSlider, ui->FreqRespAmplitudeSpinBox},
        {ui->FreqRespFirstFreqSlider, ui->FreqRespFirstFreqSpinBox},
        {ui->FreqRespLastFreqSlider, ui->FreqRespLastFreqSpinBox},
        {ui->FreqRespStepSlider, ui->FreqRespStepSpinBox},
        {ui->FreqRespKpSlider, ui->FreqRespKpSpinBox},
        {ui->FreqRespKdSlider, ui->FreqRespKdSpinBox},
        {ui->TrajRespAmplitudeSlider, ui->TrajRespAmplitudeSpinBox},
        {ui->TrajRespFreqSlider, ui->TrajRespFreqSpinBox},
        {ui->TrajRespKpSlider, ui->TrajRespKpSpinBox},
        {ui->TrajRespKdSlider, ui->TrajRespKdSpinBox},
    };
}

void MainWindow::syncConditionSliders()
{
    // A spin box has no signal for a new range or enabled state, and the units code
    // writes ranges and zeroed gains with the signals blocked.
    for (const auto &[slider, box] : conditionSliders()) {
        spinbox_setup::syncSliderRange(slider, box);
        slider->setEnabled(box->isEnabled());
    }
    spinbox_setup::syncSliderRange(ui->TrajRespNPerSlider, ui->TrajRespNPerSpinBox);
    ui->TrajRespNPerSlider->setEnabled(ui->TrajRespNPerSpinBox->isEnabled());
}

void MainWindow::refreshDriveDependentRanges()
{
    refreshFreqRespUnits();
    refreshBandwidthUnits();
    refreshTrajRespUnits();
    refreshLiveTestUnits();
    refreshGetKtRanges();
    refreshTorqueDevRanges();
    spinbox_setup::configureAngularVelocity(ui->PerfRefVelocitySpinBox, angleUnit(),
                                            m_driveLimits, false);
    syncConditionSliders();
    // The Stall stage of Performance follows max_i.
    m_previewTimer->start();
}

AngleUnit MainWindow::angleUnit() const
{
    return units::angleUnitFromString(m_config.ui.angle_unit);
}

void MainWindow::retranslateDynamicTexts()
{
    updatePauseButton();
    m_previewTimer->start();
    for (LivePlotController *plot : {m_getKtPlot, m_torqueDevPlot, m_perfPlot, m_bwPlot,
                                     m_freqRespPlot, m_trajRespPlot, m_liveTestPlot}) {
        plot->retranslate();
    }
    for (ResultPlotController *plot : {m_resultsPlot, m_comparePlot})
        plot->retranslate();
    // retranslateUi() has put the designer's sample texts back on page2_results and
    // page3_compare.
    m_resultsCard->retranslate();
    m_compare->retranslate();
    retranslateNewTestButtons();

    // The signal combos are filled from code, so QEvent::LanguageChange does not
    // reach their entries. Rewriting the text keeps the selection and the item data.
    const QVector<QComboBox *> combos = {
        ui->GetKtLiveSignalComboBox,    ui->TorqueDevLiveSignalComboBox,
        ui->PerfLiveSignalComboBox,     ui->BwLiveSignalComboBox,
        ui->FreqRespLiveSignalComboBox,
        ui->TrajRespLiveSignalComboBox, ui->DataTypeLiveSignalComboBox,
    };
    for (QComboBox *combo : combos) {
        const QSignalBlocker blocker(combo);
        for (int i = 0; i < combo->count(); ++i) {
            const auto signal = static_cast<PlotSignal>(combo->itemData(i).toInt());
            combo->setItemText(i, plotSignalName(signal));
        }
    }

    // retranslateUi() has just reset the suffixes the .ui declares, so the ones that
    // follow Reference Value and the angle unit are applied again.
    refreshFreqRespUnits();
    refreshBandwidthUnits();
    refreshTrajRespUnits();
    refreshLiveTestUnits();

    // It also put back the placeholder texts of the header, the start page, the
    // measurement labels and the Run button.
    onMeasurementChanged(m_measurement);
    onLiveSessionStateChanged();
    updateTrajRespTexts();
    updateFreqRespTexts();
    updateBandwidthTexts();
    updateGetKtTexts();
    updateTorqueDevTexts();
    updatePerfTexts();
    ui->verLbl->setText(QStringLiteral("v") + QStringLiteral(VBDRIVEANALYZER_VERSION));
    lockConnectButtonWidth();
    updateHeaderLabels();
    updateUiState();
}

void MainWindow::changeEvent(QEvent *event)
{
    QMainWindow::changeEvent(event);
    if (event->type() != QEvent::LanguageChange)
        return;
    ui->retranslateUi(this);
    retranslateDynamicTexts();
}

// --- navigation ---------------------------------------------------------------------

void MainWindow::showPage(QWidget *page)
{
    if (!page)
        return;
    QWidget *previous = ui->MainStackedWidget->currentWidget();
    // Leaving the panel ends the run: the drive is never left moving on a set-point
    // that is no longer on screen.
    if (previous == ui->page9_newLiveTest && page != previous && m_liveSession
        && m_liveSession->isActive()) {
        m_liveSession->stop();
    }
    ui->MainStackedWidget->setCurrentWidget(page);
    // The card is put away with its page; the list no longer points at it.
    if (previous == ui->page2_results && page != previous && m_resultsCard) {
        m_resultsCard->close();
        ui->TestListTreeWidget->clearSelection();
    }
    // Leaving compare mode gives the list its usual behaviour back: every test of
    // the type can be clicked, and a click opens its card.
    if (previous == ui->page3_compare && page != previous && m_compare) {
        m_compare->close();
        populateTestList();
        ui->TestListTreeWidget->clearSelection();
    }
    // The registers are read on opening, unless edits that were not written yet are
    // waiting there: coming back to the panel must not throw them away.
    if (page == ui->page9_newLiveTest && previous != page && m_registerPanel
        && m_registerPanel->pendingWrites().isEmpty()) {
        refreshLiveRegisters();
    }
    // Trajectory Response starts from what the drive runs with: its torque constant
    // and current-loop gains are read into the panel whenever it is opened.
    if (page == ui->page8_newTrajResp && previous != page) {
        refreshTrajRespRegisters();
        // Opening the panel starts a new test: the progress of the previous one is
        // put away until Run Test.
        if (!m_trajSession->isActive() && !m_trajSaveWatcher->isRunning())
            showRunSide(ui->TrajRespRunLayout, ui->TrajRespPreviewHeaderLayout,
                    ui->TrajRespPreviewPlotLabel, false);
    }
    if (page == ui->page7_newFreqResp && previous != page && !m_freqSession->isActive()
        && !m_freqSaveWatcher->isRunning()) {
        showRunSide(ui->FreqRespRunLayout, ui->FreqRespPreviewHeaderLayout,
                    ui->FreqRespPreviewPlotLabel, false);
    }
    if (page == ui->page6_newBandwidth && previous != page && !m_bwSession->isActive()
        && !m_bwSaveWatcher->isRunning()) {
        showRunSide(ui->BwRunLayout, ui->BwPreviewHeaderLayout,
                    ui->BwPreviewPlotLabel, false);
    }
    if (page == ui->page4_newGetKt && previous != page && !m_getKtSession->isActive()
        && !m_getKtSaveWatcher->isRunning()) {
        showRunSide(ui->GetKtRunLayout, ui->GetKtPreviewHeaderLayout,
                    ui->GetKtPreviewPlotLabel, false);
    }
    if (page == ui->page10_newTorqueDev && previous != page && !m_torqueDevSession->isActive()
        && !m_torqueDevSaveWatcher->isRunning()) {
        showRunSide(ui->TorqueDevRunLayout, ui->TorqueDevPreviewHeaderLayout,
                    ui->TorqueDevPreviewPlotLabel, false);
    }
    if (page == ui->page5_newPerformance && previous != page && !perfActive()
        && !m_perfSaveWatcher->isRunning()) {
        showRunSide(ui->PerfRunLayout, ui->PerfPreviewHeaderLayout,
                    ui->PerfPreviewStagesLabel, false);
    }
    syncNewTestButtons();
}

void MainWindow::syncNewTestButtons()
{
    QWidget *current = ui->MainStackedWidget->currentWidget();
    for (const NewTestButton &entry : std::as_const(m_newTestButtons))
        entry.button->setChecked(entry.page == current);
}

void MainWindow::showStartPage()
{
    showPage(ui->page1_start);
    updateUiState();
}

void MainWindow::retranslateNewTestButtons()
{
    for (const NewTestButton &entry : std::as_const(m_newTestButtons))
        entry.button->setText(QCoreApplication::translate("MainWindow", entry.title));
}

void MainWindow::onNewTestClicked(int index)
{
    const NewTestButton &entry = m_newTestButtons.at(index);
    // Live Test is nothing without a drive; it is opened once one is connected.
    if (entry.page == ui->page9_newLiveTest && !m_connected) {
        // The click has checked the entry; the page on screen has not changed.
        syncNewTestButtons();
        offerConnection(tr("Live Test"), entry.page, nullptr);
        return;
    }
    showPage(entry.page);
    updateUiState();
}

// --- test conditions ------------------------------------------------------------------

void MainWindow::restoreConditions()
{
    const LastConditions &c = m_config.last_conditions;
    m_updatingWidgets = true;

    ui->GetKtFirstTorqueSpinBox->setValue(c.get_kt.first_current);
    ui->GetKtLastTorqueSpinBox->setValue(c.get_kt.last_current);
    ui->GetKtStepSpinBox->setValue(c.get_kt.step_current);
    ui->TorqueDevFirstTorqueSpinBox->setValue(c.torque_deviation.first_torque);
    ui->TorqueDevLastTorqueSpinBox->setValue(c.torque_deviation.last_torque);
    ui->TorqueDevStepSpinBox->setValue(c.torque_deviation.step_torque);

    ui->PerfFirstExtCurrentSpinBox->setValue(c.performance.first_brake_current);
    ui->PerfLastExtCurrentSpinBox->setValue(c.performance.last_brake_current);
    ui->PerfStepSpinBox->setValue(c.performance.step_brake_current);
    ui->PerfRefVelocitySpinBox->setValue(c.performance.ref_velocity);
    ui->PerfKdSpinBox->setValue(c.performance.kd);
    ui->PerfStageNoLoadCheckBox->setChecked(c.performance.stage_no_load);
    ui->PerfStageLoadedCheckBox->setChecked(c.performance.stage_loaded);
    ui->PerfStageStallCheckBox->setChecked(c.performance.stage_stall);

    // Bandwidth has no torque reference; the configuration never holds one.
    checkRefValueRadio(static_cast<RefValue>(c.bandwidth.ref_value), ui->BwRefPositionRadioButton,
                       ui->BwRefPositionVelocityRadioButton, ui->BwRefVelocityRadioButton,
                       nullptr);
    ui->BwAmplitudeSpinBox->setValue(c.bandwidth.amplitude);
    ui->BwFirstFreqSpinBox->setValue(c.bandwidth.first_freq);
    ui->BwLastFreqSpinBox->setValue(c.bandwidth.last_freq);
    ui->BwStepFreqSpinBox->setValue(c.bandwidth.step_freq);
    ui->BwFirstKpSpinBox->setValue(c.bandwidth.first_kp);
    ui->BwLastKpSpinBox->setValue(c.bandwidth.last_kp);
    ui->BwStepKpSpinBox->setValue(c.bandwidth.step_kp);
    ui->BwFirstKdSpinBox->setValue(c.bandwidth.first_kd);
    ui->BwLastKdSpinBox->setValue(c.bandwidth.last_kd);
    ui->BwStepKdSpinBox->setValue(c.bandwidth.step_kd);

    checkRefValueRadio(static_cast<RefValue>(c.freq_resp.ref_value),
                       ui->FreqRespRefPositionRadioButton,
                       ui->FreqRespRefPositionVelocityRadioButton,
                       ui->FreqRespRefVelocityRadioButton, ui->FreqRespRefTorqueRadioButton);
    ui->FreqRespAmplitudeSpinBox->setValue(c.freq_resp.amplitude);
    ui->FreqRespFirstFreqSpinBox->setValue(c.freq_resp.first_freq);
    ui->FreqRespLastFreqSpinBox->setValue(c.freq_resp.last_freq);
    ui->FreqRespStepSpinBox->setValue(c.freq_resp.step_freq);
    ui->FreqRespKpSpinBox->setValue(c.freq_resp.kp);
    ui->FreqRespKdSpinBox->setValue(c.freq_resp.kd);

    checkTrajRespRefValue(static_cast<RefValue>(c.traj_resp.ref_value));
    switch (static_cast<TrajForm>(c.traj_resp.traj_form)) {
    case TrajForm::Sine:
        ui->TrajRespFormSineRadioButton->setChecked(true);
        break;
    case TrajForm::Triangle:
        ui->TrajRespFormTriangleRadioButton->setChecked(true);
        break;
    case TrajForm::Square:
        ui->TrajRespFormSquareRadioButton->setChecked(true);
        break;
    }
    ui->TrajRespAmplitudeSpinBox->setValue(c.traj_resp.amplitude);
    ui->TrajRespFreqSpinBox->setValue(c.traj_resp.frequency);
    ui->TrajRespNPerSpinBox->setValue(c.traj_resp.n_periods);
    ui->TrajRespKpSpinBox->setValue(c.traj_resp.kp);
    ui->TrajRespKdSpinBox->setValue(c.traj_resp.kd);
    ui->TrajRespKtSpinBox->setValue(c.traj_resp.kt);
    ui->TrajRespIKpSpinBox->setValue(c.traj_resp.i_kp);
    ui->TrajRespIKiSpinBox->setValue(c.traj_resp.i_ki);
    ui->TrajRespIKdSpinBox->setValue(c.traj_resp.i_kd);
    ui->TrajRespRegistersToggleButton->setChecked(c.traj_resp.registers_expanded);

    // Live Test restores the shape of the session but never a set-point: opening the
    // panel must not arm a target the user has forgotten about.
    const QVector<QRadioButton *> liveForms = {ui->MitStepRadioBtn, ui->MitSinRadioBtn,
                                               ui->MitMeanderRadioBtn, ui->MitTriangleRadioBtn};
    const int formIndex = qBound(0, c.live_test.traj_form, liveForms.size() - 1);
    liveForms.at(formIndex)->setChecked(true);
    ui->MitStepKpDoubleSpinBox->setValue(c.live_test.kp);
    ui->MitStepKdDoubleSpinBox->setValue(c.live_test.kd);
    ui->MitTrajKpDoubleSpinBox->setValue(c.live_test.kp);
    ui->MitTrajKdDoubleSpinBox->setValue(c.live_test.kd);
    ui->MitTrajFreqDoubleSpinBox->setValue(c.live_test.frequency);

    // The DYN-200 entries of older configs are drawn over the drive's own now.
    int liveSignal = c.live_test.plot_signal;
    if (liveSignal == static_cast<int>(PlotSignal::ExtTorque))
        liveSignal = static_cast<int>(PlotSignal::Torque);
    else if (liveSignal == static_cast<int>(PlotSignal::ExtVelocity))
        liveSignal = static_cast<int>(PlotSignal::Velocity);
    const int signalIndex = ui->DataTypeLiveSignalComboBox->findData(liveSignal);
    if (signalIndex >= 0)
        ui->DataTypeLiveSignalComboBox->setCurrentIndex(signalIndex);

    m_updatingWidgets = false;

    // Sliders were paired before the values were written, and the pairing blocks the
    // spin-box-to-slider direction, so the handles are re-seated once here.
    syncLiveSliders();
}

void MainWindow::storeConditions()
{
    LastConditions &c = m_config.last_conditions;

    c.get_kt.first_current = ui->GetKtFirstTorqueSpinBox->value();
    c.get_kt.last_current = ui->GetKtLastTorqueSpinBox->value();
    c.get_kt.step_current = ui->GetKtStepSpinBox->value();
    c.torque_deviation.first_torque = ui->TorqueDevFirstTorqueSpinBox->value();
    c.torque_deviation.last_torque = ui->TorqueDevLastTorqueSpinBox->value();
    c.torque_deviation.step_torque = ui->TorqueDevStepSpinBox->value();

    c.performance.first_brake_current = ui->PerfFirstExtCurrentSpinBox->value();
    c.performance.last_brake_current = ui->PerfLastExtCurrentSpinBox->value();
    c.performance.step_brake_current = ui->PerfStepSpinBox->value();
    c.performance.ref_velocity = ui->PerfRefVelocitySpinBox->value();
    c.performance.kd = ui->PerfKdSpinBox->value();
    c.performance.stage_no_load = ui->PerfStageNoLoadCheckBox->isChecked();
    c.performance.stage_loaded = ui->PerfStageLoadedCheckBox->isChecked();
    c.performance.stage_stall = ui->PerfStageStallCheckBox->isChecked();

    c.bandwidth.ref_value = static_cast<int>(refValueFromRadios(
            ui->BwRefPositionRadioButton, ui->BwRefPositionVelocityRadioButton,
            ui->BwRefVelocityRadioButton, nullptr));
    c.bandwidth.amplitude = ui->BwAmplitudeSpinBox->value();
    c.bandwidth.first_freq = ui->BwFirstFreqSpinBox->value();
    c.bandwidth.last_freq = ui->BwLastFreqSpinBox->value();
    c.bandwidth.step_freq = ui->BwStepFreqSpinBox->value();
    c.bandwidth.first_kp = ui->BwFirstKpSpinBox->value();
    c.bandwidth.last_kp = ui->BwLastKpSpinBox->value();
    c.bandwidth.step_kp = ui->BwStepKpSpinBox->value();
    c.bandwidth.first_kd = ui->BwFirstKdSpinBox->value();
    c.bandwidth.last_kd = ui->BwLastKdSpinBox->value();
    c.bandwidth.step_kd = ui->BwStepKdSpinBox->value();

    c.freq_resp.ref_value = static_cast<int>(refValueFromRadios(
            ui->FreqRespRefPositionRadioButton, ui->FreqRespRefPositionVelocityRadioButton,
            ui->FreqRespRefVelocityRadioButton, ui->FreqRespRefTorqueRadioButton));
    c.freq_resp.amplitude = ui->FreqRespAmplitudeSpinBox->value();
    c.freq_resp.first_freq = ui->FreqRespFirstFreqSpinBox->value();
    c.freq_resp.last_freq = ui->FreqRespLastFreqSpinBox->value();
    c.freq_resp.step_freq = ui->FreqRespStepSpinBox->value();
    c.freq_resp.kp = ui->FreqRespKpSpinBox->value();
    c.freq_resp.kd = ui->FreqRespKdSpinBox->value();

    c.traj_resp.ref_value = static_cast<int>(trajRespRefValue());
    if (ui->TrajRespFormSineRadioButton->isChecked())
        c.traj_resp.traj_form = static_cast<int>(TrajForm::Sine);
    else if (ui->TrajRespFormTriangleRadioButton->isChecked())
        c.traj_resp.traj_form = static_cast<int>(TrajForm::Triangle);
    else
        c.traj_resp.traj_form = static_cast<int>(TrajForm::Square);
    c.traj_resp.amplitude = ui->TrajRespAmplitudeSpinBox->value();
    c.traj_resp.frequency = ui->TrajRespFreqSpinBox->value();
    c.traj_resp.n_periods = ui->TrajRespNPerSpinBox->value();
    c.traj_resp.kp = ui->TrajRespKpSpinBox->value();
    c.traj_resp.kd = ui->TrajRespKdSpinBox->value();
    c.traj_resp.kt = ui->TrajRespKtSpinBox->value();
    c.traj_resp.i_kp = ui->TrajRespIKpSpinBox->value();
    c.traj_resp.i_ki = ui->TrajRespIKiSpinBox->value();
    c.traj_resp.i_kd = ui->TrajRespIKdSpinBox->value();
    c.traj_resp.registers_expanded = ui->TrajRespRegistersToggleButton->isChecked();

    const QVector<QRadioButton *> liveForms = {ui->MitStepRadioBtn, ui->MitSinRadioBtn,
                                               ui->MitMeanderRadioBtn, ui->MitTriangleRadioBtn};
    for (int i = 0; i < liveForms.size(); ++i) {
        if (liveForms.at(i)->isChecked()) {
            c.live_test.traj_form = i;
            break;
        }
    }
    // The gains follow whichever page of MitTargetsStack is in use.
    const bool stepPage = ui->MitTargetsStack->currentIndex() == kMitStepPage;
    c.live_test.kp = stepPage ? ui->MitStepKpDoubleSpinBox->value()
                              : ui->MitTrajKpDoubleSpinBox->value();
    c.live_test.kd = stepPage ? ui->MitStepKdDoubleSpinBox->value()
                              : ui->MitTrajKdDoubleSpinBox->value();
    c.live_test.frequency = ui->MitTrajFreqDoubleSpinBox->value();
    c.live_test.plot_signal = ui->DataTypeLiveSignalComboBox->currentData().toInt();
}

// --- reference value --------------------------------------------------------------------

void MainWindow::applyRefValue(RefValue ref, QDoubleSpinBox *amplitude, QDoubleSpinBox *kp,
                               QDoubleSpinBox *kd)
{
    spinbox_setup::configureAmplitude(amplitude, ref, angleUnit(), m_driveLimits);
    // Velocity mode sends no position gain, and torque mode neither gain
    // (REQ-TEST-15).
    spinbox_setup::setGainActive(kp, ref != RefValue::Torque && ref != RefValue::Velocity);
    spinbox_setup::setGainActive(kd, ref != RefValue::Torque);
}

void MainWindow::refreshFreqRespUnits()
{
    applyRefValue(refValueFromRadios(ui->FreqRespRefPositionRadioButton,
                                     ui->FreqRespRefPositionVelocityRadioButton,
                                     ui->FreqRespRefVelocityRadioButton,
                                     ui->FreqRespRefTorqueRadioButton),
                  ui->FreqRespAmplitudeSpinBox, ui->FreqRespKpSpinBox, ui->FreqRespKdSpinBox);
    // A new unit or new drive limits must not unlock the gains of a sweep in progress.
    if (m_freqSession && m_freqSession->isActive()) {
        ui->FreqRespKpSpinBox->setEnabled(false);
        ui->FreqRespKdSpinBox->setEnabled(false);
    }
    syncConditionSliders();
}

void MainWindow::refreshBandwidthUnits()
{
    const RefValue ref = refValueFromRadios(ui->BwRefPositionRadioButton,
                                            ui->BwRefPositionVelocityRadioButton,
                                            ui->BwRefVelocityRadioButton, nullptr);
    spinbox_setup::configureAmplitude(ui->BwAmplitudeSpinBox, ref, angleUnit(), m_driveLimits);
    // Bandwidth sweeps the gains, so a whole range is what gets disabled. A velocity
    // reference sends no position gain, and its grid is Kd alone. The typed ranges are
    // kept, since they are saved between runs.
    const bool running = m_bwSession && m_bwSession->isActive();
    const bool kpActive = ref != RefValue::Velocity && !running;
    for (QDoubleSpinBox *box : {ui->BwFirstKpSpinBox, ui->BwLastKpSpinBox, ui->BwStepKpSpinBox})
        box->setEnabled(kpActive);
    for (QDoubleSpinBox *box : {ui->BwFirstKdSpinBox, ui->BwLastKdSpinBox, ui->BwStepKdSpinBox})
        box->setEnabled(!running);
    syncConditionSliders();
    updateBandwidthEstimate();
}

RefValue MainWindow::trajRespRefValue() const
{
    const RefValue ref = refValueFromRadios(ui->TrajRespRefPositionRadioButton, nullptr,
                                            ui->TrajRespRefVelocityRadioButton,
                                            ui->TrajRespRefTorqueRadioButton);
    return ref == RefValue::Position && ui->DerivativeCheckBox->isChecked()
                   ? RefValue::PositionVelocity
                   : ref;
}

void MainWindow::checkTrajRespRefValue(RefValue ref)
{
    // Position with "+derivative" stands for POSITION with a velocity reference.
    const bool derivative = ref == RefValue::PositionVelocity;
    checkRefValueRadio(derivative ? RefValue::Position : ref, ui->TrajRespRefPositionRadioButton,
                       nullptr, ui->TrajRespRefVelocityRadioButton,
                       ui->TrajRespRefTorqueRadioButton);
    ui->DerivativeCheckBox->setChecked(derivative);
}

void MainWindow::refreshTrajRespUnits()
{
    applyRefValue(trajRespRefValue(), ui->TrajRespAmplitudeSpinBox, ui->TrajRespKpSpinBox,
                  ui->TrajRespKdSpinBox);
    spinbox_setup::setDecimals(ui->TrajRespAmplitudeSpinBox, kTrajRespAmplitudeDecimals);
    // "+derivative" only means anything for a position reference.
    ui->DerivativeCheckBox->setEnabled(ui->TrajRespRefPositionRadioButton->isChecked());
    // A new unit or new drive limits must not unlock the gains of a run in progress.
    if (m_trajSession && m_trajSession->isActive()) {
        ui->TrajRespKpSpinBox->setEnabled(false);
        ui->TrajRespKdSpinBox->setEnabled(false);
    }
    syncConditionSliders();
}

void MainWindow::refreshLiveTestUnits()
{
    const AngleUnit unit = angleUnit();
    spinbox_setup::configureAngle(ui->MitStepPosDoubleSpinBox, unit, m_driveLimits, true);
    spinbox_setup::configureAngularVelocity(ui->MitStepVelDoubleSpinBox, unit, m_driveLimits,
                                            true);
    spinbox_setup::configureTorque(ui->MitStepTorqDoubleSpinBox, liveTorqueLimits(), true);
    for (QDoubleSpinBox *box : {ui->MitStepPosDoubleSpinBox, ui->MitStepVelDoubleSpinBox,
                                ui->MitStepTorqDoubleSpinBox}) {
        spinbox_setup::setDecimals(box, kLiveDecimals);
    }
    // Re-seats the sliders too, whose angular spans follow the angle unit.
    onMitTrajectoryKindChanged();
}

spinbox_setup::DriveLimits MainWindow::liveTorqueLimits() const
{
    // MIT.torq takes the value as typed rather than in N*m, so the drive's max_tq
    // does not bound it; the torque boxes span what their sliders do.
    spinbox_setup::DriveLimits limits = m_driveLimits;
    limits.max_torque = kLiveTorqueSpan;
    return limits;
}

void MainWindow::syncLiveSliders()
{
    const AngleUnit unit = angleUnit();
    const auto angular = [unit](double radians) { return units::fromRadians(radians, unit); };
    // The amplitude spans what the Step target of the same channel does.
    double amplitude = angular(kLivePositionSpan);
    if (ui->MitTrajVelocityRadioBtn->isChecked())
        amplitude = angular(kLiveVelocitySpan);
    else if (ui->MitTrajTorqueRadioBtn->isChecked())
        amplitude = kLiveTorqueSpan;

    struct Span
    {
        QSlider *slider;
        QDoubleSpinBox *box;
        double minimum;
        double maximum;
    };
    const Span spans[] = {
        {ui->MitStepPosSlider, ui->MitStepPosDoubleSpinBox, -angular(kLivePositionSpan),
         angular(kLivePositionSpan)},
        {ui->MitStepVelSlider, ui->MitStepVelDoubleSpinBox, -angular(kLiveVelocitySpan),
         angular(kLiveVelocitySpan)},
        {ui->MitStepTorqSlider, ui->MitStepTorqDoubleSpinBox, -kLiveTorqueSpan, kLiveTorqueSpan},
        {ui->MitStepKpSlider, ui->MitStepKpDoubleSpinBox, 0.0, kLiveKpSpan},
        {ui->MitStepKdSlider, ui->MitStepKdDoubleSpinBox, 0.0, kLiveKdSpan},
        {ui->MitTrajAmpSlider, ui->MitTrajAmpDoubleSpinBox, 0.0, amplitude},
        {ui->MitTrajFreqSlider, ui->MitTrajFreqDoubleSpinBox, 0.0, kLiveFrequencySpan},
        {ui->MitTrajKpSlider, ui->MitTrajKpDoubleSpinBox, 0.0, kLiveKpSpan},
        {ui->MitTrajKdSlider, ui->MitTrajKdDoubleSpinBox, 0.0, kLiveKdSpan},
    };
    for (const Span &span : spans)
        spinbox_setup::setSliderSpan(span.slider, span.box, span.minimum, span.maximum);
    spinbox_setup::syncSliderRange(ui->brakeCurrentSlider, ui->brakeCurrentGroupBox);
}

// --- live test ---------------------------------------------------------------------------

void MainWindow::syncMitTargetsStack()
{
    // Step writes the MIT fields directly; the three continuous shapes share one page.
    ui->MitTargetsStack->setCurrentIndex(ui->MitStepRadioBtn->isChecked() ? kMitStepPage
                                                                         : kMitTrajectoryPage);
}

void MainWindow::onMitTrajectoryKindChanged()
{
    const AngleUnit unit = angleUnit();
    RefValue ref = RefValue::Position;
    if (ui->MitTrajVelocityRadioBtn->isChecked())
        ref = RefValue::Velocity;
    else if (ui->MitTrajTorqueRadioBtn->isChecked())
        ref = RefValue::Torque;

    spinbox_setup::configureAmplitude(ui->MitTrajAmpDoubleSpinBox, ref, unit,
                                      ref == RefValue::Torque ? liveTorqueLimits()
                                                              : m_driveLimits);
    // Live Test keeps one step whatever the channel, unlike the sweep pages.
    ui->MitTrajAmpDoubleSpinBox->setSingleStep(kLiveAmplitudeStep);
    spinbox_setup::setDecimals(ui->MitTrajAmpDoubleSpinBox, kLiveDecimals);
    spinbox_setup::setGainsActive(ui->MitTrajKpDoubleSpinBox, ui->MitTrajKdDoubleSpinBox,
                                  ref != RefValue::Torque);
    // "+derivative" picks between POSITION with and without a velocity reference, so
    // it only means anything for Position.
    ui->MitDerivativeCheckBox->setEnabled(ui->MitTrajPositionRadioBtn->isChecked());
    // The amplitude span changes units with the channel, and zeroed gains leave
    // their handles behind, since both are written with the signals blocked.
    syncLiveSliders();
}

TrajectoryParams MainWindow::collectLiveParams() const
{
    const AngleUnit unit = angleUnit();
    TrajectoryParams params;

    if (ui->MitStepRadioBtn->isChecked()) {
        params.form = LiveForm::Step;
    } else if (ui->MitSinRadioBtn->isChecked()) {
        params.form = LiveForm::Sin;
    } else if (ui->MitMeanderRadioBtn->isChecked()) {
        params.form = LiveForm::Meander;
    } else {
        params.form = LiveForm::Triangle;
    }

    // The angle unit is a display choice only; the drive always gets radians. The
    // torque goes into MIT.torq exactly as typed, the way VBDriveWizard sends it.
    params.stepPosition = units::toRadians(ui->MitStepPosDoubleSpinBox->value(), unit);
    params.stepVelocity = units::toRadians(ui->MitStepVelDoubleSpinBox->value(), unit);
    params.stepTorque = ui->MitStepTorqDoubleSpinBox->value();
    params.stepPositionGain = ui->MitStepKpDoubleSpinBox->value();
    params.stepVelocityGain = ui->MitStepKdDoubleSpinBox->value();

    if (ui->MitTrajVelocityRadioBtn->isChecked())
        params.channel = MitChannel::Velocity;
    else if (ui->MitTrajTorqueRadioBtn->isChecked())
        params.channel = MitChannel::Torque;
    else
        params.channel = MitChannel::Position;

    const double amplitude = ui->MitTrajAmpDoubleSpinBox->value();
    params.amplitude = params.channel == MitChannel::Torque ? amplitude
                                                            : units::toRadians(amplitude, unit);
    params.frequency = ui->MitTrajFreqDoubleSpinBox->value();
    params.positionGain = ui->MitTrajKpDoubleSpinBox->value();
    params.velocityGain = ui->MitTrajKdDoubleSpinBox->value();
    params.sendDerivative =
            params.channel == MitChannel::Position && ui->MitDerivativeCheckBox->isChecked();
    return params;
}

void MainWindow::onLiveParamsEdited()
{
    if (m_updatingWidgets || !m_liveSession || !m_liveSession->isActive())
        return;
    m_liveSession->updateParams(collectLiveParams());
}

void MainWindow::onRunLiveTestClicked()
{
    if (m_liveSession->isActive()) {
        m_liveSession->stop();
        return;
    }
    if (!m_connected || m_currentNode < 0 || m_registerWriteBatch >= 0 || m_waitingForRestart
        || m_trajSession->isActive() || m_freqSession->isActive() || m_bwSession->isActive()
        || m_getKtSession->isActive() || m_torqueDevSession->isActive() || perfActive()) {
        return;
    }

    // The same checks the running session makes, so a drive that is already out of
    // bounds is refused with a reason instead of being enabled and stopped at once.
    const QString problem = SafetyMonitor::preStartProblem(
            currentValue(registers::kIsFault), currentValue(registers::kTempStator),
            currentValue(registers::kTempMcu), m_config.safety);
    if (!problem.isEmpty()) {
        QMessageBox::critical(this, tr("Live Test"), problem);
        return;
    }

    // The plot has been live since the drive was selected and carries on through the
    // run without a break; it only has to be scrolling again.
    ui->PausePltBtn->setChecked(false);

    m_liveSession->setSafetyLimits(m_config.safety);
    m_liveSession->setBrakeCurrent(m_benchBrakeConnected ? ui->brakeCurrentGroupBox->value()
                                                         : 0.0);
    m_liveSession->start(static_cast<quint8>(m_currentNode), collectLiveParams());
}

void MainWindow::onLiveSessionStateChanged()
{
    switch (m_liveSession->state()) {
    case LiveTestSession::State::Idle:
        ui->RunLiveTestPushButton->setText(tr("Run"));
        break;
    case LiveTestSession::State::Starting:
        ui->RunLiveTestPushButton->setText(tr("Starting..."));
        break;
    case LiveTestSession::State::Running:
        ui->RunLiveTestPushButton->setText(tr("Stop"));
        break;
    case LiveTestSession::State::Stopping:
        ui->RunLiveTestPushButton->setText(tr("Stopping..."));
        break;
    }
    updateUiState();

    // The plot keeps running after Stop, and a reference held at its last value
    // would suggest something is still commanded.
    if (!m_liveSession->isRunning())
        m_liveTestPlot->clearSetpoints();

    if (m_closePending && !m_liveSession->isActive())
        QTimer::singleShot(0, this, [this] { close(); });
    // Deferred: the state change may come from inside a register answer.
    if (m_disconnectPending && !testActive()) {
        QTimer::singleShot(0, this, [this] {
            if (m_disconnectPending)
                disconnectLink();
        });
    }
}

void MainWindow::onLiveSetpoints(const TrajectoryBatch &outputs)
{
    if (!m_liveSession->isRunning())
        return;
    appendSetpoints(m_liveTestPlot, outputs);
}

void MainWindow::appendSetpoints(LivePlotController *plot, const TrajectoryBatch &outputs)
{
    // Only what is really commanded gets a reference line; the plot keeps the one
    // that belongs to the signal on screen.
    for (const TrajectoryOutput &output : outputs) {
        if (output.positionCommanded)
            plot->appendSetpoint(PlotSignal::Position, output.position, output.t_us);
        if (output.velocityCommanded)
            plot->appendSetpoint(PlotSignal::Velocity, output.velocity, output.t_us);
        if (output.torqueCommanded)
            plot->appendSetpoint(PlotSignal::Torque, output.torque, output.t_us);
    }
}

void MainWindow::onTelemetry(quint8 nodeId, const TelemetryBatch &samples)
{
    if (!m_connected || nodeId != m_currentNode || samples.isEmpty())
        return;
    // The Live Test plot follows the selected drive whether or not Live Test is
    // running, so the shaft can be watched before Run; only the set-point needs a run.
    m_liveTestPlot->appendTelemetry(samples);
    // A test page shows the run and nothing else (REQ-UI-RUN-02).
    if (m_trajSession->state() == TrajRespSession::State::Running) {
        m_trajRespPlot->appendTelemetry(samples);
        m_trajLiveSample = samples.last();
        m_trajLiveDirty = true;
    }
    // A sweep paused for cooling goes on showing the drive.
    if (m_freqSession->isRunPhase()) {
        m_freqRespPlot->appendTelemetry(samples);
        m_freqLiveSample = samples.last();
        m_freqLiveDirty = true;
    }
    if (m_bwSession->isRunPhase()) {
        m_bwPlot->appendTelemetry(samples);
        m_bwLiveSample = samples.last();
        m_bwLiveDirty = true;
    }
    if (m_getKtSession->isRunPhase()) {
        m_getKtPlot->appendTelemetry(samples);
        m_getKtLiveSample = samples.last();
        m_getKtLiveDirty = true;
    }
    if (m_torqueDevSession->isRunPhase()) {
        m_torqueDevPlot->appendTelemetry(samples);
        m_torqueDevLiveSample = samples.last();
        m_torqueDevLiveDirty = true;
    }
    if (m_perfSession->isRunPhase()) {
        m_perfPlot->appendTelemetry(samples);
        m_perfLiveSample = samples.last();
        m_perfLiveDirty = true;
    }
}

void MainWindow::feedLivePlotStatus(const QString &name, const RegisterValue &value)
{
    // One field per read, so each poll adds one point to whichever signal is shown.
    DeviceStatus status;
    if (name == QLatin1String(registers::kTempStator))
        status.tempStator = units::kelvinToCelsius(value.toDouble());
    else if (name == QLatin1String(registers::kBusCurrent))
        status.busCurrent = value.toDouble();
    else if (name == QLatin1String(registers::kBusVoltage))
        status.busVoltage = value.toDouble();
    else
        return;
    m_liveTestPlot->appendStatus(status);
    if (m_trajSession->state() == TrajRespSession::State::Running)
        m_trajRespPlot->appendStatus(status);
    if (m_freqSession->isRunPhase())
        m_freqRespPlot->appendStatus(status);
    if (m_bwSession->isRunPhase())
        m_bwPlot->appendStatus(status);
    if (m_getKtSession->isRunPhase())
        m_getKtPlot->appendStatus(status);
    if (m_torqueDevSession->isRunPhase())
        m_torqueDevPlot->appendStatus(status);
    if (m_perfSession->isRunPhase())
        m_perfPlot->appendStatus(status);
}

void MainWindow::refreshLiveRegisters()
{
    if (!m_connected || m_currentNode < 0)
        return;
    const QStringList names = liveTestRegisters();
    for (const QString &name : names)
        m_liveRegistersToRefresh.insert(name);
    m_link->readRegisters(static_cast<quint8>(m_currentNode), names);
    updateUiState();
}

void MainWindow::onWriteLiveRegistersClicked()
{
    if (!m_connected || m_currentNode < 0 || m_liveSession->isActive()
        || m_registerWriteBatch >= 0) {
        return;
    }
    const RegisterWrites writes = m_registerPanel->pendingWrites();
    if (writes.isEmpty()) {
        showStatusMessage(tr("No changes to write."));
        return;
    }
    m_registerWritesInFlight = writes;
    m_registerWriteBatch = m_link->writeRegisters(static_cast<quint8>(m_currentNode), writes);
    showStatusMessage(tr("Writing %n register(s); Run is unavailable until the actuator has "
                         "confirmed them.",
                         nullptr, writes.size()));
    updateUiState();
}

void MainWindow::onWriteBatchFinished(quint8 nodeId, int batchId, bool ok, const QString &error)
{
    if (batchId != m_registerWriteBatch)
        return;  // is_on, written by the Live Test session
    m_registerWriteBatch = -1;
    const RegisterWrites written = m_registerWritesInFlight;
    m_registerWritesInFlight.clear();

    if (!ok) {
        updateUiState();
        // The arrows stay, so the values the drive still runs with can be restored.
        showStatusMessage(error);
        QMessageBox::warning(this, tr("Some registers were not written"), error);
        return;
    }

    m_registerPanel->commit(written);
    // What the drive acknowledged is what the header shows until the read-back below.
    if (m_drives.contains(nodeId)) {
        for (const RegisterWrite &write : written)
            m_drives[nodeId].values.insert(write.first, write.second);
    }
    m_writeGraceTimer->start(kWriteGraceMs);
    refreshLiveRegisters();
    updateHeaderLabels();
    showStatusMessage(tr("Registers written."));
}

void MainWindow::onMeasurementChanged(const PlotMeasurement &measurement)
{
    m_measurement = measurement;
    const QString seconds = metric_names::unitText(metric_names::Quantity::Time);
    PlotMeasurementTool::showInLabels(measurement, ui->PlotXPosLabel, ui->PlotYPosLabel,
                                      ui->PlotDistLabel, ui->PlotDistLabel_2,
                                      QLatin1Char(' ') + seconds);
}

void MainWindow::updateBenchAvailability()
{
    // The brake is driven through the testbench board; without it there is no
    // current to set.
    ui->brakeGroupBox->setEnabled(m_benchBrakeConnected);
    const QString brakeReason = m_benchBrakeConnected
            ? QString()
            : tr("The brake is not connected: the testbench board does not answer.");
    ui->brakeGroupBox->setToolTip(brakeReason);
    // Written out under the greyed-out box as well: a tooltip is found only by
    // pointing at it.
    ui->BrakeHintLabel->setText(brakeReason);
    ui->BrakeHintLabel->setVisible(!m_benchBrakeConnected);

    m_liveTestPlot->setBenchOverlay(m_benchTorqueSensorConnected);

    const QString reason =
            tr("The DYN-200 torque sensor is not connected: the testbench board does not answer.");
    for (QComboBox *combo : {ui->GetKtLiveSignalComboBox, ui->PerfLiveSignalComboBox,
                             ui->BwLiveSignalComboBox, ui->FreqRespLiveSignalComboBox,
                             ui->TrajRespLiveSignalComboBox}) {
        for (PlotSignal signal : {PlotSignal::ExtVelocity, PlotSignal::ExtTorque}) {
            setComboItemEnabled(combo, combo->findData(static_cast<int>(signal)),
                                m_benchTorqueSensorConnected, reason);
        }
        // A choice restored from the config, or left from a session with the board,
        // falls back to the drive's own torque.
        const auto selected = static_cast<PlotSignal>(combo->currentData().toInt());
        if (!m_benchTorqueSensorConnected
            && (selected == PlotSignal::ExtVelocity || selected == PlotSignal::ExtTorque)) {
            combo->setCurrentIndex(combo->findData(static_cast<int>(PlotSignal::Torque)));
        }
    }
}

// --- trajectory response ------------------------------------------------------------------

void MainWindow::setupTrajRespUi()
{
    // Characters a folder name cannot hold simply cannot be typed (REQ-FS-06).
    ui->TrajRespTestNameLineEdit->setValidator(storage::createTestNameValidator(this));
    ui->TrajRespTestNameLineEdit->setMaxLength(storage::kMaxTestNameLength);
    ui->TrajRespTestNameLineEdit->setPlaceholderText(storage::defaultTestName());
    ui->TrajRespProgressBar->setRange(0, 100);
    ui->TrajRespProgressBar->setValue(0);

    // The drive registers fold away under their title; restoreConditions() opens them
    // again if they were left open.
    const QList<QWidget *> registerFields = {
            ui->TrajRespKtCaptionLabel,  ui->TrajRespKtSpinBox,
            ui->TrajRespIKpCaptionLabel, ui->TrajRespIKpSpinBox,
            ui->TrajRespIKdCaptionLabel, ui->TrajRespIKdSpinBox,
            ui->TrajRespIKiCaptionLabel, ui->TrajRespIKiSpinBox};
    const auto showRegisters = [registerFields](bool expanded) {
        for (QWidget *field : registerFields)
            field->setVisible(expanded);
    };
    connect(ui->TrajRespRegistersToggleButton, &QToolButton::toggled, this, showRegisters);
    showRegisters(ui->TrajRespRegistersToggleButton->isChecked());

    // Run Test follows the validity of the conditions as they are typed.
    for (QDoubleSpinBox *box : {ui->TrajRespAmplitudeSpinBox, ui->TrajRespFreqSpinBox}) {
        connect(box, &QDoubleSpinBox::valueChanged, this, [this] {
            if (!m_updatingWidgets)
                updateUiState();
        });
    }

    m_trajSession = new TrajRespSession(m_link, m_benchLink, this);
    connect(m_trajSession, &TrajRespSession::stateChanged, this,
            &MainWindow::onTrajRespStateChanged);
    connect(m_trajSession, &TrajRespSession::statusText, this, &MainWindow::setTrajRespStatus);
    connect(m_trajSession, &TrajRespSession::progressChanged, this,
            &MainWindow::onTrajRespProgress);
    connect(m_trajSession, &TrajRespSession::setpointsProduced, this,
            [this](const TrajectoryBatch &outputs) {
                if (m_trajSession->state() == TrajRespSession::State::Running)
                    appendSetpoints(m_trajRespPlot, outputs);
            });
    connect(m_trajSession, &TrajRespSession::startFailed, this,
            &MainWindow::onTrajRespStartFailed);
    connect(m_trajSession, &TrajRespSession::finished, this, &MainWindow::onTrajRespFinished);
    connect(ui->TrajRespRunTestPushButton, &QPushButton::clicked, this,
            &MainWindow::onTrajRespRunClicked);

    m_trajSaveWatcher = new QFutureWatcher<TrajRespSaveResult>(this);
    connect(m_trajSaveWatcher, &QFutureWatcher<TrajRespSaveResult>::finished, this,
            &MainWindow::onTrajRespSaved);

    // The live readings are redrawn with the header, at 30 Hz.
    connect(m_headerTimer, &QTimer::timeout, this, &MainWindow::updateTrajRespLiveValues);

    // Nothing has run yet: the progress side of the panel stays hidden until Run Test.
    m_trajRespPlot->setLiveMode(false);
    // The Run Test button sits in a layout of its own and stays.
    showRunSide(ui->TrajRespRunLayout, ui->TrajRespPreviewHeaderLayout,
                    ui->TrajRespPreviewPlotLabel, false);
    updateTrajRespTexts();
}

bool MainWindow::validateTrajRespConditions()
{
    const auto check = [](QWidget *field, bool ok, const QString &problem) {
        setStyleState(field, ok ? "" : "error");
        field->setToolTip(ok ? QString() : problem);
        return ok;
    };
    const bool amplitudeOk = check(ui->TrajRespAmplitudeSpinBox,
                                   ui->TrajRespAmplitudeSpinBox->value() > 0.0,
                                   tr("The amplitude must be greater than zero."));
    const bool frequencyOk = check(ui->TrajRespFreqSpinBox, ui->TrajRespFreqSpinBox->value() > 0.0,
                                   tr("The frequency must be greater than zero."));
    return amplitudeOk && frequencyOk;
}

TrajRespSpec MainWindow::collectTrajRespSpec() const
{
    TrajRespSpec spec;
    spec.ref = trajRespRefValue();
    if (ui->TrajRespFormSineRadioButton->isChecked())
        spec.form = TrajForm::Sine;
    else if (ui->TrajRespFormTriangleRadioButton->isChecked())
        spec.form = TrajForm::Triangle;
    else
        spec.form = TrajForm::Square;

    // The angle unit is a display choice only; the drive and the files get radians.
    // A torque amplitude goes to MIT.torq as typed, the way Live Test sends it.
    const double amplitude = ui->TrajRespAmplitudeSpinBox->value();
    spec.amplitude = spec.ref == RefValue::Torque ? amplitude
                                                  : units::toRadians(amplitude, angleUnit());
    spec.frequency = ui->TrajRespFreqSpinBox->value();
    spec.nPeriods = ui->TrajRespNPerSpinBox->value();
    // The boxes of unused gains already show zero; the mode is what decides.
    const bool positionMode =
            spec.ref == RefValue::Position || spec.ref == RefValue::PositionVelocity;
    spec.kp = positionMode ? ui->TrajRespKpSpinBox->value() : 0.0;
    spec.kd = spec.ref != RefValue::Torque ? ui->TrajRespKdSpinBox->value() : 0.0;
    return spec;
}

TrajRespRegisters MainWindow::collectTrajRespRegisters() const
{
    // A field still showing what was read from the drive stands for the register's
    // exact value, not for its rounded or clamped picture: otherwise opening the
    // panel and pressing Run would overwrite, say, kd = 0.0012 with the 0.00 the
    // two-decimal field shows.
    const auto value = [this](const char *name, const QDoubleSpinBox *field) {
        const auto it = m_trajRegisterBaseline.constFind(QString::fromLatin1(name));
        const double resolution = 0.5 * std::pow(10.0, -field->decimals());
        if (it != m_trajRegisterBaseline.constEnd()
            && std::abs(field->value() - it->first) <= resolution) {
            return it->second;
        }
        return field->value();
    };
    TrajRespRegisters result;
    result.kt = value(registers::kTorqueConstant, ui->TrajRespKtSpinBox);
    result.iKp = value(registers::kCurrentKp, ui->TrajRespIKpSpinBox);
    result.iKi = value(registers::kCurrentKi, ui->TrajRespIKiSpinBox);
    result.iKd = value(registers::kCurrentKd, ui->TrajRespIKdSpinBox);
    return result;
}

void MainWindow::onTrajRespRunClicked()
{
    if (m_trajSession->isActive()) {
        m_trajSession->stop();
        return;
    }
    if (!m_connected) {
        offerConnection(tr("Trajectory Response"), ui->page8_newTrajResp,
                        ui->TrajRespRunTestPushButton);
        return;
    }
    if (!m_connected || m_currentNode < 0 || m_registerWriteBatch >= 0 || m_waitingForRestart
        || m_liveSession->isActive() || m_freqSession->isActive() || m_bwSession->isActive()
        || m_getKtSession->isActive() || m_torqueDevSession->isActive() || testSaving()
        || !validateTrajRespConditions()) {
        return;
    }
    const auto nodeId = static_cast<quint8>(m_currentNode);
    const TrajRespSpec spec = collectTrajRespSpec();
    const bool positionMode =
            spec.ref == RefValue::Position || spec.ref == RefValue::PositionVelocity;
    if (!checkReadyToStart(tr("Trajectory Response"), nodeId, positionMode, spec.duration()))
        return;
    // The DYN-200 torque is recorded beside the run, not needed for it.
    if (!m_benchTorqueSensorConnected
        && QMessageBox::question(this, tr("Trajectory Response"),
                                 tr("The torque sensor is not connected, so the torque_dyno "
                                    "column will be empty.\n\n%1\n\nStart the test anyway?")
                                         .arg(m_benchLink->missingReason()))
                != QMessageBox::Yes) {
        return;
    }

    // What params.yaml says about the run is fixed now, not when it has finished.
    m_trajRecord = TrajRespRecord{};
    m_trajRecord.testName = ui->TrajRespTestNameLineEdit->text();
    m_trajRecord.comment = ui->TrajRespCommentLineEdit->text();
    m_trajRecord.deviceModel = m_drives.value(nodeId).model;
    m_trajRecord.firmwareRev = currentValue(registers::kFirmwareRev).toString().trimmed();
    m_trajRecord.nodeId = nodeId;
    if (const double gear = currentValue(registers::kGear).toDouble(); std::isfinite(gear))
        m_trajRecord.gear = gear;

    // The fields are the run's conditions from here on; a late register read must not
    // replace what the user is about to run with.
    m_trajRegistersToRefresh.clear();
    m_trajDriveLost = false;
    m_trajLiveSample = TelemetrySample{};
    m_trajLiveDirty = true;
    ui->TrajRespProgressBar->setValue(0);
    m_trajRespPlot->clear();
    m_trajRespPlot->setLiveMode(true);
    showRunSide(ui->TrajRespRunLayout, ui->TrajRespPreviewHeaderLayout,
                    ui->TrajRespPreviewPlotLabel, true);

    m_trajSession->setSafetyLimits(m_config.safety);
    m_trajSession->start(nodeId, spec, collectTrajRespRegisters());
}

bool MainWindow::checkReadyToStart(const QString &title, quint8 nodeId, bool positionMode,
                                   double seconds)
{
    const QString problem = SafetyMonitor::preStartProblem(
            currentValue(registers::kIsFault), currentValue(registers::kTempStator),
            currentValue(registers::kTempMcu), m_config.safety);
    if (!problem.isEmpty()) {
        QMessageBox::critical(this, title, problem);
        return false;
    }

    TelemetrySample state;
    if (!m_link->latestTelemetry(nodeId, &state)) {
        QMessageBox::critical(this, title,
                              tr("The actuator sends no telemetry (voltbro.foc.State), so the "
                                 "test would record nothing."));
        return false;
    }
    if (std::abs(state.velocity) > kMaxStartVelocity) {
        QMessageBox::critical(this, title,
                              tr("The shaft is turning at %1 rad/s. Wait until it stops before "
                                 "starting the test.")
                                      .arg(state.velocity, 0, 'f', 2));
        return false;
    }

    if (!confirmLongTest(title, seconds))
        return false;
    // The position reference is absolute, as in the prototype: during the first pause
    // the drive pulls the shaft to zero with the gains of the test.
    if (positionMode && std::abs(state.position) > kPositionStartWarning) {
        const AngleUnit unit = angleUnit();
        const auto answer = QMessageBox::question(
                this, title,
                tr("The shaft is at %1 %2. The position reference starts from zero, so the "
                   "actuator will move the shaft to zero as the test starts.\n\nStart the "
                   "test?")
                        .arg(units::fromRadians(state.position, unit), 0, 'f', 3)
                        .arg(units::angleUnitText(unit)));
        if (answer != QMessageBox::Yes)
            return false;
    }
    return true;
}

bool MainWindow::askSaveInterrupted(const QString &title, const QString &failure)
{
    QMessageBox box(this);
    box.setIcon(failure.isEmpty() ? QMessageBox::Question : QMessageBox::Warning);
    box.setWindowTitle(title);
    box.setText(failure.isEmpty() ? tr("The test was stopped before the end.")
                                  : tr("The test was stopped: %1").arg(failure));
    box.setInformativeText(tr("Save the data collected so far?"));
    box.setStandardButtons(QMessageBox::Save | QMessageBox::Discard);
    box.setDefaultButton(QMessageBox::Save);
    return box.exec() == QMessageBox::Save;
}

bool MainWindow::testSaving() const
{
    return (m_trajSaveWatcher && m_trajSaveWatcher->isRunning())
            || (m_freqSaveWatcher && m_freqSaveWatcher->isRunning())
            || (m_bwSaveWatcher && m_bwSaveWatcher->isRunning())
            || (m_getKtSaveWatcher && m_getKtSaveWatcher->isRunning())
            || (m_torqueDevSaveWatcher && m_torqueDevSaveWatcher->isRunning())
            || (m_perfSaveWatcher && m_perfSaveWatcher->isRunning());
}

QString MainWindow::durationText(double seconds)
{
    const qint64 total = static_cast<qint64>(std::ceil(seconds));
    const qint64 hours = total / 3600;
    const qint64 minutes = total % 3600 / 60;
    const qint64 secs = total % 60;
    return hours > 0     ? tr("%1 h %2 min").arg(hours).arg(minutes)
            : minutes > 0 ? tr("%1 min %2 s").arg(minutes).arg(secs)
                          : tr("%1 s").arg(secs);
}

bool MainWindow::confirmLongTest(const QString &title, double seconds)
{
    const int thresholdMinutes = m_config.safety.long_test_warning_minutes;
    if (!(seconds > thresholdMinutes * 60.0))
        return true;
    const QString duration = durationText(seconds);

    QMessageBox box(this);
    box.setIcon(QMessageBox::Warning);
    box.setWindowTitle(title);
    box.setText(tr("The test is expected to take about %1, longer than the %n minute(s) "
                   "set in Preferences.",
                   nullptr, thresholdMinutes)
                        .arg(duration));
    box.setInformativeText(tr("Start the test?"));
    QPushButton *start = box.addButton(tr("Continue"), QMessageBox::AcceptRole);
    QPushButton *cancel = box.addButton(QMessageBox::Cancel);
    box.setDefaultButton(cancel);
    box.exec();
    return box.clickedButton() == start;
}

void MainWindow::onTrajRespStateChanged()
{
    const bool active = m_trajSession->isActive();
    switch (m_trajSession->state()) {
    case TrajRespSession::State::Preparing:
        setTrajRespStatus(tr("Preparing..."));
        break;
    case TrajRespSession::State::Finishing:
        setTrajRespStatus(tr("Finishing..."));
        break;
    case TrajRespSession::State::Running:
        // The time axis counts from the start of the recording, the same zero as the
        // time column of transient_response.csv. The worker starts right after this.
        m_trajRespPlot->restartClock();
        break;
    case TrajRespSession::State::Cooling: // Trajectory Response does not pause
    case TrajRespSession::State::Idle:
        break;
    }
    // The conditions describe the run, so they are locked for as long as it lasts
    // (REQ-UI-RUN-03).
    if (active == ui->TrajRespAmplitudeSpinBox->isEnabled())
        setTrajRespConditionsEnabled(!active);
    updateTrajRespTexts();
    updateUiState();

    if (active)
        return;
    // Deferred: the state change may come from inside a register answer or from the
    // link closing.
    if (m_trajDriveLost) {
        m_trajDriveLost = false;
        QTimer::singleShot(0, this, [this] {
            if (m_currentNode >= 0 && m_link->isOpen())
                handleCurrentDriveLost(static_cast<quint8>(m_currentNode));
        });
    }
    if (m_closePending)
        QTimer::singleShot(0, this, [this] { close(); });
    // Queued ahead of the question about the data, which onTrajRespFinished() defers
    // too: the link is closed first, then the user decides.
    if (m_disconnectPending) {
        QTimer::singleShot(0, this, [this] {
            if (m_disconnectPending)
                disconnectLink();
        });
    }
}

void MainWindow::onTrajRespProgress(int completedPeriods, int totalPeriods)
{
    if (totalPeriods <= 0)
        return;
    ui->TrajRespProgressBar->setValue(100 * completedPeriods / totalPeriods);
    // The period being sent, not the ones already done; the closing pause stays on the
    // last one.
    setTrajRespStatus(tr("Running: period %1/%2")
                              .arg(qMin(completedPeriods + 1, totalPeriods))
                              .arg(totalPeriods));
}

void MainWindow::onTrajRespStartFailed(const QString &reason)
{
    m_trajRespPlot->setLiveMode(false);
    if (reason.isEmpty()) {
        setTrajRespStatus(tr("Cancelled."));
        return;
    }
    setTrajRespStatus(tr("The test did not start."));
    showStatusMessage(reason);
    // Deferred: the failure may be reported from inside a register answer.
    QTimer::singleShot(0, this, [this, reason] {
        QMessageBox::critical(this, tr("Trajectory Response"),
                              tr("The test did not start: %1").arg(reason));
    });
}

void MainWindow::onTrajRespFinished(const TrajRespRun &run)
{
    // Telemetry still waiting for its set-point is drawn, then the plot stops where
    // the run ended so that it can be looked at.
    m_trajRespPlot->clearSetpoints();
    m_trajRespPlot->setLiveMode(false);

    // Deferred: the run may end inside the link closing, and the questions below are
    // modal.
    QTimer::singleShot(0, this, [this, run]() mutable {
        if (!run.restoreError.isEmpty()) {
            QMessageBox::warning(this, tr("Trajectory Response"),
                                 tr("The original values of kt, kp, ki and kd may not have "
                                    "been written back: %1\n\nCheck them in the Live Test "
                                    "panel.")
                                         .arg(run.restoreError));
        }
        if (!run.disableError.isEmpty())
            QMessageBox::warning(this, tr("Trajectory Response"), run.disableError);
        // Closing the window discards the run; the user agreed to that.
        if (m_closePending)
            return;
        if (!run.benchWarning.isEmpty() && !run.samples.empty()) {
            showStatusMessage(run.benchWarning);
            QMessageBox::warning(this, tr("Trajectory Response"), run.benchWarning);
        }
        if (run.samples.empty()) {
            setTrajRespStatus(run.failure.isEmpty()
                                      ? tr("Stopped.")
                                      : tr("Stopped: %1").arg(run.failure));
            return;
        }
        if (run.interrupted
            && !askSaveInterrupted(tr("Trajectory Response stopped"), run.failure)) {
            setTrajRespStatus(tr("Stopped; the data were discarded."));
            return;
        }
        saveTrajRespRun(std::move(run));
    });
}

void MainWindow::saveTrajRespRun(TrajRespRun run)
{
    TrajRespRecord record = m_trajRecord;
    record.started = run.started;
    if (std::isfinite(run.ktRegister))
        record.ktRegister = run.ktRegister;
    record.spec = run.spec;
    record.registers = run.registers;
    record.interrupted = run.interrupted;

    const QString root = ConfigManager::resolveRecentTestsPath(m_config.storage);
    const int logRateHz = m_config.storage.log_rate_hz;
    setTrajRespStatus(tr("Calculating..."));
    // A long run is a million samples; neither the analysis nor the CSV should
    // freeze the window.
    m_trajSaveWatcher->setFuture(QtConcurrent::run([this, record, run = std::move(run), root,
                                                    logRateHz] {
        TrajRespRecord complete = record;
        complete.results = analysis::analyzeTrajResp(run.spec, run.samples);
        QMetaObject::invokeMethod(
                this, [this] { setTrajRespStatus(tr("Saving...")); }, Qt::QueuedConnection);
        TrajRespSaveResult result;
        result.folder =
                storage::saveTrajResp(root, complete, run.samples, logRateHz, &result.error);
        return result;
    }));
    updateUiState();
}

void MainWindow::onTrajRespSaved()
{
    const TrajRespSaveResult result = m_trajSaveWatcher->result();
    if (result.folder.isEmpty()) {
        setTrajRespStatus(tr("The test could not be saved."));
        QMessageBox::critical(this, tr("Trajectory Response"),
                              tr("The test could not be saved: %1").arg(result.error));
    } else {
        setTrajRespStatus(tr("Done: %1").arg(QFileInfo(result.folder).fileName()));
        showStatusMessage(tr("Test saved to %1.").arg(QDir::toNativeSeparators(result.folder)));
        // The finished test joins the list and its card opens (REQ-TEST-10).
        QString error;
        if (const auto entry =
                    storage::readTestEntry(result.folder, TestType::TrajResp, &error)) {
            addTestToList(*entry, true);
        } else {
            showStatusMessage(error);
        }
    }
    updateUiState();
}

void MainWindow::refreshTrajRespRegisters()
{
    if (!m_connected || m_currentNode < 0 || m_trajSession->isActive())
        return;
    const QStringList names = liveTestRegisters();
    for (const QString &name : names)
        m_trajRegistersToRefresh.insert(name);
    m_link->readRegisters(static_cast<quint8>(m_currentNode), names);
}

void MainWindow::setTrajRespConditionsEnabled(bool enabled)
{
    const QList<QWidget *> fields = {
            ui->TrajRespTestNameLineEdit, ui->TrajRespCommentLineEdit, ui->TrajRespFormGroupBox,
            ui->TrajRespRefValueGroupBox, ui->TrajRespAmplitudeSpinBox, ui->TrajRespFreqSpinBox,
            ui->TrajRespNPerSpinBox,      ui->TrajRespKtSpinBox,       ui->TrajRespIKpSpinBox,
            ui->TrajRespIKiSpinBox,       ui->TrajRespIKdSpinBox,      ui->TrajRespKpSpinBox,
            ui->TrajRespKdSpinBox};
    for (QWidget *field : fields)
        field->setEnabled(enabled);
    // Which gains the Reference Value leaves usable is decided in one place.
    if (enabled)
        refreshTrajRespUnits();
    else
        syncConditionSliders();
}

void MainWindow::setTrajRespStatus(const QString &text)
{
    m_trajStatusText = text;
    ui->TrajRespStatusLabel->setText(text);
}

void MainWindow::updateTrajRespTexts()
{
    QString caption = tr("Run Test");
    if (m_trajSession && m_trajSession->isActive()) {
        caption = m_trajSession->state() == TrajRespSession::State::Finishing ? tr("Stopping...")
                                                                              : tr("Stop Test");
    }
    ui->TrajRespRunTestPushButton->setText(caption);
    ui->TrajRespStatusLabel->setText(m_trajStatusText.isEmpty() ? tr("Ready") : m_trajStatusText);

    const AngleUnit unit = angleUnit();
    ui->TrajRespPositionUnitLabel->setText(units::angleUnitText(unit));
    ui->TrajRespVelocityUnitLabel->setText(units::angularVelocityUnitText(unit));
    m_trajLiveDirty = true;
    updateTrajRespLiveValues();
}

void MainWindow::updateTrajRespLiveValues()
{
    if (!m_trajLiveDirty)
        return;
    m_trajLiveDirty = false;
    const AngleUnit unit = angleUnit();
    const auto number = [](double value) { return QString::number(value, 'f', 3); };
    ui->TrajRespPositionValueLabel->setText(
            number(units::fromRadians(m_trajLiveSample.position, unit)));
    ui->TrajRespVelocityValueLabel->setText(
            number(units::fromRadians(m_trajLiveSample.velocity, unit)));
    ui->TrajRespTorqueValueLabel->setText(number(m_trajLiveSample.torque));
}

bool MainWindow::testActive() const
{
    return (m_liveSession && m_liveSession->isActive())
            || (m_trajSession && m_trajSession->isActive())
            || (m_freqSession && m_freqSession->isActive())
            || (m_bwSession && m_bwSession->isActive())
            || (m_getKtSession && m_getKtSession->isActive())
            || (m_torqueDevSession && m_torqueDevSession->isActive()) || perfActive();
}

// --- frequency response ---------------------------------------------------------------

void MainWindow::setupFreqRespUi()
{
    // Characters a folder name cannot hold simply cannot be typed (REQ-FS-06).
    ui->FreqRespTestNameLineEdit->setValidator(storage::createTestNameValidator(this));
    ui->FreqRespTestNameLineEdit->setMaxLength(storage::kMaxTestNameLength);
    ui->FreqRespTestNameLineEdit->setPlaceholderText(storage::defaultTestName());
    ui->FreqRespProgressBar->setRange(0, 100);
    ui->FreqRespProgressBar->setValue(0);

    // Run Test follows the validity of the conditions as they are typed.
    for (QDoubleSpinBox *box : {ui->FreqRespAmplitudeSpinBox, ui->FreqRespFirstFreqSpinBox,
                                ui->FreqRespLastFreqSpinBox, ui->FreqRespStepSpinBox}) {
        connect(box, &QDoubleSpinBox::valueChanged, this, [this] {
            if (!m_updatingWidgets)
                updateUiState();
        });
    }

    m_freqSession = new FreqRespSession(m_link, this);
    connect(m_freqSession, &FreqRespSession::stateChanged, this,
            &MainWindow::onFreqRespStateChanged);
    connect(m_freqSession, &FreqRespSession::statusText, this, &MainWindow::setFreqRespStatus);
    // Frequency Response runs a single sweep.
    connect(m_freqSession, &FreqRespSession::stepChanged, this,
            [this](int, int index, int total, double frequency) {
                onFreqRespStep(index, total, frequency);
            });
    connect(m_freqSession, &FreqRespSession::stepFinished, this,
            [this](int, int index, const FreqRespPoint &) {
                // The bar counts the frequencies done; the status names the one running.
                const auto steps = static_cast<int>(m_freqRecord.spec.frequencies.size());
                if (steps > 0)
                    ui->FreqRespProgressBar->setValue(100 * (index + 1) / steps);
            });
    connect(m_freqSession, &FreqRespSession::setpointsProduced, this,
            [this](const TrajectoryBatch &outputs) {
                if (m_freqSession->state() == FreqRespSession::State::Running)
                    appendSetpoints(m_freqRespPlot, outputs);
            });
    connect(m_freqSession, &FreqRespSession::startFailed, this,
            &MainWindow::onFreqRespStartFailed);
    connect(m_freqSession, &FreqRespSession::finished, this, &MainWindow::onFreqRespFinished);
    connect(ui->FreqRespRunTestPushButton, &QPushButton::clicked, this,
            &MainWindow::onFreqRespRunClicked);

    m_freqSaveWatcher = new QFutureWatcher<FreqRespSaveResult>(this);
    connect(m_freqSaveWatcher, &QFutureWatcher<FreqRespSaveResult>::finished, this,
            &MainWindow::onFreqRespSaved);

    // The live readings are redrawn with the header, at 30 Hz.
    connect(m_headerTimer, &QTimer::timeout, this, &MainWindow::updateFreqRespLiveValues);

    // Nothing has run yet: the progress side of the panel stays hidden until Run Test.
    m_freqRespPlot->setLiveMode(false);
    showRunSide(ui->FreqRespRunLayout, ui->FreqRespPreviewHeaderLayout,
                    ui->FreqRespPreviewPlotLabel, false);
    updateFreqRespTexts();
}

bool MainWindow::validateFreqRespConditions()
{
    const auto check = [](QWidget *field, bool ok, const QString &problem) {
        setStyleState(field, ok ? "" : "error");
        field->setToolTip(ok ? QString() : problem);
        return ok;
    };
    const bool amplitudeOk = check(ui->FreqRespAmplitudeSpinBox,
                                   ui->FreqRespAmplitudeSpinBox->value() > 0.0,
                                   tr("The amplitude must be greater than zero."));
    const bool firstOk = check(ui->FreqRespFirstFreqSpinBox,
                               ui->FreqRespFirstFreqSpinBox->value() > 0.0,
                               tr("The frequency must be greater than zero."));
    const bool lastOk = check(ui->FreqRespLastFreqSpinBox,
                              ui->FreqRespLastFreqSpinBox->value()
                                      >= ui->FreqRespFirstFreqSpinBox->value(),
                              tr("The last frequency must not be below the first one."));
    const bool stepOk = check(ui->FreqRespStepSpinBox, ui->FreqRespStepSpinBox->value() > 0.0,
                              tr("The step must be greater than zero."));
    return amplitudeOk && firstOk && lastOk && stepOk;
}

FreqRespSpec MainWindow::collectFreqRespSpec() const
{
    FreqRespSpec spec;
    spec.ref = refValueFromRadios(ui->FreqRespRefPositionRadioButton,
                                  ui->FreqRespRefPositionVelocityRadioButton,
                                  ui->FreqRespRefVelocityRadioButton,
                                  ui->FreqRespRefTorqueRadioButton);
    // The angle unit is a display choice only; the drive and the files get radians.
    // A torque amplitude goes to MIT.torq as typed, the way Live Test sends it.
    const double amplitude = ui->FreqRespAmplitudeSpinBox->value();
    spec.amplitude = spec.ref == RefValue::Torque ? amplitude
                                                  : units::toRadians(amplitude, angleUnit());
    // The boxes of unused gains already show zero; the mode is what decides.
    const bool positionMode =
            spec.ref == RefValue::Position || spec.ref == RefValue::PositionVelocity;
    spec.kp = positionMode ? ui->FreqRespKpSpinBox->value() : 0.0;
    spec.kd = spec.ref != RefValue::Torque ? ui->FreqRespKdSpinBox->value() : 0.0;
    spec.firstFreq = ui->FreqRespFirstFreqSpinBox->value();
    spec.lastFreq = ui->FreqRespLastFreqSpinBox->value();
    spec.stepFreq = ui->FreqRespStepSpinBox->value();
    spec.frequencies = freq_response::frequencies(spec.firstFreq, spec.lastFreq, spec.stepFreq);
    return spec;
}

void MainWindow::onFreqRespRunClicked()
{
    if (m_freqSession->isActive()) {
        m_freqSession->stop();
        return;
    }
    if (!m_connected) {
        offerConnection(tr("Frequency Response"), ui->page7_newFreqResp,
                        ui->FreqRespRunTestPushButton);
        return;
    }
    if (!m_connected || m_currentNode < 0 || m_registerWriteBatch >= 0 || m_waitingForRestart
        || m_liveSession->isActive() || m_trajSession->isActive() || m_bwSession->isActive()
        || m_getKtSession->isActive() || m_torqueDevSession->isActive() || testSaving()
        || !validateFreqRespConditions()) {
        return;
    }
    const auto nodeId = static_cast<quint8>(m_currentNode);
    const FreqRespSpec spec = collectFreqRespSpec();
    if (spec.frequencies.empty())
        return;
    const bool positionMode =
            spec.ref == RefValue::Position || spec.ref == RefValue::PositionVelocity;
    if (!checkReadyToStart(tr("Frequency Response"), nodeId, positionMode, spec.duration()))
        return;

    // What params.yaml says about the sweep is fixed now, not when it has finished.
    m_freqRecord = FreqRespRecord{};
    m_freqRecord.testName = ui->FreqRespTestNameLineEdit->text();
    m_freqRecord.comment = ui->FreqRespCommentLineEdit->text();
    m_freqRecord.deviceModel = m_drives.value(nodeId).model;
    m_freqRecord.firmwareRev = currentValue(registers::kFirmwareRev).toString().trimmed();
    m_freqRecord.nodeId = nodeId;
    if (const double gear = currentValue(registers::kGear).toDouble(); std::isfinite(gear))
        m_freqRecord.gear = gear;
    // This test leaves kt alone, so the value it ran with is the one read on connect.
    if (const double kt = currentValue(registers::kTorqueConstant).toDouble(); std::isfinite(kt))
        m_freqRecord.ktRegister = kt;
    m_freqRecord.spec = spec;

    m_freqCurrent = std::numeric_limits<double>::quiet_NaN();
    m_freqLiveSample = TelemetrySample{};
    m_freqLiveDirty = true;
    ui->FreqRespProgressBar->setValue(0);
    m_freqRespPlot->clear();
    m_freqRespPlot->setLiveMode(true);
    showRunSide(ui->FreqRespRunLayout, ui->FreqRespPreviewHeaderLayout,
                    ui->FreqRespPreviewPlotLabel, true);
    updateFreqRespTexts();

    m_freqSession->setSafetyLimits(m_config.safety);
    m_freqSession->start(nodeId, FreqRespPlan{{spec}});
}

void MainWindow::onFreqRespStateChanged()
{
    const bool active = m_freqSession->isActive();
    switch (m_freqSession->state()) {
    case FreqRespSession::State::Preparing:
        setFreqRespStatus(tr("Preparing..."));
        // The time axis counts from the start of the sweep, and goes on through the
        // pauses for cooling.
        m_freqRespPlot->restartClock();
        break;
    case FreqRespSession::State::Finishing:
        setFreqRespStatus(tr("Finishing..."));
        break;
    case FreqRespSession::State::Running:
    case FreqRespSession::State::Cooling: // the session reports the temperatures
    case FreqRespSession::State::Idle:
        break;
    }
    // The conditions describe the sweep, so they are locked for as long as it lasts
    // (REQ-UI-RUN-03).
    if (active == ui->FreqRespAmplitudeSpinBox->isEnabled())
        setFreqRespConditionsEnabled(!active);
    updateFreqRespTexts();
    updateUiState();

    if (active)
        return;
    if (m_closePending)
        QTimer::singleShot(0, this, [this] { close(); });
    // Queued ahead of the question about the data, which onFreqRespFinished() defers
    // too: the link is closed first, then the user decides.
    if (m_disconnectPending) {
        QTimer::singleShot(0, this, [this] {
            if (m_disconnectPending)
                disconnectLink();
        });
    }
}

void MainWindow::onFreqRespStep(int index, int total, double frequency)
{
    if (total <= 0)
        return;
    m_freqCurrent = frequency;
    ui->FreqRespProgressBar->setValue(100 * index / total);
    setFreqRespStatus(tr("Step %1/%2: %3 Hz")
                              .arg(index + 1)
                              .arg(total)
                              .arg(QString::number(frequency, 'f', 2)));
    updateFreqRespTexts();
}

void MainWindow::onFreqRespStartFailed(const QString &reason)
{
    m_freqRespPlot->setLiveMode(false);
    if (reason.isEmpty()) {
        setFreqRespStatus(tr("Cancelled."));
        return;
    }
    setFreqRespStatus(tr("The test did not start."));
    showStatusMessage(reason);
    // Deferred: the failure may be reported from inside a register answer.
    QTimer::singleShot(0, this, [this, reason] {
        QMessageBox::critical(this, tr("Frequency Response"),
                              tr("The test did not start: %1").arg(reason));
    });
}

void MainWindow::onFreqRespFinished(const FreqRespRun &run)
{
    // Telemetry still waiting for its set-point is drawn, then the plot stops where
    // the sweep ended so that it can be looked at.
    m_freqRespPlot->clearSetpoints();
    m_freqRespPlot->setLiveMode(false);

    // Deferred: the sweep may end inside the link closing, and the questions below are
    // modal.
    QTimer::singleShot(0, this, [this, run]() mutable {
        if (!run.disableError.isEmpty())
            QMessageBox::warning(this, tr("Frequency Response"), run.disableError);
        // Closing the window discards the sweep; the user agreed to that.
        if (m_closePending)
            return;
        if (run.steps.empty()) {
            setFreqRespStatus(run.failure.isEmpty() ? tr("Stopped.")
                                                    : tr("Stopped: %1").arg(run.failure));
            return;
        }
        if (run.interrupted
            && !askSaveInterrupted(tr("Frequency Response stopped"), run.failure)) {
            setFreqRespStatus(tr("Stopped; the data were discarded."));
            return;
        }
        saveFreqRespRun(std::move(run));
    });
}

void MainWindow::saveFreqRespRun(FreqRespRun run)
{
    FreqRespRecord record = m_freqRecord;
    record.started = run.started;
    if (!run.plan.sweeps.empty())
        record.spec = run.plan.sweeps.front();
    record.interrupted = run.interrupted;

    const QString root = ConfigManager::resolveRecentTestsPath(m_config.storage);
    const int logRateHz = m_config.storage.log_rate_hz;
    setFreqRespStatus(tr("Calculating..."));
    // The points were measured as the sweep ran; what is left is the summary and
    // several files of recordings, which should not freeze the window either.
    m_freqSaveWatcher->setFuture(QtConcurrent::run([this, record, run = std::move(run), root,
                                                    logRateHz] {
        FreqRespRecord complete = record;
        std::vector<FreqRespPoint> points;
        for (const FreqRespStep &step : run.steps) {
            if (!step.partial)
                points.push_back(step.point);
        }
        complete.results = analysis::analyzeFreqResp(points);
        QMetaObject::invokeMethod(
                this, [this] { setFreqRespStatus(tr("Saving...")); }, Qt::QueuedConnection);
        FreqRespSaveResult result;
        result.bandwidthStatus = complete.results.bandwidthStatus;
        result.folder =
                storage::saveFreqResp(root, complete, run.steps, logRateHz, &result.error);
        return result;
    }));
    updateUiState();
}

void MainWindow::onFreqRespSaved()
{
    const FreqRespSaveResult result = m_freqSaveWatcher->result();
    if (result.folder.isEmpty()) {
        setFreqRespStatus(tr("The test could not be saved."));
        QMessageBox::critical(this, tr("Frequency Response"),
                              tr("The test could not be saved: %1").arg(result.error));
        updateUiState();
        return;
    }

    QString status = tr("Done: %1").arg(QFileInfo(result.folder).fileName());
    // REQ-FR-07: a bandwidth the sweep did not reach is reported, not guessed.
    switch (result.bandwidthStatus) {
    case BandwidthStatus::AboveRange:
        status += QLatin1Char('\n')
                + tr("The bandwidth is above the highest frequency tested.");
        break;
    case BandwidthStatus::BelowRange:
        status += QLatin1Char('\n')
                + tr("The bandwidth is below the lowest frequency tested.");
        break;
    case BandwidthStatus::NoData:
        status += QLatin1Char('\n') + tr("No frequency could be measured.");
        break;
    case BandwidthStatus::Found:
        break;
    }
    setFreqRespStatus(status);
    showStatusMessage(tr("Test saved to %1.").arg(QDir::toNativeSeparators(result.folder)));
    // The finished test joins the list and its card opens (REQ-TEST-10).
    QString error;
    if (const auto entry = storage::readTestEntry(result.folder, TestType::FreqResp, &error)) {
        addTestToList(*entry, true);
    } else {
        showStatusMessage(error);
    }
    updateUiState();
}

void MainWindow::setFreqRespConditionsEnabled(bool enabled)
{
    const QList<QWidget *> fields = {
            ui->FreqRespTestNameLineEdit, ui->FreqRespCommentLineEdit,
            ui->FreqRespRefValueGroupBox, ui->FreqRespAmplitudeSpinBox,
            ui->FreqRespFirstFreqSpinBox, ui->FreqRespLastFreqSpinBox,
            ui->FreqRespStepSpinBox,      ui->FreqRespKpSpinBox,
            ui->FreqRespKdSpinBox};
    for (QWidget *field : fields)
        field->setEnabled(enabled);
    // Which gains the Reference Value leaves usable is decided in one place.
    if (enabled)
        refreshFreqRespUnits();
    else
        syncConditionSliders();
}

void MainWindow::setFreqRespStatus(const QString &text)
{
    m_freqStatusText = text;
    ui->FreqRespStatusLabel->setText(text);
}

void MainWindow::updateFreqRespTexts()
{
    QString caption = tr("Run Test");
    if (m_freqSession && m_freqSession->isActive()) {
        caption = m_freqSession->state() == FreqRespSession::State::Finishing ? tr("Stopping...")
                                                                              : tr("Stop Test");
    }
    ui->FreqRespRunTestPushButton->setText(caption);
    ui->FreqRespStatusLabel->setText(m_freqStatusText.isEmpty() ? tr("Ready") : m_freqStatusText);
    ui->FreqRespCurFreqValueLabel->setText(std::isfinite(m_freqCurrent)
                                                   ? QString::number(m_freqCurrent, 'f', 2)
                                                   : kNoValue);

    const AngleUnit unit = angleUnit();
    ui->FreqRespPositionUnitLabel->setText(units::angleUnitText(unit));
    ui->FreqRespVelocityUnitLabel->setText(units::angularVelocityUnitText(unit));
    m_freqLiveDirty = true;
    updateFreqRespLiveValues();
}

void MainWindow::updateFreqRespLiveValues()
{
    if (!m_freqLiveDirty)
        return;
    m_freqLiveDirty = false;
    const AngleUnit unit = angleUnit();
    const auto number = [](double value) { return QString::number(value, 'f', 3); };
    ui->FreqRespPositionValueLabel->setText(
            number(units::fromRadians(m_freqLiveSample.position, unit)));
    ui->FreqRespVelocityValueLabel->setText(
            number(units::fromRadians(m_freqLiveSample.velocity, unit)));
    ui->FreqRespTorqueValueLabel->setText(number(m_freqLiveSample.torque));
}

// --- bandwidth ------------------------------------------------------------------------

void MainWindow::setupBandwidthUi()
{
    // Characters a folder name cannot hold simply cannot be typed (REQ-FS-06).
    ui->BwTestNameLineEdit->setValidator(storage::createTestNameValidator(this));
    ui->BwTestNameLineEdit->setMaxLength(storage::kMaxTestNameLength);
    ui->BwTestNameLineEdit->setPlaceholderText(storage::defaultTestName());
    ui->BwProgressBar->setRange(0, 100);
    ui->BwProgressBar->setValue(0);
    ui->BwEstimateLabel->setProperty("role", "caption");

    // Run Test and the estimate follow the conditions as they are typed.
    for (QDoubleSpinBox *box :
         {ui->BwAmplitudeSpinBox, ui->BwFirstFreqSpinBox, ui->BwLastFreqSpinBox,
          ui->BwStepFreqSpinBox, ui->BwFirstKpSpinBox, ui->BwLastKpSpinBox, ui->BwStepKpSpinBox,
          ui->BwFirstKdSpinBox, ui->BwLastKdSpinBox, ui->BwStepKdSpinBox}) {
        connect(box, &QDoubleSpinBox::valueChanged, this, [this] {
            if (m_updatingWidgets)
                return;
            updateBandwidthEstimate();
            updateUiState();
        });
    }

    // The pairs of the grid run as the sweeps of one Frequency Response session.
    m_bwSession = new FreqRespSession(m_link, this);
    connect(m_bwSession, &FreqRespSession::stateChanged, this,
            &MainWindow::onBandwidthStateChanged);
    connect(m_bwSession, &FreqRespSession::statusText, this, &MainWindow::setBandwidthStatus);
    connect(m_bwSession, &FreqRespSession::stepChanged, this, &MainWindow::onBandwidthStep);
    connect(m_bwSession, &FreqRespSession::stepFinished, this,
            [this](int sweep, int index, const FreqRespPoint &) {
                onBandwidthStepFinished(sweep, index);
            });
    connect(m_bwSession, &FreqRespSession::setpointsProduced, this,
            [this](const TrajectoryBatch &outputs) {
                if (m_bwSession->state() == FreqRespSession::State::Running)
                    appendSetpoints(m_bwPlot, outputs);
            });
    connect(m_bwSession, &FreqRespSession::startFailed, this,
            &MainWindow::onBandwidthStartFailed);
    connect(m_bwSession, &FreqRespSession::finished, this, &MainWindow::onBandwidthFinished);
    connect(ui->BwRunTestPushButton, &QPushButton::clicked, this,
            &MainWindow::onBandwidthRunClicked);

    m_bwSaveWatcher = new QFutureWatcher<BandwidthSaveResult>(this);
    connect(m_bwSaveWatcher, &QFutureWatcher<BandwidthSaveResult>::finished, this,
            &MainWindow::onBandwidthSaved);

    // The live readings are redrawn with the header, at 30 Hz.
    connect(m_headerTimer, &QTimer::timeout, this, &MainWindow::updateBandwidthLiveValues);

    // Nothing has run yet: the progress side of the panel stays hidden until Run Test.
    m_bwPlot->setLiveMode(false);
    showRunSide(ui->BwRunLayout, ui->BwPreviewHeaderLayout,
                    ui->BwPreviewPlotLabel, false);
    updateBandwidthTexts();
    updateBandwidthEstimate();
}

bool MainWindow::validateBandwidthConditions()
{
    const auto check = [](QWidget *field, bool ok, const QString &problem) {
        setStyleState(field, ok ? "" : "error");
        field->setToolTip(ok ? QString() : problem);
        return ok;
    };
    const bool amplitudeOk = check(ui->BwAmplitudeSpinBox, ui->BwAmplitudeSpinBox->value() > 0.0,
                                   tr("The amplitude must be greater than zero."));
    const bool firstOk = check(ui->BwFirstFreqSpinBox, ui->BwFirstFreqSpinBox->value() > 0.0,
                               tr("The frequency must be greater than zero."));
    const bool lastOk = check(ui->BwLastFreqSpinBox,
                              ui->BwLastFreqSpinBox->value() >= ui->BwFirstFreqSpinBox->value(),
                              tr("The last frequency must not be below the first one."));
    const bool stepOk = check(ui->BwStepFreqSpinBox, ui->BwStepFreqSpinBox->value() > 0.0,
                              tr("The step must be greater than zero."));
    // A Kp range the reference does not use is not checked: it is not run.
    const bool kpUsed = !ui->BwRefVelocityRadioButton->isChecked();
    const bool lastKpOk = check(ui->BwLastKpSpinBox,
                                !kpUsed
                                        || ui->BwLastKpSpinBox->value()
                                                >= ui->BwFirstKpSpinBox->value(),
                                tr("The last Kp must not be below the first one."));
    const bool stepKpOk = check(ui->BwStepKpSpinBox, !kpUsed || ui->BwStepKpSpinBox->value() > 0.0,
                                tr("The step must be greater than zero."));
    const bool lastKdOk = check(ui->BwLastKdSpinBox,
                                ui->BwLastKdSpinBox->value() >= ui->BwFirstKdSpinBox->value(),
                                tr("The last Kd must not be below the first one."));
    const bool stepKdOk = check(ui->BwStepKdSpinBox, ui->BwStepKdSpinBox->value() > 0.0,
                                tr("The step must be greater than zero."));
    if (!(amplitudeOk && firstOk && lastOk && stepOk && lastKpOk && stepKpOk && lastKdOk
          && stepKdOk)) {
        return false;
    }
    // A fine step can make a grid far beyond anything that could be run.
    const qint64 pairs = collectBandwidthSpec().pairCount();
    const bool gridOk = pairs <= BandwidthSpec::kMaxPairs;
    const QString problem = tr("The grid has %1 pairs of gains; at most %2 can be run. Make "
                               "the Kp or Kd step larger.")
                                    .arg(pairs)
                                    .arg(BandwidthSpec::kMaxPairs);
    if (kpUsed)
        check(ui->BwStepKpSpinBox, gridOk, problem);
    check(ui->BwStepKdSpinBox, gridOk, problem);
    return gridOk;
}

BandwidthSpec MainWindow::collectBandwidthSpec() const
{
    BandwidthSpec spec;
    spec.ref = refValueFromRadios(ui->BwRefPositionRadioButton,
                                  ui->BwRefPositionVelocityRadioButton,
                                  ui->BwRefVelocityRadioButton, nullptr);
    // The angle unit is a display choice only; the drive and the files get radians.
    spec.amplitude = units::toRadians(ui->BwAmplitudeSpinBox->value(), angleUnit());
    spec.firstFreq = ui->BwFirstFreqSpinBox->value();
    spec.lastFreq = ui->BwLastFreqSpinBox->value();
    spec.stepFreq = ui->BwStepFreqSpinBox->value();
    spec.frequencies = freq_response::frequencies(spec.firstFreq, spec.lastFreq, spec.stepFreq);
    // A velocity reference sends no position gain: its grid is Kd alone, with Kp zero.
    if (spec.ref != RefValue::Velocity) {
        spec.firstKp = ui->BwFirstKpSpinBox->value();
        spec.lastKp = ui->BwLastKpSpinBox->value();
        spec.stepKp = ui->BwStepKpSpinBox->value();
        spec.kps = bandwidth::gainValues(spec.firstKp, spec.lastKp, spec.stepKp);
    } else {
        spec.kps = {0.0};
    }
    spec.firstKd = ui->BwFirstKdSpinBox->value();
    spec.lastKd = ui->BwLastKdSpinBox->value();
    spec.stepKd = ui->BwStepKdSpinBox->value();
    spec.kds = bandwidth::gainValues(spec.firstKd, spec.lastKd, spec.stepKd);
    return spec;
}

void MainWindow::updateBandwidthEstimate()
{
    const BandwidthSpec spec = collectBandwidthSpec();
    if (!validateBandwidthConditions()) {
        // A grid that is too large is worth explaining where the estimate would be.
        ui->BwEstimateLabel->setText(spec.pairCount() > BandwidthSpec::kMaxPairs
                                             ? ui->BwStepKdSpinBox->toolTip()
                                             : QString());
        return;
    }
    if (spec.pairCount() == 0 || spec.frequencies.empty()) {
        ui->BwEstimateLabel->clear();
        return;
    }
    // Every pair is counted at full length; one that drops below -3 dB early is
    // shorter, so this is an upper bound (REQ-BW-05).
    ui->BwEstimateLabel->setText(tr("Runs: %1 (%2 Kp × %3 Kd) · Frequencies per run: %4 · "
                                    "Duration: up to %5")
                                         .arg(spec.pairCount())
                                         .arg(spec.kps.size())
                                         .arg(spec.kds.size())
                                         .arg(spec.frequencies.size())
                                         .arg(durationText(spec.duration())));
}

void MainWindow::onBandwidthRunClicked()
{
    if (m_bwSession->isActive()) {
        m_bwSession->stop();
        return;
    }
    if (!m_connected) {
        offerConnection(tr("Bandwidth"), ui->page6_newBandwidth, ui->BwRunTestPushButton);
        return;
    }
    if (!m_connected || m_currentNode < 0 || m_registerWriteBatch >= 0 || m_waitingForRestart
        || m_liveSession->isActive() || m_trajSession->isActive() || m_freqSession->isActive()
        || m_getKtSession->isActive() || m_torqueDevSession->isActive() || testSaving()
        || !validateBandwidthConditions()) {
        return;
    }
    const auto nodeId = static_cast<quint8>(m_currentNode);
    const BandwidthSpec spec = collectBandwidthSpec();
    if (spec.pairCount() == 0 || spec.pairCount() > BandwidthSpec::kMaxPairs
        || spec.frequencies.empty()) {
        return;
    }
    const bool positionMode = spec.ref != RefValue::Velocity;
    if (!checkReadyToStart(tr("Bandwidth"), nodeId, positionMode, spec.duration()))
        return;

    // What params.yaml says about the test is fixed now, not when it has finished.
    m_bwRecord = BandwidthRecord{};
    m_bwRecord.testName = ui->BwTestNameLineEdit->text();
    m_bwRecord.comment = ui->BwCommentLineEdit->text();
    m_bwRecord.deviceModel = m_drives.value(nodeId).model;
    m_bwRecord.firmwareRev = currentValue(registers::kFirmwareRev).toString().trimmed();
    m_bwRecord.nodeId = nodeId;
    if (const double gear = currentValue(registers::kGear).toDouble(); std::isfinite(gear))
        m_bwRecord.gear = gear;
    // This test leaves kt alone, so the value it ran with is the one read on connect.
    if (const double kt = currentValue(registers::kTorqueConstant).toDouble(); std::isfinite(kt))
        m_bwRecord.ktRegister = kt;
    m_bwRecord.spec = spec;

    m_bwCurrentFreq = std::numeric_limits<double>::quiet_NaN();
    m_bwCurrentKp = std::numeric_limits<double>::quiet_NaN();
    m_bwCurrentKd = std::numeric_limits<double>::quiet_NaN();
    m_bwLiveSample = TelemetrySample{};
    m_bwLiveDirty = true;
    ui->BwProgressBar->setValue(0);
    m_bwPlot->clear();
    m_bwPlot->setLiveMode(true);
    showRunSide(ui->BwRunLayout, ui->BwPreviewHeaderLayout,
                    ui->BwPreviewPlotLabel, true);
    updateBandwidthTexts();

    m_bwSession->setSafetyLimits(m_config.safety);
    m_bwSession->start(nodeId, spec.plan());
}

void MainWindow::onBandwidthStateChanged()
{
    const bool active = m_bwSession->isActive();
    switch (m_bwSession->state()) {
    case FreqRespSession::State::Preparing:
        setBandwidthStatus(tr("Preparing..."));
        // The time axis counts from the start of the test, and goes on through the
        // pauses for cooling.
        m_bwPlot->restartClock();
        break;
    case FreqRespSession::State::Finishing:
        setBandwidthStatus(tr("Finishing..."));
        break;
    case FreqRespSession::State::Running:
    case FreqRespSession::State::Cooling: // the session reports the temperatures
    case FreqRespSession::State::Idle:
        break;
    }
    // The conditions describe the test, so they are locked for as long as it lasts
    // (REQ-UI-RUN-03).
    if (active == ui->BwAmplitudeSpinBox->isEnabled())
        setBandwidthConditionsEnabled(!active);
    updateBandwidthTexts();
    updateUiState();

    if (active)
        return;
    if (m_closePending)
        QTimer::singleShot(0, this, [this] { close(); });
    // Queued ahead of the question about the data, which onBandwidthFinished() defers
    // too: the link is closed first, then the user decides.
    if (m_disconnectPending) {
        QTimer::singleShot(0, this, [this] {
            if (m_disconnectPending)
                disconnectLink();
        });
    }
}

void MainWindow::onBandwidthStep(int sweep, int index, int total, double frequency)
{
    const BandwidthSpec &spec = m_bwRecord.spec;
    const qint64 pairs = spec.pairCount();
    const int kdCount = static_cast<int>(spec.kds.size());
    if (total <= 0 || pairs <= 0 || kdCount <= 0 || sweep < 0 || sweep >= pairs)
        return;
    m_bwCurrentFreq = frequency;
    m_bwCurrentKp = spec.kps[static_cast<size_t>(sweep / kdCount)];
    m_bwCurrentKd = spec.kds[static_cast<size_t>(sweep % kdCount)];
    // The bar counts every planned point; the frequencies a pair skipped after its
    // bandwidth count as done once the next pair starts (REQ-BW-13).
    ui->BwProgressBar->setValue(
            static_cast<int>(100 * (qint64(sweep) * total + index) / (pairs * total)));
    setBandwidthStatus(tr("Kp %1, Kd %2 — %3 Hz (pair %4/%5)")
                               .arg(QString::number(m_bwCurrentKp, 'g', 6),
                                    QString::number(m_bwCurrentKd, 'g', 6),
                                    QString::number(frequency, 'f', 2))
                               .arg(sweep + 1)
                               .arg(pairs));
    updateBandwidthTexts();
}

void MainWindow::onBandwidthStepFinished(int sweep, int index)
{
    const qint64 pairs = m_bwRecord.spec.pairCount();
    const auto total = static_cast<qint64>(m_bwRecord.spec.frequencies.size());
    if (pairs > 0 && total > 0) {
        ui->BwProgressBar->setValue(
                static_cast<int>(100 * (sweep * total + index + 1) / (pairs * total)));
    }
}

void MainWindow::onBandwidthStartFailed(const QString &reason)
{
    m_bwPlot->setLiveMode(false);
    if (reason.isEmpty()) {
        setBandwidthStatus(tr("Cancelled."));
        return;
    }
    setBandwidthStatus(tr("The test did not start."));
    showStatusMessage(reason);
    // Deferred: the failure may be reported from inside a register answer.
    QTimer::singleShot(0, this, [this, reason] {
        QMessageBox::critical(this, tr("Bandwidth"), tr("The test did not start: %1").arg(reason));
    });
}

void MainWindow::onBandwidthFinished(const FreqRespRun &run)
{
    // Telemetry still waiting for its set-point is drawn, then the plot stops where
    // the test ended so that it can be looked at.
    m_bwPlot->clearSetpoints();
    m_bwPlot->setLiveMode(false);
    if (!run.interrupted)
        ui->BwProgressBar->setValue(100);

    // Deferred: the test may end inside the link closing, and the questions below are
    // modal.
    QTimer::singleShot(0, this, [this, run]() mutable {
        if (!run.disableError.isEmpty())
            QMessageBox::warning(this, tr("Bandwidth"), run.disableError);
        // Closing the window discards the test; the user agreed to that.
        if (m_closePending)
            return;
        const bool measured = std::any_of(run.steps.begin(), run.steps.end(),
                                          [](const FreqRespStep &step) { return !step.partial; });
        if (!measured) {
            setBandwidthStatus(run.failure.isEmpty() ? tr("Stopped.")
                                                     : tr("Stopped: %1").arg(run.failure));
            return;
        }
        if (run.interrupted && !askSaveInterrupted(tr("Bandwidth stopped"), run.failure)) {
            setBandwidthStatus(tr("Stopped; the data were discarded."));
            return;
        }
        saveBandwidthRun(std::move(run));
    });
}

void MainWindow::saveBandwidthRun(FreqRespRun run)
{
    BandwidthRecord record = m_bwRecord;
    record.started = run.started;
    record.interrupted = run.interrupted;

    const QString root = ConfigManager::resolveRecentTestsPath(m_config.storage);
    setBandwidthStatus(tr("Calculating..."));
    m_bwSaveWatcher->setFuture(QtConcurrent::run([this, record, run = std::move(run), root] {
        BandwidthRecord complete = record;
        // The steps come in the order they ran, pair by pair. A pair whose bandwidth
        // lies above the range only counts as such if it got to its last frequency.
        std::vector<BandwidthPair> pairs;
        const auto sweeps = static_cast<int>(run.plan.sweeps.size());
        size_t i = 0;
        while (i < run.steps.size()) {
            const int s = run.steps[i].sweep;
            std::vector<FreqRespPoint> points;
            for (; i < run.steps.size() && run.steps[i].sweep == s; ++i) {
                if (!run.steps[i].partial)
                    points.push_back(run.steps[i].point);
            }
            if (s < 0 || s >= sweeps || points.empty())
                continue;
            const FreqRespSpec &sweep = run.plan.sweeps[static_cast<size_t>(s)];
            const bool complete = points.size() == sweep.frequencies.size();
            pairs.push_back(analysis::analyzeBandwidthPair(sweep.kp, sweep.kd, std::move(points),
                                                           sweep.frequencies, complete));
        }
        complete.results = analysis::bestBandwidth(pairs);
        QMetaObject::invokeMethod(
                this, [this] { setBandwidthStatus(tr("Saving...")); }, Qt::QueuedConnection);
        BandwidthSaveResult result;
        result.results = complete.results;
        result.outOfRangePairs = static_cast<int>(
                std::count_if(pairs.begin(), pairs.end(), [](const BandwidthPair &pair) {
                    return pair.bandwidth
                            && (pair.status == BandwidthStatus::AboveRange
                                || pair.status == BandwidthStatus::BelowRange);
                }));
        result.folder = storage::saveBandwidth(root, complete, pairs, &result.error);
        return result;
    }));
    updateUiState();
}

void MainWindow::onBandwidthSaved()
{
    const BandwidthSaveResult result = m_bwSaveWatcher->result();
    if (result.folder.isEmpty()) {
        setBandwidthStatus(tr("The test could not be saved."));
        QMessageBox::critical(this, tr("Bandwidth"),
                              tr("The test could not be saved: %1").arg(result.error));
        updateUiState();
        return;
    }

    QString status = tr("Done: %1").arg(QFileInfo(result.folder).fileName());
    const BandwidthResults &r = result.results;
    if (r.bestBandwidth && r.bestKp && r.bestKd) {
        status += QLatin1Char('\n')
                + tr("Best: Kp %1, Kd %2 — %3 Hz")
                          .arg(QString::number(*r.bestKp, 'g', 6),
                               QString::number(*r.bestKd, 'g', 6),
                               QString::number(*r.bestBandwidth, 'f', 2));
    } else {
        status += QLatin1Char('\n') + tr("No bandwidth could be determined.");
    }
    // REQ-BW-06: a bandwidth outside the range is recorded as the end of the range.
    if (result.outOfRangePairs > 0) {
        status += QLatin1Char('\n')
                + tr("Pairs with the bandwidth outside the swept range: %1. The end of the "
                     "range was recorded for them.")
                          .arg(result.outOfRangePairs);
    }
    setBandwidthStatus(status);
    showStatusMessage(tr("Test saved to %1.").arg(QDir::toNativeSeparators(result.folder)));
    // The finished test joins the list and its card opens (REQ-TEST-10).
    QString error;
    if (const auto entry = storage::readTestEntry(result.folder, TestType::Bandwidth, &error)) {
        addTestToList(*entry, true);
    } else {
        showStatusMessage(error);
    }
    updateUiState();
}

void MainWindow::setBandwidthConditionsEnabled(bool enabled)
{
    const QList<QWidget *> fields = {
            ui->BwTestNameLineEdit, ui->BwCommentLineEdit,  ui->BwRefValueGroupBox,
            ui->BwAmplitudeSpinBox, ui->BwFirstFreqSpinBox, ui->BwLastFreqSpinBox,
            ui->BwStepFreqSpinBox,  ui->BwFirstKpSpinBox,   ui->BwLastKpSpinBox,
            ui->BwStepKpSpinBox,    ui->BwFirstKdSpinBox,   ui->BwLastKdSpinBox,
            ui->BwStepKdSpinBox};
    for (QWidget *field : fields)
        field->setEnabled(enabled);
    // Which gains the Reference Value leaves usable is decided in one place.
    if (enabled)
        refreshBandwidthUnits();
    else
        syncConditionSliders();
}

void MainWindow::setBandwidthStatus(const QString &text)
{
    m_bwStatusText = text;
    ui->BwStatusLabel->setText(text);
}

void MainWindow::updateBandwidthTexts()
{
    QString caption = tr("Run Test");
    if (m_bwSession && m_bwSession->isActive()) {
        caption = m_bwSession->state() == FreqRespSession::State::Finishing ? tr("Stopping...")
                                                                            : tr("Stop Test");
    }
    ui->BwRunTestPushButton->setText(caption);
    ui->BwStatusLabel->setText(m_bwStatusText.isEmpty() ? tr("Ready") : m_bwStatusText);
    const auto value = [](double v, char format, int precision) {
        return std::isfinite(v) ? QString::number(v, format, precision) : kNoValue;
    };
    ui->BwCurFreqValueLabel->setText(value(m_bwCurrentFreq, 'f', 2));
    ui->BwCurKpValueLabel->setText(value(m_bwCurrentKp, 'g', 6));
    ui->BwCurKdValueLabel->setText(value(m_bwCurrentKd, 'g', 6));

    const AngleUnit unit = angleUnit();
    ui->BwPositionUnitLabel->setText(units::angleUnitText(unit));
    ui->BwVelocityUnitLabel->setText(units::angularVelocityUnitText(unit));
    m_bwLiveDirty = true;
    updateBandwidthLiveValues();
    updateBandwidthEstimate();
}

void MainWindow::updateBandwidthLiveValues()
{
    if (!m_bwLiveDirty)
        return;
    m_bwLiveDirty = false;
    const AngleUnit unit = angleUnit();
    const auto number = [](double value) { return QString::number(value, 'f', 3); };
    ui->BwPositionValueLabel->setText(number(units::fromRadians(m_bwLiveSample.position, unit)));
    ui->BwVelocityValueLabel->setText(number(units::fromRadians(m_bwLiveSample.velocity, unit)));
    ui->BwTorqueValueLabel->setText(number(m_bwLiveSample.torque));
}

// --- get k_t ---------------------------------------------------------------------------

void MainWindow::setupGetKtUi()
{
    // Characters a folder name cannot hold simply cannot be typed (REQ-FS-06).
    ui->GetKtTestNameLineEdit->setValidator(storage::createTestNameValidator(this));
    ui->GetKtTestNameLineEdit->setMaxLength(storage::kMaxTestNameLength);
    ui->GetKtTestNameLineEdit->setPlaceholderText(storage::defaultTestName());
    ui->GetKtProgressBar->setRange(0, 100);
    ui->GetKtProgressBar->setValue(0);

    // Run Test follows the validity of the conditions as they are typed.
    for (QDoubleSpinBox *box : {ui->GetKtFirstTorqueSpinBox, ui->GetKtLastTorqueSpinBox,
                                ui->GetKtStepSpinBox}) {
        connect(box, &QDoubleSpinBox::valueChanged, this, [this] {
            if (!m_updatingWidgets)
                updateUiState();
        });
    }

    m_getKtSession = new GetKtSession(m_link, m_benchLink, this);
    connect(m_getKtSession, &GetKtSession::stateChanged, this, &MainWindow::onGetKtStateChanged);
    connect(m_getKtSession, &GetKtSession::statusText, this, &MainWindow::setGetKtStatus);
    connect(m_getKtSession, &GetKtSession::stepChanged, this, &MainWindow::onGetKtStep);
    connect(m_getKtSession, &GetKtSession::setpointsProduced, this,
            [this](const TrajectoryBatch &outputs) {
                if (m_getKtSession->state() == GetKtSession::State::Running)
                    appendSetpoints(m_getKtPlot, outputs);
            });
    connect(m_getKtSession, &GetKtSession::startFailed, this, &MainWindow::onGetKtStartFailed);
    connect(m_getKtSession, &GetKtSession::finished, this, &MainWindow::onGetKtFinished);
    connect(ui->GetKtRunTestPushButton, &QPushButton::clicked, this,
            &MainWindow::onGetKtRunClicked);

    m_getKtSaveWatcher = new QFutureWatcher<GetKtSaveResult>(this);
    connect(m_getKtSaveWatcher, &QFutureWatcher<GetKtSaveResult>::finished, this,
            &MainWindow::onGetKtSaved);

    // The live readings are redrawn with the header, at 30 Hz.
    connect(m_headerTimer, &QTimer::timeout, this, &MainWindow::updateGetKtLiveValues);

    // Nothing has run yet: the progress side of the panel stays hidden until Run Test.
    m_getKtPlot->setLiveMode(false);
    showRunSide(ui->GetKtRunLayout, ui->GetKtPreviewHeaderLayout, ui->GetKtPreviewPlotLabel,
                false);
    updateGetKtTexts();
}

bool MainWindow::validateGetKtConditions()
{
    const auto check = [](QWidget *field, bool ok, const QString &problem) {
        setStyleState(field, ok ? "" : "error");
        field->setToolTip(ok ? QString() : problem);
        return ok;
    };
    const bool firstOk = check(ui->GetKtFirstTorqueSpinBox,
                               ui->GetKtFirstTorqueSpinBox->value() > 0.0,
                               tr("The current must be greater than zero."));
    const bool lastOk = check(ui->GetKtLastTorqueSpinBox,
                              ui->GetKtLastTorqueSpinBox->value()
                                      >= ui->GetKtFirstTorqueSpinBox->value(),
                              tr("The last current must not be below the first one."));
    const bool stepOk = check(ui->GetKtStepSpinBox, ui->GetKtStepSpinBox->value() > 0.0,
                              tr("The step must be greater than zero."));
    return firstOk && lastOk && stepOk;
}

GetKtSpec MainWindow::collectGetKtSpec() const
{
    GetKtSpec spec;
    spec.firstCurrent = ui->GetKtFirstTorqueSpinBox->value();
    spec.lastCurrent = ui->GetKtLastTorqueSpinBox->value();
    spec.stepCurrent = ui->GetKtStepSpinBox->value();
    spec.currents = get_kt::currents(spec.firstCurrent, spec.lastCurrent, spec.stepCurrent);
    return spec;
}

void MainWindow::refreshGetKtRanges()
{
    // Asking for more current than max_i would only measure the drive's limit.
    for (QDoubleSpinBox *box : {ui->GetKtFirstTorqueSpinBox, ui->GetKtLastTorqueSpinBox,
                                ui->GetKtStepSpinBox}) {
        box->setMaximum(m_driveLimits.max_current);
    }
    syncConditionSliders();
}

void MainWindow::onGetKtRunClicked()
{
    if (m_getKtSession->isActive()) {
        m_getKtSession->stop();
        return;
    }
    if (!m_connected) {
        offerConnection(tr("Get k_t"), ui->page4_newGetKt, ui->GetKtRunTestPushButton);
        return;
    }
    if (!m_connected || m_currentNode < 0 || m_registerWriteBatch >= 0 || m_waitingForRestart
        || testActive() || testSaving() || !validateGetKtConditions()) {
        return;
    }
    const QString title = tr("Get k_t");
    const auto nodeId = static_cast<quint8>(m_currentNode);
    const GetKtSpec spec = collectGetKtSpec();
    if (spec.currents.empty())
        return;
    // The DYN-200 torque is what this test measures.
    if (!m_benchTorqueSensorConnected) {
        QMessageBox::critical(this, title,
                              tr("The test measures the torque with the DYN-200 torque "
                                 "sensor, which is not connected.\n\n%1")
                                      .arg(m_benchLink->missingReason()));
        return;
    }
    if (!checkReadyToStart(title, nodeId, false, spec.duration()))
        return;
    const std::optional<int> angDir = driveAngleDirection(title);
    if (!angDir)
        return;
    if (QMessageBox::question(this, title,
                              tr("The motor is driven with current in both directions, and the "
                                 "brake is not used: make sure the shaft is held.\n\nkt is set "
                                 "to 1.0 for the test and restored afterwards.\n\nStart the "
                                 "test?"))
        != QMessageBox::Yes) {
        return;
    }

    // What params.yaml says about the run is fixed now, not when it has finished.
    m_getKtRecord = GetKtRecord{};
    m_getKtRecord.testName = ui->GetKtTestNameLineEdit->text();
    m_getKtRecord.comment = ui->GetKtCommentLineEdit->text();
    m_getKtRecord.deviceModel = m_drives.value(nodeId).model;
    m_getKtRecord.firmwareRev = currentValue(registers::kFirmwareRev).toString().trimmed();
    m_getKtRecord.nodeId = nodeId;
    if (const double gear = currentValue(registers::kGear).toDouble(); std::isfinite(gear))
        m_getKtRecord.gear = gear;
    m_getKtRecord.angDir = angDir;
    m_getKtRecord.spec = spec;

    m_getKtDriveLost = false;
    m_getKtCurrent = std::numeric_limits<double>::quiet_NaN();
    m_getKtLiveSample = TelemetrySample{};
    m_getKtLiveDirty = true;
    ui->GetKtProgressBar->setValue(0);
    m_getKtPlot->clear();
    m_getKtPlot->setLiveMode(true);
    showRunSide(ui->GetKtRunLayout, ui->GetKtPreviewHeaderLayout, ui->GetKtPreviewPlotLabel,
                true);
    updateGetKtTexts();

    // The test compares the DYN-200 with the drive, so for the run its readings come in
    // the drive's frame: the recording, the files and the plots alike.
    m_benchSign = dynoSign(*angDir);
    applyBenchScales();
    m_getKtSession->setSafetyLimits(m_config.safety);
    m_getKtSession->start(nodeId, spec);
}

void MainWindow::onGetKtStateChanged()
{
    const bool active = m_getKtSession->isActive();
    switch (m_getKtSession->state()) {
    case GetKtSession::State::Preparing:
        setGetKtStatus(tr("Preparing..."));
        m_getKtClockPending = true;
        break;
    case GetKtSession::State::Finishing:
        setGetKtStatus(tr("Finishing..."));
        break;
    case GetKtSession::State::Running:
        // The time axis counts from the start of the recording, and goes on through
        // the pauses for cooling. The worker starts right after this.
        if (std::exchange(m_getKtClockPending, false))
            m_getKtPlot->restartClock();
        break;
    case GetKtSession::State::Cooling: // the session reports the temperature
    case GetKtSession::State::Idle:
        break;
    }
    // The conditions describe the run, so they are locked for as long as it lasts
    // (REQ-UI-RUN-03).
    if (active == ui->GetKtFirstTorqueSpinBox->isEnabled())
        setGetKtConditionsEnabled(!active);
    updateGetKtTexts();
    updateUiState();

    if (active)
        return;
    // The recording is over: the DYN-200 is read as the bench sees it again.
    m_benchSign = 1.0;
    applyBenchScales();
    // The header shows kt as the drive holds it after the restore, not as it was read
    // during the run.
    if (m_link->isOpen() && m_drives.contains(m_getKtSession->nodeId()))
        m_link->readRegister(m_getKtSession->nodeId(),
                             QString::fromLatin1(registers::kTorqueConstant));
    // Deferred: the state change may come from inside a register answer or from the
    // link closing.
    if (m_getKtDriveLost) {
        m_getKtDriveLost = false;
        QTimer::singleShot(0, this, [this] {
            if (m_currentNode >= 0 && m_link->isOpen())
                handleCurrentDriveLost(static_cast<quint8>(m_currentNode));
        });
    }
    if (m_closePending)
        QTimer::singleShot(0, this, [this] { close(); });
    // Queued ahead of the question about the data, which onGetKtFinished() defers
    // too: the link is closed first, then the user decides.
    if (m_disconnectPending) {
        QTimer::singleShot(0, this, [this] {
            if (m_disconnectPending)
                disconnectLink();
        });
    }
}

void MainWindow::onGetKtStep(int index, int total, double current)
{
    if (total <= 0)
        return;
    m_getKtCurrent = current;
    ui->GetKtProgressBar->setValue(100 * index / total);
    setGetKtStatus(tr("Step %1/%2: %3 A")
                           .arg(index + 1)
                           .arg(total)
                           .arg(QString::number(current, 'f', 3)));
    updateGetKtTexts();
}

void MainWindow::onGetKtStartFailed(const QString &reason)
{
    m_getKtPlot->setLiveMode(false);
    if (reason.isEmpty()) {
        setGetKtStatus(tr("Cancelled."));
        return;
    }
    setGetKtStatus(tr("The test did not start."));
    showStatusMessage(reason);
    // Deferred: the failure may be reported from inside a register answer.
    QTimer::singleShot(0, this, [this, reason] {
        QMessageBox::critical(this, tr("Get k_t"), tr("The test did not start: %1").arg(reason));
    });
}

void MainWindow::onGetKtFinished(const GetKtRun &run)
{
    // Telemetry still waiting for its set-point is drawn, then the plot stops where
    // the run ended so that it can be looked at.
    m_getKtPlot->clearSetpoints();
    m_getKtPlot->setLiveMode(false);
    if (!run.interrupted)
        ui->GetKtProgressBar->setValue(100);

    // Deferred: the run may end inside the link closing, and the questions below are
    // modal.
    QTimer::singleShot(0, this, [this, run]() mutable {
        if (!run.restoreError.isEmpty()) {
            QMessageBox::warning(this, tr("Get k_t"),
                                 tr("The original value of kt may not have been written back: "
                                    "%1\n\nCheck it in the Live Test panel.")
                                         .arg(run.restoreError));
        }
        if (!run.disableError.isEmpty())
            QMessageBox::warning(this, tr("Get k_t"), run.disableError);
        // Closing the window discards the run; the user agreed to that.
        if (m_closePending)
            return;
        if (run.samples.empty()) {
            setGetKtStatus(run.failure.isEmpty() ? tr("Stopped.")
                                                 : tr("Stopped: %1").arg(run.failure));
            return;
        }
        if (run.interrupted && !askSaveInterrupted(tr("Get k_t stopped"), run.failure)) {
            setGetKtStatus(tr("Stopped; the data were discarded."));
            return;
        }
        saveGetKtRun(std::move(run));
    });
}

void MainWindow::saveGetKtRun(GetKtRun run)
{
    GetKtRecord record = m_getKtRecord;
    record.started = run.started;
    if (std::isfinite(run.ktRegister))
        record.ktRegister = run.ktRegister;
    record.spec = run.spec;
    record.interrupted = run.interrupted;

    const QString root = ConfigManager::resolveRecentTestsPath(m_config.storage);
    const int logRateHz = m_config.storage.log_rate_hz;
    setGetKtStatus(tr("Calculating..."));
    m_getKtSaveWatcher->setFuture(QtConcurrent::run([this, record, run = std::move(run), root,
                                                     logRateHz] {
        GetKtRecord complete = record;
        complete.analysis = analysis::analyzeGetKt(run.spec, run.samples);
        QMetaObject::invokeMethod(
                this, [this] { setGetKtStatus(tr("Saving...")); }, Qt::QueuedConnection);
        GetKtSaveResult result;
        result.results = complete.analysis.results;
        result.folder = storage::saveGetKt(root, complete, run.samples, logRateHz, &result.error);
        return result;
    }));
    updateUiState();
}

void MainWindow::onGetKtSaved()
{
    const GetKtSaveResult result = m_getKtSaveWatcher->result();
    if (result.folder.isEmpty()) {
        setGetKtStatus(tr("The test could not be saved."));
        QMessageBox::critical(this, tr("Get k_t"),
                              tr("The test could not be saved: %1").arg(result.error));
        updateUiState();
        return;
    }

    const GetKtResults &r = result.results;
    const auto number = [this](const std::optional<double> &value) {
        return value ? QString::number(*value, 'f', m_config.ui.result_decimals) : kNoValue;
    };
    QString status = tr("Done: %1").arg(QFileInfo(result.folder).fileName());
    status += QLatin1Char('\n')
            + tr("k_t: %1 N·m/A (max error %2 %), %3 (+), %4 (-)")
                      .arg(number(r.ktMean), number(r.maxRelError), number(r.ktPlus),
                           number(r.ktMinus));
    if (!r.ktMean) {
        status += QLatin1Char('\n')
                + tr("The torque constant could not be measured in both directions.");
    } else if (*r.ktMean < 0.0) {
        // The sign of the DYN-200 reading depends on how the sensor is mounted.
        status += QLatin1Char('\n')
                + tr("k_t is negative: check the sign of the torque scale in Preferences.");
    }
    setGetKtStatus(status);
    showStatusMessage(tr("Test saved to %1.").arg(QDir::toNativeSeparators(result.folder)));
    // The finished test joins the list and its card opens (REQ-TEST-10).
    QString error;
    if (const auto entry = storage::readTestEntry(result.folder, TestType::GetKt, &error))
        addTestToList(*entry, true);
    else
        showStatusMessage(error);
    updateUiState();
}

void MainWindow::setGetKtConditionsEnabled(bool enabled)
{
    const QList<QWidget *> fields = {ui->GetKtTestNameLineEdit, ui->GetKtCommentLineEdit,
                                     ui->GetKtFirstTorqueSpinBox, ui->GetKtLastTorqueSpinBox,
                                     ui->GetKtStepSpinBox};
    for (QWidget *field : fields)
        field->setEnabled(enabled);
    syncConditionSliders();
}

void MainWindow::setGetKtStatus(const QString &text)
{
    m_getKtStatusText = text;
    ui->GetKtStatusLabel->setText(text);
}

void MainWindow::updateGetKtTexts()
{
    QString caption = tr("Run Test");
    if (m_getKtSession && m_getKtSession->isActive()) {
        caption = m_getKtSession->state() == GetKtSession::State::Finishing ? tr("Stopping...")
                                                                            : tr("Stop Test");
    }
    ui->GetKtRunTestPushButton->setText(caption);
    ui->GetKtStatusLabel->setText(m_getKtStatusText.isEmpty() ? tr("Ready") : m_getKtStatusText);
    ui->GetKtCurTorqueValueLabel->setText(std::isfinite(m_getKtCurrent)
                                                  ? QString::number(m_getKtCurrent, 'f', 3)
                                                  : kNoValue);

    const AngleUnit unit = angleUnit();
    ui->GetKtPositionUnitLabel->setText(units::angleUnitText(unit));
    ui->GetKtVelocityUnitLabel->setText(units::angularVelocityUnitText(unit));
    m_getKtLiveDirty = true;
    updateGetKtLiveValues();
}

void MainWindow::updateGetKtLiveValues()
{
    if (!m_getKtLiveDirty)
        return;
    m_getKtLiveDirty = false;
    const AngleUnit unit = angleUnit();
    const auto number = [](double value) { return QString::number(value, 'f', 3); };
    ui->GetKtPositionValueLabel->setText(
            number(units::fromRadians(m_getKtLiveSample.position, unit)));
    ui->GetKtVelocityValueLabel->setText(
            number(units::fromRadians(m_getKtLiveSample.velocity, unit)));
    ui->GetKtTorqueValueLabel->setText(number(m_getKtLiveSample.torque));
}

// --- torque deviation ------------------------------------------------------------------

void MainWindow::setupTorqueDevUi()
{
    // Characters a folder name cannot hold simply cannot be typed (REQ-FS-06).
    ui->TorqueDevTestNameLineEdit->setValidator(storage::createTestNameValidator(this));
    ui->TorqueDevTestNameLineEdit->setMaxLength(storage::kMaxTestNameLength);
    ui->TorqueDevTestNameLineEdit->setPlaceholderText(storage::defaultTestName());
    ui->TorqueDevProgressBar->setRange(0, 100);
    ui->TorqueDevProgressBar->setValue(0);

    // Run Test follows the validity of the conditions as they are typed.
    for (QDoubleSpinBox *box : {ui->TorqueDevFirstTorqueSpinBox, ui->TorqueDevLastTorqueSpinBox,
                                ui->TorqueDevStepSpinBox}) {
        connect(box, &QDoubleSpinBox::valueChanged, this, [this] {
            if (!m_updatingWidgets)
                updateUiState();
        });
    }

    m_torqueDevSession = new TorqueDevSession(m_link, m_benchLink, this);
    connect(m_torqueDevSession, &TorqueDevSession::stateChanged, this,
            &MainWindow::onTorqueDevStateChanged);
    connect(m_torqueDevSession, &TorqueDevSession::statusText, this,
            &MainWindow::setTorqueDevStatus);
    connect(m_torqueDevSession, &TorqueDevSession::stepChanged, this,
            &MainWindow::onTorqueDevStep);
    connect(m_torqueDevSession, &TorqueDevSession::setpointsProduced, this,
            [this](const TrajectoryBatch &outputs) {
                if (m_torqueDevSession->state() == TorqueDevSession::State::Running)
                    appendSetpoints(m_torqueDevPlot, outputs);
            });
    connect(m_torqueDevSession, &TorqueDevSession::startFailed, this,
            &MainWindow::onTorqueDevStartFailed);
    connect(m_torqueDevSession, &TorqueDevSession::finished, this,
            &MainWindow::onTorqueDevFinished);
    connect(ui->TorqueDevRunTestPushButton, &QPushButton::clicked, this,
            &MainWindow::onTorqueDevRunClicked);

    m_torqueDevSaveWatcher = new QFutureWatcher<TorqueDevSaveResult>(this);
    connect(m_torqueDevSaveWatcher, &QFutureWatcher<TorqueDevSaveResult>::finished, this,
            &MainWindow::onTorqueDevSaved);

    // The live readings are redrawn with the header, at 30 Hz.
    connect(m_headerTimer, &QTimer::timeout, this, &MainWindow::updateTorqueDevLiveValues);

    // Nothing has run yet: the progress side of the panel stays hidden until Run Test.
    m_torqueDevPlot->setLiveMode(false);
    showRunSide(ui->TorqueDevRunLayout, ui->TorqueDevPreviewHeaderLayout,
                ui->TorqueDevPreviewPlotLabel, false);
    updateTorqueDevTexts();
}

bool MainWindow::validateTorqueDevConditions()
{
    const auto check = [](QWidget *field, bool ok, const QString &problem) {
        setStyleState(field, ok ? "" : "error");
        field->setToolTip(ok ? QString() : problem);
        return ok;
    };
    const bool firstOk = check(ui->TorqueDevFirstTorqueSpinBox,
                               ui->TorqueDevFirstTorqueSpinBox->value() > 0.0,
                               tr("The torque must be greater than zero."));
    const bool lastOk = check(ui->TorqueDevLastTorqueSpinBox,
                              ui->TorqueDevLastTorqueSpinBox->value()
                                      >= ui->TorqueDevFirstTorqueSpinBox->value(),
                              tr("The last torque must not be below the first one."));
    const bool stepOk = check(ui->TorqueDevStepSpinBox, ui->TorqueDevStepSpinBox->value() > 0.0,
                              tr("The step must be greater than zero."));
    return firstOk && lastOk && stepOk;
}

TorqueDevSpec MainWindow::collectTorqueDevSpec() const
{
    TorqueDevSpec spec;
    spec.firstTorque = ui->TorqueDevFirstTorqueSpinBox->value();
    spec.lastTorque = ui->TorqueDevLastTorqueSpinBox->value();
    spec.stepTorque = ui->TorqueDevStepSpinBox->value();
    spec.torques = torque_dev::torques(spec.firstTorque, spec.lastTorque, spec.stepTorque);
    return spec;
}

void MainWindow::refreshTorqueDevRanges()
{
    // Asking for more torque than the drive allows would only measure its limit.
    for (QDoubleSpinBox *box : {ui->TorqueDevFirstTorqueSpinBox, ui->TorqueDevLastTorqueSpinBox,
                                ui->TorqueDevStepSpinBox}) {
        box->setMaximum(m_driveLimits.max_torque);
    }
    syncConditionSliders();
}

void MainWindow::onTorqueDevRunClicked()
{
    if (m_torqueDevSession->isActive()) {
        m_torqueDevSession->stop();
        return;
    }
    if (!m_connected) {
        offerConnection(tr("Torque Deviation"), ui->page10_newTorqueDev,
                        ui->TorqueDevRunTestPushButton);
        return;
    }
    if (!m_connected || m_currentNode < 0 || m_registerWriteBatch >= 0 || m_waitingForRestart
        || testActive() || testSaving() || !validateTorqueDevConditions()) {
        return;
    }
    const QString title = tr("Torque Deviation");
    const auto nodeId = static_cast<quint8>(m_currentNode);
    const TorqueDevSpec spec = collectTorqueDevSpec();
    if (spec.torques.empty())
        return;
    // The DYN-200 torque is what this test measures.
    if (!m_benchTorqueSensorConnected) {
        QMessageBox::critical(this, title,
                              tr("The test measures the torque with the DYN-200 torque "
                                 "sensor, which is not connected.\n\n%1")
                                      .arg(m_benchLink->missingReason()));
        return;
    }
    if (!checkReadyToStart(title, nodeId, false, spec.duration()))
        return;
    const std::optional<int> angDir = driveAngleDirection(title);
    if (!angDir)
        return;
    const double kt = currentValue(registers::kTorqueConstant).toDouble();
    if (QMessageBox::question(this, title,
                              tr("The motor is driven with torque in both directions, and the "
                                 "brake is not used: make sure the shaft is held.\n\nThe torque "
                                 "is commanded with the kt the actuator holds now (%1 N·m/A).\n\n"
                                 "Start the test?")
                                      .arg(std::isfinite(kt) ? QString::number(kt, 'f', 3)
                                                             : kNoValue))
        != QMessageBox::Yes) {
        return;
    }

    // What params.yaml says about the run is fixed now, not when it has finished.
    m_torqueDevRecord = TorqueDevRecord{};
    m_torqueDevRecord.testName = ui->TorqueDevTestNameLineEdit->text();
    m_torqueDevRecord.comment = ui->TorqueDevCommentLineEdit->text();
    m_torqueDevRecord.deviceModel = m_drives.value(nodeId).model;
    m_torqueDevRecord.firmwareRev = currentValue(registers::kFirmwareRev).toString().trimmed();
    m_torqueDevRecord.nodeId = nodeId;
    if (const double gear = currentValue(registers::kGear).toDouble(); std::isfinite(gear))
        m_torqueDevRecord.gear = gear;
    if (std::isfinite(kt))
        m_torqueDevRecord.ktRegister = kt;
    m_torqueDevRecord.angDir = angDir;
    m_torqueDevRecord.spec = spec;

    m_torqueDevTorque = std::numeric_limits<double>::quiet_NaN();
    m_torqueDevLiveSample = TelemetrySample{};
    m_torqueDevLiveDirty = true;
    ui->TorqueDevProgressBar->setValue(0);
    m_torqueDevPlot->clear();
    m_torqueDevPlot->setLiveMode(true);
    showRunSide(ui->TorqueDevRunLayout, ui->TorqueDevPreviewHeaderLayout,
                ui->TorqueDevPreviewPlotLabel, true);
    updateTorqueDevTexts();

    // The test compares the DYN-200 with the drive, so for the run its readings come in
    // the drive's frame: the recording, the files and the plots alike.
    m_benchSign = dynoSign(*angDir);
    applyBenchScales();
    m_torqueDevSession->setSafetyLimits(m_config.safety);
    m_torqueDevSession->start(nodeId, spec);
}

void MainWindow::onTorqueDevStateChanged()
{
    const bool active = m_torqueDevSession->isActive();
    switch (m_torqueDevSession->state()) {
    case TorqueDevSession::State::Preparing:
        setTorqueDevStatus(tr("Preparing..."));
        m_torqueDevClockPending = true;
        break;
    case TorqueDevSession::State::Finishing:
        setTorqueDevStatus(tr("Finishing..."));
        break;
    case TorqueDevSession::State::Running:
        // The time axis counts from the start of the recording, and goes on through
        // the pauses for cooling. The worker starts right after this.
        if (std::exchange(m_torqueDevClockPending, false))
            m_torqueDevPlot->restartClock();
        break;
    case TorqueDevSession::State::Cooling: // the session reports the temperature
    case TorqueDevSession::State::Idle:
        break;
    }
    // The conditions describe the run, so they are locked for as long as it lasts
    // (REQ-UI-RUN-03).
    if (active == ui->TorqueDevFirstTorqueSpinBox->isEnabled())
        setTorqueDevConditionsEnabled(!active);
    updateTorqueDevTexts();
    updateUiState();

    if (active)
        return;
    // The recording is over: the DYN-200 is read as the bench sees it again.
    m_benchSign = 1.0;
    applyBenchScales();
    // Deferred: the state change may come from the link closing.
    if (m_closePending)
        QTimer::singleShot(0, this, [this] { close(); });
    // Queued ahead of the question about the data, which onTorqueDevFinished() defers
    // too: the link is closed first, then the user decides.
    if (m_disconnectPending) {
        QTimer::singleShot(0, this, [this] {
            if (m_disconnectPending)
                disconnectLink();
        });
    }
}

void MainWindow::onTorqueDevStep(int index, int total, double torque)
{
    if (total <= 0)
        return;
    m_torqueDevTorque = torque;
    ui->TorqueDevProgressBar->setValue(100 * index / total);
    setTorqueDevStatus(tr("Step %1/%2: %3 N·m")
                               .arg(index + 1)
                               .arg(total)
                               .arg(QString::number(torque, 'f', 3)));
    updateTorqueDevTexts();
}

void MainWindow::onTorqueDevStartFailed(const QString &reason)
{
    m_torqueDevPlot->setLiveMode(false);
    if (reason.isEmpty()) {
        setTorqueDevStatus(tr("Cancelled."));
        return;
    }
    setTorqueDevStatus(tr("The test did not start."));
    showStatusMessage(reason);
    // Deferred: the failure may be reported from inside a register answer.
    QTimer::singleShot(0, this, [this, reason] {
        QMessageBox::critical(this, tr("Torque Deviation"),
                              tr("The test did not start: %1").arg(reason));
    });
}

void MainWindow::onTorqueDevFinished(const TorqueDevRun &run)
{
    // Telemetry still waiting for its set-point is drawn, then the plot stops where
    // the run ended so that it can be looked at.
    m_torqueDevPlot->clearSetpoints();
    m_torqueDevPlot->setLiveMode(false);
    if (!run.interrupted)
        ui->TorqueDevProgressBar->setValue(100);

    // Deferred: the run may end inside the link closing, and the questions below are
    // modal.
    QTimer::singleShot(0, this, [this, run]() mutable {
        if (!run.disableError.isEmpty())
            QMessageBox::warning(this, tr("Torque Deviation"), run.disableError);
        // Closing the window discards the run; the user agreed to that.
        if (m_closePending)
            return;
        if (run.samples.empty()) {
            setTorqueDevStatus(run.failure.isEmpty() ? tr("Stopped.")
                                                     : tr("Stopped: %1").arg(run.failure));
            return;
        }
        if (run.interrupted && !askSaveInterrupted(tr("Torque Deviation stopped"), run.failure)) {
            setTorqueDevStatus(tr("Stopped; the data were discarded."));
            return;
        }
        saveTorqueDevRun(std::move(run));
    });
}

void MainWindow::saveTorqueDevRun(TorqueDevRun run)
{
    TorqueDevRecord record = m_torqueDevRecord;
    record.started = run.started;
    record.spec = run.spec;
    record.interrupted = run.interrupted;

    const QString root = ConfigManager::resolveRecentTestsPath(m_config.storage);
    const int logRateHz = m_config.storage.log_rate_hz;
    setTorqueDevStatus(tr("Calculating..."));
    m_torqueDevSaveWatcher->setFuture(QtConcurrent::run([this, record, run = std::move(run),
                                                         root, logRateHz] {
        TorqueDevRecord complete = record;
        complete.analysis = analysis::analyzeTorqueDeviation(run.spec, run.samples);
        QMetaObject::invokeMethod(
                this, [this] { setTorqueDevStatus(tr("Saving...")); }, Qt::QueuedConnection);
        TorqueDevSaveResult result;
        result.results = complete.analysis.results;
        result.folder = storage::saveTorqueDeviation(root, complete, run.samples, logRateHz,
                                                     &result.error);
        return result;
    }));
    updateUiState();
}

void MainWindow::onTorqueDevSaved()
{
    const TorqueDevSaveResult result = m_torqueDevSaveWatcher->result();
    if (result.folder.isEmpty()) {
        setTorqueDevStatus(tr("The test could not be saved."));
        QMessageBox::critical(this, tr("Torque Deviation"),
                              tr("The test could not be saved: %1").arg(result.error));
        updateUiState();
        return;
    }

    const TorqueDevResults &r = result.results;
    const auto number = [this](const std::optional<double> &value) {
        return value ? QString::number(*value, 'f', m_config.ui.result_decimals) : kNoValue;
    };
    QString status = tr("Done: %1").arg(QFileInfo(result.folder).fileName());
    status += QLatin1Char('\n')
            + tr("Max deviation: %1 N·m (%2 %) CW, %3 N·m (%4 %) CCW")
                      .arg(number(r.maxAbsPlus), number(r.maxRelPlus), number(r.maxAbsMinus),
                           number(r.maxRelMinus));
    if (!r.maxAbsPlus && !r.maxAbsMinus) {
        status += QLatin1Char('\n') + tr("The torque could not be measured in either direction.");
    }
    setTorqueDevStatus(status);
    showStatusMessage(tr("Test saved to %1.").arg(QDir::toNativeSeparators(result.folder)));
    // The finished test joins the list and its card opens (REQ-TEST-10).
    QString error;
    if (const auto entry =
                storage::readTestEntry(result.folder, TestType::TorqueDeviation, &error))
        addTestToList(*entry, true);
    else
        showStatusMessage(error);
    updateUiState();
}

void MainWindow::setTorqueDevConditionsEnabled(bool enabled)
{
    const QList<QWidget *> fields = {ui->TorqueDevTestNameLineEdit, ui->TorqueDevCommentLineEdit,
                                     ui->TorqueDevFirstTorqueSpinBox,
                                     ui->TorqueDevLastTorqueSpinBox, ui->TorqueDevStepSpinBox};
    for (QWidget *field : fields)
        field->setEnabled(enabled);
    syncConditionSliders();
}

void MainWindow::setTorqueDevStatus(const QString &text)
{
    m_torqueDevStatusText = text;
    ui->TorqueDevStatusLabel->setText(text);
}

void MainWindow::updateTorqueDevTexts()
{
    QString caption = tr("Run Test");
    if (m_torqueDevSession && m_torqueDevSession->isActive()) {
        caption = m_torqueDevSession->state() == TorqueDevSession::State::Finishing
                ? tr("Stopping...")
                : tr("Stop Test");
    }
    ui->TorqueDevRunTestPushButton->setText(caption);
    ui->TorqueDevStatusLabel->setText(m_torqueDevStatusText.isEmpty() ? tr("Ready")
                                                                      : m_torqueDevStatusText);
    ui->TorqueDevCurTorqueValueLabel->setText(std::isfinite(m_torqueDevTorque)
                                                      ? QString::number(m_torqueDevTorque, 'f', 3)
                                                      : kNoValue);

    const AngleUnit unit = angleUnit();
    ui->TorqueDevPositionUnitLabel->setText(units::angleUnitText(unit));
    ui->TorqueDevVelocityUnitLabel->setText(units::angularVelocityUnitText(unit));
    m_torqueDevLiveDirty = true;
    updateTorqueDevLiveValues();
}

void MainWindow::updateTorqueDevLiveValues()
{
    if (!m_torqueDevLiveDirty)
        return;
    m_torqueDevLiveDirty = false;
    const AngleUnit unit = angleUnit();
    const auto number = [](double value) { return QString::number(value, 'f', 3); };
    ui->TorqueDevPositionValueLabel->setText(
            number(units::fromRadians(m_torqueDevLiveSample.position, unit)));
    ui->TorqueDevVelocityValueLabel->setText(
            number(units::fromRadians(m_torqueDevLiveSample.velocity, unit)));
    ui->TorqueDevTorqueValueLabel->setText(number(m_torqueDevLiveSample.torque));
}

// --- performance -----------------------------------------------------------------------

void MainWindow::setupPerformanceUi()
{
    // Characters a folder name cannot hold simply cannot be typed (REQ-FS-06).
    ui->PerfTestNameLineEdit->setValidator(storage::createTestNameValidator(this));
    ui->PerfTestNameLineEdit->setMaxLength(storage::kMaxTestNameLength);
    ui->PerfTestNameLineEdit->setPlaceholderText(storage::defaultTestName());
    ui->PerfProgressBar->setRange(0, 100);
    ui->PerfProgressBar->setValue(0);

    // Run Test follows the validity of the conditions as they are typed.
    for (QDoubleSpinBox *box : {ui->PerfFirstExtCurrentSpinBox, ui->PerfLastExtCurrentSpinBox,
                                ui->PerfStepSpinBox}) {
        connect(box, &QDoubleSpinBox::valueChanged, this, [this] {
            if (!m_updatingWidgets)
                updateUiState();
        });
    }
    for (QCheckBox *box : {ui->PerfStageNoLoadCheckBox, ui->PerfStageLoadedCheckBox,
                           ui->PerfStageStallCheckBox}) {
        connect(box, &QCheckBox::toggled, this, [this] {
            if (!m_updatingWidgets)
                updateUiState();
        });
    }

    m_perfSession = new PerformanceSession(m_link, m_benchLink, this);
    connect(m_perfSession, &PerformanceSession::stateChanged, this,
            &MainWindow::onPerfStateChanged);
    connect(m_perfSession, &PerformanceSession::statusText, this,
            &MainWindow::setPerfStageStatus);
    connect(m_perfSession, &PerformanceSession::stepChanged, this, &MainWindow::onPerfStep);
    connect(m_perfSession, &PerformanceSession::setpointsProduced, this,
            [this](const TrajectoryBatch &outputs) {
                if (m_perfSession->state() == PerformanceSession::State::Running)
                    appendSetpoints(m_perfPlot, outputs);
            });
    connect(m_perfSession, &PerformanceSession::startFailed, this,
            &MainWindow::onPerfStartFailed);
    connect(m_perfSession, &PerformanceSession::finished, this, &MainWindow::onPerfStageFinished);
    connect(ui->PerfRunTestPushButton, &QPushButton::clicked, this, &MainWindow::onPerfRunClicked);

    m_perfSaveWatcher = new QFutureWatcher<PerfSaveResult>(this);
    connect(m_perfSaveWatcher, &QFutureWatcher<PerfSaveResult>::finished, this,
            &MainWindow::onPerfSaved);

    // The live readings are redrawn with the header, at 30 Hz.
    connect(m_headerTimer, &QTimer::timeout, this, &MainWindow::updatePerfLiveValues);

    // Nothing has run yet: the progress side of the panel stays hidden until Run Test.
    m_perfPlot->setLiveMode(false);
    showRunSide(ui->PerfRunLayout, ui->PerfPreviewHeaderLayout, ui->PerfPreviewStagesLabel,
                false);
    updatePerfTexts();
}

bool MainWindow::perfActive() const
{
    return m_perf.inProgress || (m_perfSession && m_perfSession->isActive());
}

bool MainWindow::validatePerfConditions()
{
    const auto check = [](QWidget *field, bool ok, const QString &problem) {
        setStyleState(field, ok ? "" : "error");
        field->setToolTip(ok ? QString() : problem);
        return ok;
    };
    // The brake fields only matter to the Loaded stage.
    const bool loaded = ui->PerfStageLoadedCheckBox->isChecked();
    const bool lastOk = check(ui->PerfLastExtCurrentSpinBox,
                              !loaded
                                      || ui->PerfLastExtCurrentSpinBox->value()
                                              >= ui->PerfFirstExtCurrentSpinBox->value(),
                              tr("The last current must not be below the first one."));
    const bool stepOk = check(ui->PerfStepSpinBox, !loaded || ui->PerfStepSpinBox->value() > 0.0,
                              tr("The step must be greater than zero."));
    const bool anyStage = ui->PerfStageNoLoadCheckBox->isChecked() || loaded
            || ui->PerfStageStallCheckBox->isChecked();
    for (QCheckBox *box : {ui->PerfStageNoLoadCheckBox, ui->PerfStageLoadedCheckBox,
                           ui->PerfStageStallCheckBox}) {
        check(box, anyStage, tr("Select at least one stage."));
    }
    return lastOk && stepOk && anyStage;
}

PerfConditions MainWindow::collectPerfConditions() const
{
    PerfConditions c;
    c.firstBrakeCurrent = ui->PerfFirstExtCurrentSpinBox->value();
    c.lastBrakeCurrent = ui->PerfLastExtCurrentSpinBox->value();
    c.stepBrakeCurrent = ui->PerfStepSpinBox->value();
    c.refVelocity = units::toRadians(ui->PerfRefVelocitySpinBox->value(), angleUnit());
    c.kd = ui->PerfKdSpinBox->value();
    c.stageNoLoad = ui->PerfStageNoLoadCheckBox->isChecked();
    c.stageLoaded = ui->PerfStageLoadedCheckBox->isChecked();
    c.stageStall = ui->PerfStageStallCheckBox->isChecked();
    c.brakeOffset = m_config.bench.brake_offset;
    c.brakeDivisor = m_config.bench.brake_divisor;
    // Asking for more current than max_i would only measure the drive's limit.
    c.stallMaxCurrent = std::min(m_driveLimits.max_current, m_config.safety.stall_max_current);
    c.stallSteps = m_config.safety.stall_steps;
    c.stallHoldTime = m_config.safety.stall_hold_time_s;
    c.stallPositionTolerance = m_config.safety.stall_position_tolerance;
    return c;
}

void MainWindow::refreshPerfRanges()
{
    for (QDoubleSpinBox *box : {ui->PerfFirstExtCurrentSpinBox, ui->PerfLastExtCurrentSpinBox,
                                ui->PerfStepSpinBox}) {
        box->setMaximum(m_config.bench.max_brake_current);
    }
    syncConditionSliders();
}

int MainWindow::perfStageUnits(PerfStage stage) const
{
    if (stage != PerfStage::Loaded)
        return 1;
    const PerfConditions &c = m_perfRecord.conditions;
    return static_cast<int>(
            performance::brakeCurrents(c.firstBrakeCurrent, c.lastBrakeCurrent, c.stepBrakeCurrent)
                    .size());
}

QString MainWindow::perfStageMissing(PerfStage stage) const
{
    QStringList missing;
    if (stage == PerfStage::Loaded && !m_benchBrakeConnected)
        missing << tr("brake");
    if (stage != PerfStage::NoLoad && !m_benchTorqueSensorConnected)
        missing << tr("torque sensor");
    if (missing.isEmpty())
        return QString();
    return tr("These testbench devices are not connected: %1.\n\n%2")
            .arg(missing.join(QStringLiteral(", ")), m_benchLink->missingReason());
}

void MainWindow::onPerfRunClicked()
{
    if (m_perf.inProgress) {
        m_perfSession->stop();
        return;
    }
    if (!m_connected) {
        offerConnection(tr("Performance"), ui->page5_newPerformance, ui->PerfRunTestPushButton);
        return;
    }
    if (!m_connected || m_currentNode < 0 || m_registerWriteBatch >= 0 || m_waitingForRestart
        || testActive() || testSaving() || !validatePerfConditions()) {
        return;
    }
    const QString title = tr("Performance");
    const auto nodeId = static_cast<quint8>(m_currentNode);
    const PerfConditions conditions = collectPerfConditions();
    QVector<PerfStage> stages;
    if (conditions.stageNoLoad)
        stages << PerfStage::NoLoad;
    if (conditions.stageLoaded)
        stages << PerfStage::Loaded;
    if (conditions.stageStall)
        stages << PerfStage::Stall;

    const double kt = currentValue(registers::kTorqueConstant).toDouble();
    if ((conditions.stageNoLoad || conditions.stageLoaded) && !(kt > 0.0)) {
        QMessageBox::critical(this, title,
                              tr("The torque constant of the actuator (kt) is not known yet, "
                                 "and the test needs it to measure the current."));
        return;
    }
    if (conditions.stageStall && !(conditions.stallMaxCurrent > 0.0)) {
        QMessageBox::critical(this, title,
                              tr("The stall current limit is zero: check max_i of the actuator "
                                 "and the stall settings in Preferences."));
        return;
    }
    // Every stage is checked now, so the test does not stop halfway for a device that
    // was missing from the start.
    QStringList missing;
    for (const PerfStage stage : std::as_const(stages)) {
        if (stage == PerfStage::Loaded && !m_benchBrakeConnected && !missing.contains(tr("brake")))
            missing << tr("brake");
        if (stage != PerfStage::NoLoad && !m_benchTorqueSensorConnected
            && !missing.contains(tr("torque sensor"))) {
            missing << tr("torque sensor");
        }
    }
    if (!missing.isEmpty()) {
        QMessageBox::critical(this, title,
                              tr("The selected stages need testbench devices that are not "
                                 "connected: %1.\n\n%2")
                                      .arg(missing.join(QStringLiteral(", ")),
                                           m_benchLink->missingReason()));
        return;
    }
    double duration = 0.0;
    for (const PerfStage stage : std::as_const(stages))
        duration += performance::stageSpec(conditions, stage, kt).duration();
    if (!checkReadyToStart(title, nodeId, false, duration))
        return;

    // What params.yaml says about the test is fixed now, not when it has finished.
    m_perfRecord = PerformanceRecord{};
    m_perfRecord.testName = ui->PerfTestNameLineEdit->text();
    m_perfRecord.comment = ui->PerfCommentLineEdit->text();
    m_perfRecord.started = QDateTime::currentDateTime();
    m_perfRecord.deviceModel = m_drives.value(nodeId).model;
    m_perfRecord.firmwareRev = currentValue(registers::kFirmwareRev).toString().trimmed();
    m_perfRecord.nodeId = nodeId;
    if (const double gear = currentValue(registers::kGear).toDouble(); std::isfinite(gear))
        m_perfRecord.gear = gear;
    if (std::isfinite(kt))
        m_perfRecord.ktRegister = kt;
    m_perfRecord.conditions = conditions;

    m_perf = PerfProgress{};
    m_perf.inProgress = true;
    m_perf.stages = stages;
    for (const PerfStage stage : std::as_const(stages))
        m_perf.unitsTotal += perfStageUnits(stage);
    m_perfDriveLost = false;
    m_perfBrakeCurrent = std::numeric_limits<double>::quiet_NaN();
    m_perfLiveSample = TelemetrySample{};
    m_perfLiveDirty = true;
    ui->PerfProgressBar->setValue(0);
    m_perfPlot->clear();
    showRunSide(ui->PerfRunLayout, ui->PerfPreviewHeaderLayout, ui->PerfPreviewStagesLabel,
                true);
    setPerfStatus(QString());
    // The conditions describe the test, so they are locked for as long as it lasts,
    // stages and pauses between them included (REQ-UI-RUN-03).
    setPerfConditionsEnabled(false);
    updatePerfTexts();
    updateUiState();
    nextPerfStage();
}

void MainWindow::nextPerfStage()
{
    if (!m_perf.inProgress || m_closePending)
        return;
    ++m_perf.stageIndex;
    if (m_perf.stageIndex >= m_perf.stages.size()) {
        finishPerfTest(false, QString());
        return;
    }
    const PerfStage stage = m_perf.stages.at(m_perf.stageIndex);
    const QString title = tr("Performance");
    QString instruction;
    switch (stage) {
    case PerfStage::NoLoad:
        instruction = tr("Disconnect the actuator shaft from the brake so that it turns without "
                         "load. Make sure the shaft is free and nothing gets in the way of its "
                         "rotation. Press Continue to measure the no-load characteristics.");
        break;
    case PerfStage::Loaded:
        instruction = tr("Connect the brake to the actuator shaft through the coupling and the "
                         "torque sensor. Press Continue to measure the load characteristic.");
        break;
    case PerfStage::Stall:
        instruction =
                tr("Remove the brake and fit a mechanical stop in its place that locks the "
                   "shaft rigidly. Press Continue to measure the stall characteristics.")
                + QStringLiteral("\n\n")
                + tr("The actuator will stand under current without turning and heats up "
                     "quickly. The current rises in %1 steps of %2 s up to %3 A; kt is set to "
                     "1.0 for the stage and restored afterwards.")
                          .arg(m_perfRecord.conditions.stallSteps)
                          .arg(m_perfRecord.conditions.stallHoldTime, 0, 'f', 1)
                          .arg(m_perfRecord.conditions.stallMaxCurrent, 0, 'f', 2);
        break;
    }

    // The MIT command is all zeros and the brake released while the user rebuilds the
    // bench: the previous stage has finished, and the next one has not started.
    for (;;) {
        QMessageBox box(this);
        box.setIcon(stage == PerfStage::Stall ? QMessageBox::Warning : QMessageBox::Information);
        box.setWindowTitle(title);
        box.setText(perfStagePrefix());
        box.setInformativeText(instruction);
        QPushButton *continueButton = box.addButton(tr("Continue"), QMessageBox::AcceptRole);
        QPushButton *skipButton = box.addButton(tr("Skip stage"), QMessageBox::ActionRole);
        box.addButton(tr("Abort test"), QMessageBox::RejectRole);
        box.setDefaultButton(continueButton);
        box.exec();

        if (box.clickedButton() == skipButton) {
            // A skipped stage counts as left out: its results are not available
            // (REQ-PERF-03).
            m_perf.unitsDone += perfStageUnits(stage);
            if (m_perf.unitsTotal > 0)
                ui->PerfProgressBar->setValue(100 * m_perf.unitsDone / m_perf.unitsTotal);
            nextPerfStage();
            return;
        }
        if (box.clickedButton() != continueButton) {
            finishPerfTest(true, QString());
            return;
        }
        // The bench may have changed while the instruction was open.
        if (!m_connected || m_currentNode != m_perfRecord.nodeId) {
            QMessageBox::critical(this, title, tr("The actuator is no longer connected."));
            finishPerfTest(true, tr("The actuator is no longer connected."));
            return;
        }
        const QString missing = perfStageMissing(stage);
        if (missing.isEmpty())
            break;
        QMessageBox::critical(this, title, missing);
    }
    startPerfStage(stage);
}

void MainWindow::startPerfStage(PerfStage stage)
{
    const PerfStageSpec spec = performance::stageSpec(
            m_perfRecord.conditions, stage,
            m_perfRecord.ktRegister.value_or(std::numeric_limits<double>::quiet_NaN()));
    m_perfBrakeCurrent = 0.0;
    m_perfLiveSample = TelemetrySample{};
    m_perfLiveDirty = true;
    m_perfPlot->clear();
    m_perfPlot->setLiveMode(true);
    updatePerfTexts();
    m_perfSession->setSafetyLimits(m_config.safety);
    m_perfSession->start(static_cast<quint8>(m_perfRecord.nodeId), spec);
}

void MainWindow::onPerfStateChanged()
{
    const bool active = m_perfSession->isActive();
    switch (m_perfSession->state()) {
    case PerformanceSession::State::Preparing:
        setPerfStageStatus(tr("Preparing..."));
        m_perfClockPending = true;
        break;
    case PerformanceSession::State::Finishing:
        setPerfStageStatus(tr("Finishing..."));
        break;
    case PerformanceSession::State::Running:
        // The time axis counts from the start of the stage, and goes on through the
        // pauses for cooling. The worker starts right after this.
        if (std::exchange(m_perfClockPending, false))
            m_perfPlot->restartClock();
        break;
    case PerformanceSession::State::Cooling: // the session reports the temperature
        // The pause releases the brake; the step that goes on sets it again.
        m_perfBrakeCurrent = 0.0;
        break;
    case PerformanceSession::State::Idle:
        break;
    }
    updatePerfTexts();
    updateUiState();

    if (active)
        return;
    // The header shows kt as the drive holds it after a stall put it back.
    if (m_perfSession->stage() == PerfStage::Stall && m_link->isOpen()
        && m_drives.contains(m_perfSession->nodeId())) {
        m_link->readRegister(m_perfSession->nodeId(),
                             QString::fromLatin1(registers::kTorqueConstant));
    }
    // Deferred: the state change may come from inside a register answer or from the
    // link closing.
    if (m_perfDriveLost) {
        m_perfDriveLost = false;
        QTimer::singleShot(0, this, [this] {
            if (m_currentNode >= 0 && m_link->isOpen())
                handleCurrentDriveLost(static_cast<quint8>(m_currentNode));
        });
    }
    if (m_closePending)
        QTimer::singleShot(0, this, [this] { close(); });
    // Queued ahead of the question about the data, which onPerfStageFinished() defers
    // too: the link is closed first, then the user decides.
    if (m_disconnectPending) {
        QTimer::singleShot(0, this, [this] {
            if (m_disconnectPending)
                disconnectLink();
        });
    }
}

void MainWindow::onPerfStep(int index, int total, double value)
{
    if (total <= 0)
        return;
    const PerfStage stage = m_perfSession->stage();
    m_perfBrakeCurrent = stage == PerfStage::Loaded ? value : 0.0;
    const int done = m_perf.unitsDone + (stage == PerfStage::Loaded ? index : 0);
    if (m_perf.unitsTotal > 0)
        ui->PerfProgressBar->setValue(100 * done / m_perf.unitsTotal);
    if (stage == PerfStage::NoLoad) {
        setPerfStatus(perfStagePrefix());
    } else {
        setPerfStageStatus(tr("%1 A (%2/%3)")
                                   .arg(QString::number(value, 'f', 2))
                                   .arg(index + 1)
                                   .arg(total));
    }
    updatePerfTexts();
}

void MainWindow::onPerfStartFailed(const QString &reason)
{
    m_perfPlot->setLiveMode(false);
    if (!reason.isEmpty())
        showStatusMessage(reason);
    // Deferred: the failure may be reported from inside a register answer.
    QTimer::singleShot(0, this, [this, reason] {
        if (!reason.isEmpty() && !m_closePending) {
            QMessageBox::critical(this, tr("Performance"),
                                  tr("The stage did not start: %1").arg(reason));
        }
        finishPerfTest(true, reason);
    });
}

void MainWindow::onPerfStageFinished(const PerfStageRun &run)
{
    // Telemetry still waiting for its set-point is drawn, then the plot stops where
    // the stage ended so that it can be looked at.
    m_perfPlot->clearSetpoints();
    m_perfPlot->setLiveMode(false);

    // Deferred: the stage may end inside the link closing, and what follows is modal.
    QTimer::singleShot(0, this, [this, run]() mutable {
        if (!run.restoreError.isEmpty()) {
            QMessageBox::warning(this, tr("Performance"),
                                 tr("The original value of kt may not have been written back: "
                                    "%1\n\nCheck it in the Live Test panel.")
                                         .arg(run.restoreError));
        }
        if (!run.disableError.isEmpty())
            QMessageBox::warning(this, tr("Performance"), run.disableError);

        const PerfStage stage = run.spec.stage;
        if (!run.samples.empty()) {
            PerfStageRecording recording{run.spec, std::move(run.samples)};
            switch (stage) {
            case PerfStage::NoLoad:
                m_perf.recordings.noLoad = std::move(recording);
                break;
            case PerfStage::Loaded:
                m_perf.recordings.loaded = std::move(recording);
                break;
            case PerfStage::Stall:
                m_perf.recordings.stall = std::move(recording);
                break;
            }
        }
        if (run.interrupted) {
            finishPerfTest(true, run.failure);
            return;
        }
        m_perf.unitsDone += perfStageUnits(stage);
        if (m_perf.unitsTotal > 0)
            ui->PerfProgressBar->setValue(100 * m_perf.unitsDone / m_perf.unitsTotal);
        nextPerfStage();
    });
}

void MainWindow::finishPerfTest(bool interrupted, const QString &failure)
{
    if (!m_perf.inProgress)
        return;
    PerfRecordings recordings = std::move(m_perf.recordings);
    m_perf = PerfProgress{};
    m_perfBrakeCurrent = std::numeric_limits<double>::quiet_NaN();
    setPerfConditionsEnabled(true);
    updatePerfTexts();
    updateUiState();

    // Closing the window discards the test; the user agreed to that.
    if (m_closePending)
        return;
    if (recordings.isEmpty()) {
        if (!interrupted)
            setPerfStatus(tr("No stage was run."));
        else
            setPerfStatus(failure.isEmpty() ? tr("Stopped.") : tr("Stopped: %1").arg(failure));
        return;
    }
    if (interrupted && !askSaveInterrupted(tr("Performance stopped"), failure)) {
        setPerfStatus(tr("Stopped; the data were discarded."));
        return;
    }
    if (!interrupted)
        ui->PerfProgressBar->setValue(100);
    savePerfTest(std::move(recordings), interrupted);
}

void MainWindow::savePerfTest(PerfRecordings recordings, bool interrupted)
{
    PerformanceRecord record = m_perfRecord;
    record.interrupted = interrupted;

    const QString root = ConfigManager::resolveRecentTestsPath(m_config.storage);
    const int logRateHz = m_config.storage.log_rate_hz;
    setPerfStatus(tr("Calculating..."));
    m_perfSaveWatcher->setFuture(QtConcurrent::run([this, record,
                                                    recordings = std::move(recordings), root,
                                                    logRateHz] {
        PerformanceRecord complete = record;
        complete.analysis = analysis::analyzePerformance(recordings);
        QMetaObject::invokeMethod(
                this, [this] { setPerfStatus(tr("Saving...")); }, Qt::QueuedConnection);
        PerfSaveResult result;
        result.results = complete.analysis.results;
        // The sign of the DYN-200 reading depends on how the sensor is mounted.
        double torqueSum = 0.0;
        int torqueCount = 0;
        for (const PerfPoint &p : complete.analysis.points) {
            if (p.torque) {
                torqueSum += *p.torque;
                ++torqueCount;
            }
        }
        result.negativeTorque = torqueCount > 0 && torqueSum < 0.0;
        result.folder =
                storage::savePerformance(root, complete, recordings, logRateHz, &result.error);
        return result;
    }));
    updateUiState();
}

void MainWindow::onPerfSaved()
{
    const PerfSaveResult result = m_perfSaveWatcher->result();
    if (result.folder.isEmpty()) {
        setPerfStatus(tr("The test could not be saved."));
        QMessageBox::critical(this, tr("Performance"),
                              tr("The test could not be saved: %1").arg(result.error));
        updateUiState();
        return;
    }

    const PerfResults &r = result.results;
    const AngleUnit unit = angleUnit();
    const auto number = [this](const std::optional<double> &value) {
        return value ? QString::number(*value, 'f', m_config.ui.result_decimals) : kNoValue;
    };
    const auto velocity = [&number, unit](const std::optional<double> &value) {
        return number(value ? std::optional<double>(units::fromRadians(*value, unit))
                            : std::nullopt);
    };
    const QString velocityUnit = units::angularVelocityUnitText(unit);
    QString status = tr("Done: %1").arg(QFileInfo(result.folder).fileName());
    if (r.noLoad.available) {
        status += QLatin1Char('\n')
                + tr("No-load: %1 %2, %3 A")
                          .arg(velocity(r.noLoad.speed), velocityUnit, number(r.noLoad.current));
    }
    if (r.rated.available) {
        status += QLatin1Char('\n')
                + tr("Max efficiency: %1 % at %2 N·m")
                          .arg(number(r.rated.maxEfficiency), number(r.rated.maxEfficiencyTorque));
        status += QLatin1Char('\n')
                + tr("Max power: %1 W at %2 N·m")
                          .arg(number(r.rated.maxMechPower), number(r.rated.maxMechPowerTorque));
    }
    if (r.stall.available) {
        status += QLatin1Char('\n')
                + tr("Stall: %1 N·m, %2 A").arg(number(r.stall.torque), number(r.stall.current));
    }
    if (result.negativeTorque) {
        status += QLatin1Char('\n')
                + tr("The torque is negative: check the sign of the torque scale in "
                     "Preferences.");
    }
    setPerfStatus(status);
    showStatusMessage(tr("Test saved to %1.").arg(QDir::toNativeSeparators(result.folder)));
    // The finished test joins the list and its card opens (REQ-TEST-10).
    QString error;
    if (const auto entry = storage::readTestEntry(result.folder, TestType::Performance, &error))
        addTestToList(*entry, true);
    else
        showStatusMessage(error);
    updateUiState();
}

void MainWindow::setPerfConditionsEnabled(bool enabled)
{
    const QList<QWidget *> fields = {
            ui->PerfTestNameLineEdit,       ui->PerfCommentLineEdit,
            ui->PerfFirstExtCurrentSpinBox, ui->PerfLastExtCurrentSpinBox,
            ui->PerfStepSpinBox,            ui->PerfRefVelocitySpinBox,
            ui->PerfKdSpinBox,              ui->PerfStageNoLoadCheckBox,
            ui->PerfStageLoadedCheckBox,    ui->PerfStageStallCheckBox};
    for (QWidget *field : fields)
        field->setEnabled(enabled);
    syncConditionSliders();
}

void MainWindow::setPerfStatus(const QString &text)
{
    m_perfStatusText = text;
    ui->PerfStatusLabel->setText(text.isEmpty() ? tr("Ready") : text);
}

QString MainWindow::perfStagePrefix() const
{
    if (m_perf.stageIndex < 0 || m_perf.stageIndex >= m_perf.stages.size())
        return QString();
    QString name;
    switch (m_perf.stages.at(m_perf.stageIndex)) {
    case PerfStage::NoLoad:
        name = tr("no-load");
        break;
    case PerfStage::Loaded:
        name = tr("loaded");
        break;
    case PerfStage::Stall:
        name = tr("stall");
        break;
    }
    return tr("Stage %1/%2: %3").arg(m_perf.stageIndex + 1).arg(m_perf.stages.size()).arg(name);
}

void MainWindow::setPerfStageStatus(const QString &text)
{
    const QString prefix = perfStagePrefix();
    setPerfStatus(prefix.isEmpty() ? text : prefix + QStringLiteral(" — ") + text);
}

void MainWindow::updatePerfTexts()
{
    QString caption = tr("Run Test");
    if (perfActive()) {
        caption = m_perfSession->state() == PerformanceSession::State::Finishing
                ? tr("Stopping...")
                : tr("Stop Test");
    }
    ui->PerfRunTestPushButton->setText(caption);
    ui->PerfStatusLabel->setText(m_perfStatusText.isEmpty() ? tr("Ready") : m_perfStatusText);
    ui->PerfCurExtCurrentValueLabel->setText(std::isfinite(m_perfBrakeCurrent)
                                                     ? QString::number(m_perfBrakeCurrent, 'f', 2)
                                                     : kNoValue);

    const AngleUnit unit = angleUnit();
    ui->PerfPositionUnitLabel->setText(units::angleUnitText(unit));
    ui->PerfVelocityUnitLabel->setText(units::angularVelocityUnitText(unit));
    m_perfLiveDirty = true;
    updatePerfLiveValues();
}

void MainWindow::updatePerfLiveValues()
{
    if (!m_perfLiveDirty)
        return;
    m_perfLiveDirty = false;
    const AngleUnit unit = angleUnit();
    const auto number = [](double value) { return QString::number(value, 'f', 3); };
    ui->PerfPositionValueLabel->setText(number(units::fromRadians(m_perfLiveSample.position, unit)));
    ui->PerfVelocityValueLabel->setText(number(units::fromRadians(m_perfLiveSample.velocity, unit)));
    ui->PerfTorqueValueLabel->setText(number(m_perfLiveSample.torque));
}

// --- recent results --------------------------------------------------------------------

void MainWindow::setupRecentResultsUi()
{
    ResultsCardController::Widgets widgets;
    widgets.title = ui->ResultsTitleLabel;
    widgets.model = ui->ResultsModelLabel;
    widgets.testName = ui->ResultsTestNameLabel;
    widgets.date = ui->ResultsDateLabel;
    widgets.time = ui->ResultsTimeLabel;
    widgets.comment = ui->ResultsCommentLabel;
    widgets.conditions = ui->ResultsConditionsTableWidget;
    widgets.numResults = ui->ResultsNumResultsTableWidget;
    widgets.plotType = ui->ResultsPlotTypeComboBox;
    widgets.plotData = ui->ResultsPlotDataComboBox;
    widgets.pointX = ui->PlotXPosLabel_2;
    widgets.pointY = ui->PlotYPosLabel_2;
    widgets.distanceX = ui->PlotDistLabel_3;
    widgets.distanceY = ui->PlotDistLabel_4;
    m_resultsCard = new ResultsCardController(widgets, m_resultsPlot, this);
    connect(m_resultsCard, &ResultsCardController::stateChanged, this, &MainWindow::updateUiState);
    connect(m_resultsCard, &ResultsCardController::warning, this, [this](const QString &text) {
        // Deferred, so the card is on screen behind the message.
        QTimer::singleShot(0, this, [this, text] {
            QMessageBox::warning(this, tr("Test results"), text);
        });
    });

    connect(ui->closePage2PushButton, &QPushButton::clicked, this, &MainWindow::showStartPage);
    connect(ui->RunAgainPushButton, &QPushButton::clicked, this, &MainWindow::onRunAgainClicked);
    connect(ui->WriteKtPushButton, &QPushButton::clicked, this, &MainWindow::onWriteKtClicked);

    // The combo lists the types in TestType order; the types without a results view
    // are disabled in updateUiState().
    ui->CTestTypeComboBox->setCurrentIndex(static_cast<int>(TestType::TrajResp));
    connect(ui->CTestTypeComboBox, &QComboBox::currentIndexChanged, this,
            [this] { populateTestList(); });

    QTreeWidget *tree = ui->TestListTreeWidget;
    tree->setRootIsDecorated(false);
    tree->setUniformRowHeights(true);
    tree->setSelectionMode(QAbstractItemView::SingleSelection);
    tree->setContextMenuPolicy(Qt::CustomContextMenu);
    // The name gets what the date and the time leave; the dividers can be dragged.
    m_testListColumns = new ResizableColumns(tree, tree->header(), 0);
    connect(tree, &QTreeWidget::itemClicked, this, &MainWindow::onTestItemActivated);
    connect(tree, &QTreeWidget::itemActivated, this, &MainWindow::onTestItemActivated);
    connect(tree, &QTreeWidget::customContextMenuRequested, this,
            &MainWindow::onTestListContextMenu);
    auto *deleteShortcut = new QShortcut(QKeySequence::Delete, tree, nullptr, nullptr,
                                         Qt::WidgetShortcut);
    connect(deleteShortcut, &QShortcut::activated, this,
            [this] { deleteStoredTest(ui->TestListTreeWidget->currentItem()); });

    m_scanWatcher = new QFutureWatcher<QVector<storage::TestEntry>>(this);
    connect(m_scanWatcher, &QFutureWatcher<QVector<storage::TestEntry>>::finished, this,
            &MainWindow::onRecentTestsScanned);
}

void MainWindow::rescanRecentTests()
{
    m_recentTestsRoot = ConfigManager::resolveRecentTestsPath(m_config.storage);
    m_tests.clear();
    populateTestList();
    const QString root = m_recentTestsRoot;
    // Hundreds of folders on a slow disk must not hold the window up (REQ-FS-19).
    m_scanWatcher->setFuture(QtConcurrent::run([root] { return storage::scanRecentTests(root); }));
}

void MainWindow::onRecentTestsScanned()
{
    QVector<storage::TestEntry> found = m_scanWatcher->result();
    // A test saved while the scan ran may have been missed by it.
    for (const storage::TestEntry &entry : std::as_const(m_tests)) {
        const bool listed = std::any_of(found.cbegin(), found.cend(),
                                        [&entry](const storage::TestEntry &other) {
                                            return other.folder == entry.folder;
                                        });
        if (!listed)
            found.push_back(entry);
    }
    m_tests = std::move(found);
    populateTestList(selectedTestFolder());
}

QString MainWindow::selectedTestFolder() const
{
    if (compareActive())
        return m_compare->hasSecond() ? m_compare->secondEntry().folder : QString();
    if (m_resultsCard->hasTest())
        return m_resultsCard->entry().folder;
    return QString();
}

void MainWindow::populateTestList(const QString &selectFolder)
{
    const auto type = static_cast<TestType>(ui->CTestTypeComboBox->currentIndex());
    QVector<const storage::TestEntry *> shown;
    for (const storage::TestEntry &entry : std::as_const(m_tests)) {
        if (entry.type == type)
            shown.push_back(&entry);
    }
    // Newest first (REQ-UI-RECENT-02).
    std::stable_sort(shown.begin(), shown.end(),
                     [](const storage::TestEntry *a, const storage::TestEntry *b) {
                         return a->started > b->started;
                     });

    QTreeWidget *tree = ui->TestListTreeWidget;
    const QSignalBlocker blocker(tree);
    tree->clear();
    QTreeWidgetItem *selected = nullptr;
    const bool comparing = compareActive();
    const QBrush dateColor(ThemeManager::secondaryTextColor(m_config.ui.theme));
    for (const storage::TestEntry *entry : std::as_const(shown)) {
        auto *item = new QTreeWidgetItem(tree, {entry->testName, listDate(*entry)});
        item->setData(0, Qt::UserRole, entry->folder);
        QString tooltip = entry->date + QLatin1Char(' ') + entry->time + QLatin1Char('\n')
                + QDir::toNativeSeparators(entry->folder);
        // In compare mode the list offers what can be put beside the main test
        // (REQ-UI-RECENT-06); the main test itself is marked.
        if (comparing) {
            QString reason;
            if (entry->folder == m_compare->mainEntry().folder) {
                QFont font = item->font(0);
                font.setBold(true);
                for (int column = 0; column < tree->columnCount(); ++column)
                    item->setFont(column, font);
                tooltip = tr("The test being compared") + QLatin1Char('\n') + tooltip;
            } else if (!canCompareWith(*entry, &reason)) {
                item->setFlags(item->flags() & ~Qt::ItemIsEnabled);
                tooltip = reason + QLatin1Char('\n') + tooltip;
            }
        }
        for (int column = 0; column < tree->columnCount(); ++column)
            item->setToolTip(column, tooltip);
        // A disabled row keeps the greyed-out look the palette gives it.
        if (item->flags() & Qt::ItemIsEnabled)
            item->setForeground(1, dateColor);
        if (entry->folder == selectFolder)
            selected = item;
    }
    if (selected)
        tree->setCurrentItem(selected);

    // Room for the date and a readable name: the sidebar is narrow, and a name
    // squeezed down to "m..." tells the tests apart no better than nothing.
    const QFontMetrics metrics(tree->font());
    const int padding = 2 * metrics.averageCharWidth();
    const int date = std::max({metrics.horizontalAdvance(QStringLiteral("00.00 00:00")),
                               metrics.horizontalAdvance(QStringLiteral("00.00.0000")),
                               metrics.horizontalAdvance(tree->headerItem()->text(1))});
    const int name = metrics.averageCharWidth() * 12;
    // The columns' own floor can be wider than that, and a list narrower than the
    // floor keeps a horizontal scroll bar for the sake of a pixel or two.
    tree->setMinimumWidth(qMax(name + date + 2 * padding + 2 * tree->frameWidth()
                                       + tree->verticalScrollBar()->sizeHint().width(),
                               m_testListColumns->minimumViewWidth()));
    m_testListColumns->fit();
    // Open Last Result on the start page follows the stored tests.
    updateStartPage();
}

const storage::TestEntry *MainWindow::entryForItem(const QTreeWidgetItem *item) const
{
    if (!item)
        return nullptr;
    const QString folder = item->data(0, Qt::UserRole).toString();
    for (const storage::TestEntry &entry : m_tests) {
        if (entry.folder == folder)
            return &entry;
    }
    return nullptr;
}

void MainWindow::onTestItemActivated(QTreeWidgetItem *item)
{
    const storage::TestEntry *entry = entryForItem(item);
    if (!entry)
        return;
    if (compareActive())
        selectCompareTest(*entry);
    else
        openResultsCard(*entry);
}

void MainWindow::openResultsCard(const storage::TestEntry &entry)
{
    // The list is locked during a test; this also covers a card opened from code.
    if (testActive())
        return;
    showPage(ui->page2_results);
    m_resultsCard->open(entry);
    populateTestList(entry.folder);
    updateUiState();
}

const storage::TestEntry *MainWindow::latestTest() const
{
    const auto latest = std::max_element(m_tests.cbegin(), m_tests.cend(),
                                         [](const storage::TestEntry &a,
                                            const storage::TestEntry &b) {
                                             return a.started < b.started;
                                         });
    return latest != m_tests.cend() ? &*latest : nullptr;
}

void MainWindow::openLatestResult()
{
    const storage::TestEntry *latest = latestTest();
    if (!latest)
        return;
    // Copied: the card is opened from what m_tests holds now.
    const storage::TestEntry entry = *latest;
    {
        const QSignalBlocker blocker(ui->CTestTypeComboBox);
        ui->CTestTypeComboBox->setCurrentIndex(static_cast<int>(entry.type));
    }
    openResultsCard(entry);
}

void MainWindow::addTestToList(const storage::TestEntry &entry, bool open)
{
    m_tests.erase(std::remove_if(m_tests.begin(), m_tests.end(),
                                 [&entry](const storage::TestEntry &other) {
                                     return other.folder == entry.folder;
                                 }),
                  m_tests.end());
    m_tests.push_back(entry);
    {
        const QSignalBlocker blocker(ui->CTestTypeComboBox);
        ui->CTestTypeComboBox->setCurrentIndex(static_cast<int>(entry.type));
    }
    populateTestList(entry.folder);
    if (open)
        openResultsCard(entry);
}

void MainWindow::onTestListContextMenu(const QPoint &pos)
{
    QTreeWidgetItem *item = ui->TestListTreeWidget->itemAt(pos);
    if (!item || !entryForItem(item))
        return;
    ui->TestListTreeWidget->setCurrentItem(item);

    QMenu menu(this);
    QAction *rename = menu.addAction(tr("Rename"));
    QAction *remove = menu.addAction(tr("Delete"));
    remove->setShortcut(QKeySequence::Delete);
    QAction *chosen = menu.exec(ui->TestListTreeWidget->viewport()->mapToGlobal(pos));
    if (chosen == rename)
        renameStoredTest(item);
    else if (chosen == remove)
        deleteStoredTest(item);
}

void MainWindow::renameStoredTest(QTreeWidgetItem *item)
{
    const storage::TestEntry *found = entryForItem(item);
    if (!found || testActive())
        return;
    const storage::TestEntry entry = *found;

    QInputDialog dialog(this);
    dialog.setWindowTitle(tr("Rename test"));
    dialog.setLabelText(tr("New name:"));
    dialog.setInputMode(QInputDialog::TextInput);
    dialog.setTextValue(entry.testName);
    // The same rule as the name fields of the test pages (REQ-FS-06).
    if (auto *edit = dialog.findChild<QLineEdit *>()) {
        edit->setValidator(storage::createTestNameValidator(edit));
        edit->setMaxLength(storage::kMaxTestNameLength);
    }
    if (dialog.exec() != QDialog::Accepted)
        return;
    const QString name = dialog.textValue().trimmed();
    if (name.isEmpty() || name == entry.testName)
        return;

    QString error;
    const std::optional<storage::TestEntry> renamed = storage::renameTest(entry, name, &error);
    if (!renamed) {
        QMessageBox::warning(this, tr("Rename test"), error);
        return;
    }
    for (storage::TestEntry &one : m_tests) {
        if (one.folder == entry.folder)
            one = *renamed;
    }
    if (m_resultsCard->hasTest() && m_resultsCard->entry().folder == entry.folder)
        m_resultsCard->updateEntry(*renamed);
    m_compare->updateEntry(entry.folder, *renamed);
    // In compare mode the selection stays on the second test, whichever was renamed.
    populateTestList(compareActive()
                             ? (m_compare->hasSecond() ? m_compare->secondEntry().folder : QString())
                             : renamed->folder);
    showStatusMessage(tr("Renamed to %1.").arg(QFileInfo(renamed->folder).fileName()));
}

void MainWindow::deleteStoredTest(QTreeWidgetItem *item)
{
    const storage::TestEntry *found = entryForItem(item);
    if (!found || testActive())
        return;
    const storage::TestEntry entry = *found;

    if (m_config.storage.confirm_delete) {
        const auto answer = QMessageBox::question(
                this, tr("Delete test"),
                tr("Delete the test \"%1\" (%2 %3) with all its files?\n\nThe folder is "
                   "deleted for good, not moved to the trash.")
                        .arg(entry.testName, entry.date, entry.time));
        if (answer != QMessageBox::Yes)
            return;
    }

    QString error;
    const bool ok = storage::deleteTest(entry, &error);
    if (m_resultsCard->hasTest() && m_resultsCard->entry().folder == entry.folder)
        showStartPage();
    // Without its main test there is nothing to compare; without the second one the
    // comparison waits for another pick.
    if (compareActive()) {
        if (m_compare->mainEntry().folder == entry.folder)
            showStartPage();
        else if (m_compare->hasSecond() && m_compare->secondEntry().folder == entry.folder)
            m_compare->clearSecond();
    }
    // Whatever could not be removed is no longer a whole test either.
    m_tests.erase(std::remove_if(m_tests.begin(), m_tests.end(),
                                 [&entry](const storage::TestEntry &other) {
                                     return other.folder == entry.folder;
                                 }),
                  m_tests.end());
    populateTestList();
    if (ok)
        showStatusMessage(tr("Deleted %1.").arg(QFileInfo(entry.folder).fileName()));
    else
        QMessageBox::warning(this, tr("Delete test"), error);
}

namespace {

/// Reference Value of a stored test; empty when params.yaml does not say.
std::optional<RefValue> storedRefValue(const storage::TestParams &params)
{
    const std::optional<double> code = params.conditionNumber(QStringLiteral("ref_value"));
    if (code && *code >= static_cast<int>(RefValue::Position)
        && *code <= static_cast<int>(RefValue::Torque)) {
        return static_cast<RefValue>(static_cast<int>(*code));
    }
    return std::nullopt;
}

/// Puts a stored condition into its field. A field that clamps it (the drive
/// connected now allows less than the original) is named in `adjusted`.
void putStoredValue(QDoubleSpinBox *box, std::optional<double> value, const char *key,
                    QStringList *adjusted)
{
    if (!value || !std::isfinite(*value))
        return;
    box->setValue(*value);
    if (std::abs(box->value() - *value) > 0.5 * std::pow(10.0, -box->decimals()))
        *adjusted << metric_names::displayName(QString::fromLatin1(key));
}

/// k_t.mean of a stored Get k_t test, the value WriteKtPushButton writes.
std::optional<double> storedKtMean(const storage::TestParams &params)
{
    for (const storage::ParamValue &value : params.numResults) {
        if (value.path == QLatin1String("k_t.mean"))
            return value.number;
    }
    return std::nullopt;
}

/// REQ-UI-RESULTS-13: the name says it is a repeat.
QString rerunName(const storage::TestParams &params)
{
    const QString suffix = QStringLiteral("_rerun");
    return storage::effectiveTestName(params.testName)
                   .left(storage::kMaxTestNameLength - suffix.size())
            + suffix;
}

} // namespace

void MainWindow::onRunAgainClicked()
{
    if (!m_connected || !m_resultsCard->hasTest() || testActive())
        return;
    // Taken before the page changes, which puts the card away.
    const storage::TestParams params = m_resultsCard->params();
    const TestType type = m_resultsCard->entry().type;

    QStringList adjusted;
    switch (type) {
    case TestType::TrajResp:
        runAgainTrajResp(params, &adjusted);
        break;
    case TestType::FreqResp:
        runAgainFreqResp(params, &adjusted);
        break;
    case TestType::Bandwidth:
        runAgainBandwidth(params, &adjusted);
        break;
    case TestType::GetKt:
        runAgainGetKt(params, &adjusted);
        break;
    case TestType::TorqueDeviation:
        runAgainTorqueDev(params, &adjusted);
        break;
    case TestType::Performance:
        runAgainPerformance(params, &adjusted);
        break;
    }

    updateUiState();
    if (!adjusted.isEmpty()) {
        QMessageBox::warning(this, tr("Run Again"),
                             tr("These values of the original test are outside what the "
                                "fields allow now and were adjusted:\n%1\n\nCheck them "
                                "before running the test.")
                                     .arg(adjusted.join(QStringLiteral(", "))));
    }
}

void MainWindow::runAgainTrajResp(const storage::TestParams &params, QStringList *adjusted)
{
    showPage(ui->page8_newTrajResp);
    // Opening the panel has just asked the drive for k_t and the current-loop gains;
    // the stored test's values win, so those answers must not land in the fields.
    m_trajRegistersToRefresh.clear();
    m_trajRegisterBaseline.clear();

    const auto number = [&params](const char *key) {
        return params.conditionNumber(QString::fromLatin1(key));
    };
    const auto put = [adjusted](QDoubleSpinBox *box, std::optional<double> value,
                                const char *key) {
        putStoredValue(box, value, key, adjusted);
    };

    m_updatingWidgets = true;
    const RefValue ref = storedRefValue(params).value_or(RefValue::Position);
    if (storedRefValue(params))
        checkTrajRespRefValue(ref);
    switch (static_cast<TrajForm>(static_cast<int>(number("traj_form").value_or(0)))) {
    case TrajForm::Square:
        ui->TrajRespFormSquareRadioButton->setChecked(true);
        break;
    case TrajForm::Sine:
        ui->TrajRespFormSineRadioButton->setChecked(true);
        break;
    case TrajForm::Triangle:
        ui->TrajRespFormTriangleRadioButton->setChecked(true);
        break;
    }
    // Units, ranges and the gains in use follow the Reference Value just set.
    refreshTrajRespUnits();

    std::optional<double> amplitude = number("amplitude");
    if (amplitude && ref != RefValue::Torque)
        amplitude = units::fromRadians(*amplitude, angleUnit());
    put(ui->TrajRespAmplitudeSpinBox, amplitude, "amplitude");
    put(ui->TrajRespFreqSpinBox, number("frequency"), "frequency");
    if (const std::optional<double> periods = number("n_periods")) {
        ui->TrajRespNPerSpinBox->setValue(static_cast<int>(std::lround(*periods)));
        if (ui->TrajRespNPerSpinBox->value() != std::lround(*periods))
            *adjusted << metric_names::displayName(QStringLiteral("n_periods"));
    }
    if (ui->TrajRespKpSpinBox->isEnabled())
        put(ui->TrajRespKpSpinBox, number("kp"), "kp");
    if (ui->TrajRespKdSpinBox->isEnabled())
        put(ui->TrajRespKdSpinBox, number("kd"), "kd");
    put(ui->TrajRespKtSpinBox, number("k_t"), "k_t");
    put(ui->TrajRespIKpSpinBox, number("i_kp"), "i_kp");
    put(ui->TrajRespIKiSpinBox, number("i_ki"), "i_ki");
    put(ui->TrajRespIKdSpinBox, number("i_kd"), "i_kd");

    // The comment is kept.
    ui->TrajRespTestNameLineEdit->setText(rerunName(params));
    ui->TrajRespCommentLineEdit->setText(params.comment);
    m_updatingWidgets = false;
}

void MainWindow::runAgainFreqResp(const storage::TestParams &params, QStringList *adjusted)
{
    showPage(ui->page7_newFreqResp);

    const auto number = [&params](const char *key) {
        return params.conditionNumber(QString::fromLatin1(key));
    };
    const auto put = [adjusted](QDoubleSpinBox *box, std::optional<double> value,
                                const char *key) {
        putStoredValue(box, value, key, adjusted);
    };

    m_updatingWidgets = true;
    const RefValue ref = storedRefValue(params).value_or(RefValue::Position);
    if (storedRefValue(params)) {
        checkRefValueRadio(ref, ui->FreqRespRefPositionRadioButton,
                           ui->FreqRespRefPositionVelocityRadioButton,
                           ui->FreqRespRefVelocityRadioButton, ui->FreqRespRefTorqueRadioButton);
    }
    // Units, ranges and the gains in use follow the Reference Value just set.
    refreshFreqRespUnits();

    std::optional<double> amplitude = number("amplitude");
    if (amplitude && ref != RefValue::Torque)
        amplitude = units::fromRadians(*amplitude, angleUnit());
    put(ui->FreqRespAmplitudeSpinBox, amplitude, "amplitude");
    put(ui->FreqRespFirstFreqSpinBox, number("first_freq"), "first_freq");
    put(ui->FreqRespLastFreqSpinBox, number("last_freq"), "last_freq");
    put(ui->FreqRespStepSpinBox, number("step_freq"), "step_freq");
    if (ui->FreqRespKpSpinBox->isEnabled())
        put(ui->FreqRespKpSpinBox, number("kp"), "kp");
    if (ui->FreqRespKdSpinBox->isEnabled())
        put(ui->FreqRespKdSpinBox, number("kd"), "kd");

    // The comment is kept.
    ui->FreqRespTestNameLineEdit->setText(rerunName(params));
    ui->FreqRespCommentLineEdit->setText(params.comment);
    m_updatingWidgets = false;
}

void MainWindow::runAgainBandwidth(const storage::TestParams &params, QStringList *adjusted)
{
    showPage(ui->page6_newBandwidth);

    const auto number = [&params](const char *key) {
        return params.conditionNumber(QString::fromLatin1(key));
    };
    const auto put = [adjusted](QDoubleSpinBox *box, std::optional<double> value,
                                const char *key) {
        putStoredValue(box, value, key, adjusted);
    };

    m_updatingWidgets = true;
    // Bandwidth has no torque reference any more; such a test runs with position and
    // velocity, and the user is told.
    std::optional<RefValue> stored = storedRefValue(params);
    if (stored == RefValue::Torque) {
        stored = RefValue::PositionVelocity;
        *adjusted << metric_names::displayName(QStringLiteral("ref_value"));
    }
    if (stored) {
        checkRefValueRadio(*stored, ui->BwRefPositionRadioButton,
                           ui->BwRefPositionVelocityRadioButton, ui->BwRefVelocityRadioButton,
                           nullptr);
    }
    // Units, ranges and the gains in use follow the Reference Value just set.
    refreshBandwidthUnits();

    std::optional<double> amplitude = number("amplitude");
    if (amplitude)
        amplitude = units::fromRadians(*amplitude, angleUnit());
    put(ui->BwAmplitudeSpinBox, amplitude, "amplitude");
    put(ui->BwFirstFreqSpinBox, number("first_freq"), "first_freq");
    put(ui->BwLastFreqSpinBox, number("last_freq"), "last_freq");
    put(ui->BwStepFreqSpinBox, number("step_freq"), "step_freq");
    // A velocity test ran no Kp range (its step is zero); the one typed on the panel
    // stays.
    if (ui->BwFirstKpSpinBox->isEnabled() && number("step_kp").value_or(0.0) > 0.0) {
        put(ui->BwFirstKpSpinBox, number("first_kp"), "first_kp");
        put(ui->BwLastKpSpinBox, number("last_kp"), "last_kp");
        put(ui->BwStepKpSpinBox, number("step_kp"), "step_kp");
    }
    put(ui->BwFirstKdSpinBox, number("first_kd"), "first_kd");
    put(ui->BwLastKdSpinBox, number("last_kd"), "last_kd");
    put(ui->BwStepKdSpinBox, number("step_kd"), "step_kd");

    // The comment is kept.
    ui->BwTestNameLineEdit->setText(rerunName(params));
    ui->BwCommentLineEdit->setText(params.comment);
    m_updatingWidgets = false;
    // The fields were filled quietly; the estimate and Run Test catch up now.
    updateBandwidthEstimate();
}

void MainWindow::runAgainGetKt(const storage::TestParams &params, QStringList *adjusted)
{
    showPage(ui->page4_newGetKt);

    const auto number = [&params](const char *key) {
        return params.conditionNumber(QString::fromLatin1(key));
    };
    m_updatingWidgets = true;
    putStoredValue(ui->GetKtFirstTorqueSpinBox, number("first_current"), "first_current",
                   adjusted);
    putStoredValue(ui->GetKtLastTorqueSpinBox, number("last_current"), "last_current", adjusted);
    putStoredValue(ui->GetKtStepSpinBox, number("step_current"), "step_current", adjusted);

    // The comment is kept.
    ui->GetKtTestNameLineEdit->setText(rerunName(params));
    ui->GetKtCommentLineEdit->setText(params.comment);
    m_updatingWidgets = false;
}

void MainWindow::runAgainTorqueDev(const storage::TestParams &params, QStringList *adjusted)
{
    showPage(ui->page10_newTorqueDev);

    const auto number = [&params](const char *key) {
        return params.conditionNumber(QString::fromLatin1(key));
    };
    m_updatingWidgets = true;
    putStoredValue(ui->TorqueDevFirstTorqueSpinBox, number("first_torque"), "first_torque",
                   adjusted);
    putStoredValue(ui->TorqueDevLastTorqueSpinBox, number("last_torque"), "last_torque",
                   adjusted);
    putStoredValue(ui->TorqueDevStepSpinBox, number("step_torque"), "step_torque", adjusted);

    // The comment is kept.
    ui->TorqueDevTestNameLineEdit->setText(rerunName(params));
    ui->TorqueDevCommentLineEdit->setText(params.comment);
    m_updatingWidgets = false;
}

void MainWindow::runAgainPerformance(const storage::TestParams &params, QStringList *adjusted)
{
    showPage(ui->page5_newPerformance);

    const auto number = [&params](const char *key) {
        return params.conditionNumber(QString::fromLatin1(key));
    };
    const auto put = [adjusted](QDoubleSpinBox *box, std::optional<double> value,
                                const char *key) {
        putStoredValue(box, value, key, adjusted);
    };

    m_updatingWidgets = true;
    put(ui->PerfFirstExtCurrentSpinBox, number("first_brake_current"), "first_brake_current");
    put(ui->PerfLastExtCurrentSpinBox, number("last_brake_current"), "last_brake_current");
    put(ui->PerfStepSpinBox, number("step_brake_current"), "step_brake_current");
    std::optional<double> velocity = number("ref_velocity");
    if (velocity)
        velocity = units::fromRadians(*velocity, angleUnit());
    put(ui->PerfRefVelocitySpinBox, velocity, "ref_velocity");
    put(ui->PerfKdSpinBox, number("Kd"), "Kd");
    const std::pair<QCheckBox *, const char *> stages[] = {
            {ui->PerfStageNoLoadCheckBox, "stage_no_load"},
            {ui->PerfStageLoadedCheckBox, "stage_loaded"},
            {ui->PerfStageStallCheckBox, "stage_stall"}};
    for (const auto &[box, key] : stages) {
        if (const storage::ParamValue *stage = params.condition(QString::fromLatin1(key)))
            box->setChecked(stage->text == QLatin1String("true"));
    }
    // The Stall limits are Preferences, not conditions of the panel; they stay as set.

    // The comment is kept.
    ui->PerfTestNameLineEdit->setText(rerunName(params));
    ui->PerfCommentLineEdit->setText(params.comment);
    m_updatingWidgets = false;
}

void MainWindow::onWriteKtClicked()
{
    if (!m_connected || m_currentNode < 0 || testActive() || m_registerWriteBatch >= 0
        || !m_resultsCard->hasTest() || m_resultsCard->entry().type != TestType::GetKt) {
        return;
    }
    const std::optional<double> mean = storedKtMean(m_resultsCard->params());
    if (!mean || !std::isfinite(*mean) || *mean <= 0.0)
        return;

    // REQ-UI-RESULTS-12: the value in the drive and the one about to replace it.
    const double current = currentValue(registers::kTorqueConstant).toDouble();
    const QString unit =
            QLatin1Char(' ') + metric_names::unitText(metric_names::Quantity::TorqueConstant);
    const auto answer = QMessageBox::question(
            this, tr("Write k_t"),
            tr("Write the mean torque constant of this test into the kt register of the "
               "actuator?\n\nCurrent value: %1\nNew value: %2")
                    .arg(std::isfinite(current) ? QString::number(current, 'g', 6) + unit
                                                : kNoValue,
                         QString::number(*mean, 'g', 6) + unit));
    if (answer != QMessageBox::Yes)
        return;

    // Finished in onWriteBatchFinished(), like the writes of the Live Test panel: the
    // header and the panel take the new value, and a failure is reported there.
    const RegisterWrites writes = {
            {QString::fromLatin1(registers::kTorqueConstant), RegisterValue::fromReal32(*mean)}};
    m_registerWritesInFlight = writes;
    m_registerWriteBatch = m_link->writeRegisters(static_cast<quint8>(m_currentNode), writes);
    showStatusMessage(tr("Writing k_t = %1 into the actuator.").arg(QString::number(*mean, 'g', 6)));
    updateUiState();
}

bool MainWindow::confirmOverwrite(const QStringList &files)
{
    QStringList existing;
    for (const QString &file : files) {
        if (QFileInfo::exists(file))
            existing << QDir::toNativeSeparators(file);
    }
    if (existing.isEmpty())
        return true;
    const QString text = existing.size() == 1
            ? tr("%1 already exists. Overwrite it?").arg(existing.first())
            : tr("These files already exist:\n%1\n\nOverwrite them?")
                      .arg(existing.join(QLatin1Char('\n')));
    return QMessageBox::question(this, tr("Save plot"), text) == QMessageBox::Yes;
}

void MainWindow::runPlotSaveDialog(
        const QString &suggestedName,
        const std::function<QStringList(const SaveFileDialog::Options &)> &plannedFiles,
        const std::function<bool(const SaveFileDialog::Options &, QString *)> &save)
{
    SaveFileDialog dialog(this);
    dialog.setDefaults(m_config.ui, m_config.ui.theme);
    dialog.setSuggestedName(suggestedName);
    if (dialog.exec() != QDialog::Accepted)
        return;
    const SaveFileDialog::Options options = dialog.options();
    if (options.path.isEmpty()) {
        showStatusMessage(tr("No file was selected."));
        return;
    }
    if (!confirmOverwrite(plannedFiles(options)))
        return;
    QString error;
    const bool ok = save(options, &error);
    showStatusMessage(ok ? tr("Saved to %1.").arg(QDir::toNativeSeparators(options.path)) : error);
    if (!ok)
        QMessageBox::warning(this, tr("Save plot"), error);
}

void MainWindow::onResultsSaveClicked()
{
    if (!m_resultsCard->isLoaded())
        return;
    runPlotSaveDialog(
            m_resultsCard->suggestedFileName(),
            [this](const SaveFileDialog::Options &options) {
                return m_resultsCard->plannedFiles(options);
            },
            [this](const SaveFileDialog::Options &options, QString *error) {
                return m_resultsCard->save(options, error);
            });
}

// --- compare mode -------------------------------------------------------------------------

void MainWindow::setupCompareUi()
{
    CompareController::Widgets widgets;
    widgets.title = ui->CompareTitleLabel;
    widgets.test1 = {ui->Test1NameLabel, ui->CompareTest1DateLabel, ui->CompareTest1TimeLabel,
                     ui->CompareTest1CommentLabel};
    widgets.test2 = {ui->Test2NameLabel, ui->CompareTest2DateLabel, ui->CompareTest2TimeLabel,
                     ui->CompareTest2CommentLabel};
    widgets.conditions = ui->ConditionsTableWidget;
    widgets.numResults = ui->NumResultsTableWidget;
    widgets.plotType = ui->ComparePlotTypeComboBox;
    widgets.plotData = ui->ComparePlotDataComboBox;
    widgets.pointX = ui->PlotXPosLabel_3;
    widgets.pointY = ui->PlotYPosLabel_3;
    widgets.distanceX = ui->PlotDistLabel_5;
    widgets.distanceY = ui->PlotDistLabel_6;
    m_compare = new CompareController(widgets, m_comparePlot, this);
    connect(m_compare, &CompareController::stateChanged, this, &MainWindow::updateUiState);
    connect(m_compare, &CompareController::warning, this, [this](const QString &text) {
        // Deferred, so the page is on screen behind the message.
        QTimer::singleShot(0, this, [this, text] {
            QMessageBox::warning(this, tr("Compare"), text);
        });
    });
    connect(ui->ComparePushButton, &QPushButton::clicked, this, &MainWindow::onCompareClicked);
}

bool MainWindow::compareActive() const
{
    return m_compare && m_compare->isOpen()
            && ui->MainStackedWidget->currentWidget() == ui->page3_compare;
}

void MainWindow::onCompareClicked()
{
    if (!m_resultsCard->hasTest() || testActive())
        return;
    // Taken before the page changes, which puts the card away.
    const storage::TestEntry entry = m_resultsCard->entry();
    showPage(ui->page3_compare);
    m_compare->open(entry);
    // Only tests of the same type can be compared, so the list shows that type.
    {
        const QSignalBlocker blocker(ui->CTestTypeComboBox);
        ui->CTestTypeComboBox->setCurrentIndex(static_cast<int>(entry.type));
    }
    populateTestList();
    ui->TestListTreeWidget->clearSelection();
    updateUiState();
}

bool MainWindow::canCompareWith(const storage::TestEntry &entry, QString *reason) const
{
    const storage::TestEntry &main = m_compare->mainEntry();
    if (entry.folder == main.folder) {
        *reason = tr("This is the test being compared. Select another test.");
        return false;
    }
    if (entry.type != main.type) {
        *reason = tr("Only tests of the same type can be compared.");
        return false;
    }
    const TestResultView *view = resultViewFor(main.type);
    return !view || view->canCompare(main, entry, reason);
}

void MainWindow::selectCompareTest(const storage::TestEntry &entry)
{
    if (testActive())
        return;
    QString reason;
    if (!canCompareWith(entry, &reason)) {
        showStatusMessage(reason);
        // The selection goes back to the test that is shown on the right.
        populateTestList(m_compare->hasSecond() ? m_compare->secondEntry().folder : QString());
        if (!m_compare->hasSecond())
            ui->TestListTreeWidget->clearSelection();
        return;
    }
    if (m_compare->hasSecond() && m_compare->secondEntry().folder == entry.folder)
        return;
    m_compare->setSecond(entry);
    populateTestList(entry.folder);
    updateUiState();
}

void MainWindow::onCompareSaveClicked()
{
    if (!m_compare->isLoaded())
        return;
    runPlotSaveDialog(
            m_compare->suggestedFileName(),
            [this](const SaveFileDialog::Options &options) {
                return m_compare->plannedFiles(options);
            },
            [this](const SaveFileDialog::Options &options, QString *error) {
                return m_compare->save(options, error);
            });
}

// --- plots --------------------------------------------------------------------------------

void MainWindow::fillLiveSignalCombo(QComboBox *combo, const QVector<PlotSignal> &available)
{
    const QSignalBlocker blocker(combo);
    combo->clear();
    for (PlotSignal signal : available)
        combo->addItem(plotSignalName(signal), static_cast<int>(signal));
    combo->setCurrentIndex(0);
}

void MainWindow::onLiveSignalChanged(QComboBox *combo, LivePlotController *plot)
{
    if (!combo || !plot || combo->currentIndex() < 0)
        return;
    plot->setSignal(static_cast<PlotSignal>(combo->currentData().toInt()));
}

void MainWindow::setLivePlotPaused(bool paused)
{
    m_liveTestPlot->setLiveMode(!paused);
    updatePauseButton();
    setMeasurementReadoutVisible(paused);
    // A live plot has its axes driven by the time window.
    ui->FitPltBtn->setEnabled(paused);
}

void MainWindow::updatePauseButton()
{
    // Icon-only like the plot tools beside it; the icon shows what a click does.
    const bool paused = ui->PausePltBtn->isChecked();
    ui->PausePltBtn->setIcon(ThemeManager::icon(
            paused ? QStringLiteral("play_white") : QStringLiteral("pause_white"),
            m_config.ui.theme, 20));
    ui->PausePltBtn->setToolTip(paused ? tr("Resume") : tr("Pause"));
}

void MainWindow::setMeasurementReadoutVisible(bool visible)
{
    // Points can only be picked on a paused plot, so a running one has nothing to show.
    const QList<QWidget *> readout = {ui->label,   ui->PlotXPosLabel, ui->label_3,
                                      ui->PlotYPosLabel, ui->line_3,  ui->label_5,
                                      ui->PlotDistLabel, ui->label_6, ui->PlotDistLabel_2};
    for (QWidget *widget : readout)
        widget->setVisible(visible);
}

// --- preferences --------------------------------------------------------------------------

void MainWindow::openPreferences(bool connectionTab)
{
    // Cancel has to undo everything, including what Apply already put into effect,
    // so the configuration as it was on opening is kept here and re-applied.
    const AppConfig snapshot = m_config;
    bool applied = false;

    PreferencesDialog dialog(this);
    dialog.setConfig(m_config);
    dialog.setConnectionLocked(m_link->isOpen());
    if (connectionTab)
        dialog.showConnectionTab();
    connect(&dialog, &PreferencesDialog::configApplied, this,
            [this, &applied](const AppConfig &config) {
                applied = true;
                applyConfig(config);
            });

    if (dialog.exec() != QDialog::Accepted && applied)
        applyConfig(snapshot);
}

void MainWindow::applyConfig(const AppConfig &config)
{
    // Only what the dialog edits is taken over; the window geometry and the test
    // conditions belong to the main window.
    m_config.ui = config.ui;
    m_config.can = config.can;
    m_config.bench = config.bench;
    m_config.safety = config.safety;
    m_config.storage = config.storage;

    // A language change posts QEvent::LanguageChange, which retranslates the window
    // and the dialog through their changeEvent().
    m_translation->applyConfiguredLanguage(m_config.ui.language);
    // New limits take effect on a run that is already going.
    m_liveSession->setSafetyLimits(m_config.safety);
    m_trajSession->setSafetyLimits(m_config.safety);
    m_freqSession->setSafetyLimits(m_config.safety);
    m_bwSession->setSafetyLimits(m_config.safety);
    m_getKtSession->setSafetyLimits(m_config.safety);
    m_torqueDevSession->setSafetyLimits(m_config.safety);
    m_perfSession->setSafetyLimits(m_config.safety);
    // The DYN-200 factors and the brake conversion apply at once; the ports wait for the
    // next connection, which the dialog enforces by locking them.
    applyBenchScales();
    m_benchLink->setBrakeConversion(m_config.bench.brake_offset, m_config.bench.brake_divisor);
    applyUiSettings();
    updateHeaderLabels();
    // Another recent_tests folder is another list; the tests are not moved over.
    if (ConfigManager::resolveRecentTestsPath(m_config.storage) != m_recentTestsRoot) {
        if (ui->MainStackedWidget->currentWidget() == ui->page2_results || compareActive())
            showStartPage();
        rescanRecentTests();
    }
    saveSettings();
}

// --- connection ---------------------------------------------------------------------------

void MainWindow::setupHeaderUi()
{
    ui->verLbl->setText(QStringLiteral("v") + QStringLiteral(VBDRIVEANALYZER_VERSION));

    m_link = new DriveLink(this);
    connect(m_link, &DriveLink::connectionFailed, this, &MainWindow::onConnectionFailed);
    connect(m_link, &DriveLink::discoveryFinished, this, &MainWindow::onDiscoveryFinished);
    connect(m_link, &DriveLink::driveDiscovered, this, &MainWindow::onDriveDiscovered);
    connect(m_link, &DriveLink::linkClosed, this, &MainWindow::onLinkClosed);
    connect(m_link, &DriveLink::deviceLost, this, &MainWindow::onDeviceLost);
    connect(m_link, &DriveLink::deviceReappeared, this, &MainWindow::onDeviceReappeared);
    connect(m_link, &DriveLink::registerRead, this, &MainWindow::onRegisterRead);
    connect(m_link, &DriveLink::linkError, this, &MainWindow::showStatusMessage);
    connect(m_link, &DriveLink::telemetryReceived, this, &MainWindow::onTelemetry);
    connect(m_link, &DriveLink::writeBatchFinished, this, &MainWindow::onWriteBatchFinished);

    m_benchLink = new BenchLink(this);
    connect(m_benchLink, &BenchLink::availabilityChanged, this,
            &MainWindow::onBenchAvailabilityChanged);
    connect(m_benchLink, &BenchLink::samplesReceived, this, &MainWindow::onBenchSamples);
    connect(m_benchLink, &BenchLink::linkError, this, &MainWindow::showStatusMessage);

    m_pollTimer = new QTimer(this);
    m_pollTimer->setInterval(1000 / kRegisterPollHz);
    connect(m_pollTimer, &QTimer::timeout, this, &MainWindow::onPollTick);
    m_headerTimer = new QTimer(this);
    m_headerTimer->setInterval(1000 / kHeaderRefreshHz);
    connect(m_headerTimer, &QTimer::timeout, this, &MainWindow::updateHeaderLabels);

    connect(ui->connectBtn, &QPushButton::clicked, this, &MainWindow::onConnectClicked);
    connect(ui->NodeIdComboBox, &QComboBox::currentIndexChanged, this,
            &MainWindow::onNodeIdSelected);
    connect(ui->PreferencesPushButton, &QPushButton::clicked, this, [this] { openPreferences(); });
}

void MainWindow::updateConnectionDot()
{
    QLabel *dot = ui->ConnectionDotLabel;
    if (m_disconnectPending) {
        setStyleState(dot, "busy");
        dot->setToolTip(tr("Disconnecting..."));
    } else if (m_connecting) {
        setStyleState(dot, "busy");
        dot->setToolTip(tr("Connecting..."));
    } else if (m_connected && m_currentNode >= 0 && !m_waitingForRestart) {
        setStyleState(dot, "on");
        dot->setToolTip(tr("Connected to actuator node %1").arg(m_currentNode));
    } else if (m_connected) {
        // Up, but with nothing to work with: no actuator found yet, or the one in
        // use is restarting.
        setStyleState(dot, "busy");
        dot->setToolTip(m_waitingForRestart ? tr("The actuator is restarting")
                                            : tr("Connected, no actuator found"));
    } else {
        setStyleState(dot, "");
        dot->setToolTip(tr("Not connected"));
    }
}

void MainWindow::lockConnectButtonWidth()
{
    // Re-measured rather than cached: the captions change with the language and
    // their width with the font size, and both can change while the window is up.
    QPushButton *button = ui->connectBtn;
    const QString current = button->text();
    button->setMinimumWidth(0);
    button->setMaximumWidth(QWIDGETSIZE_MAX);
    int widest = 0;
    for (const QString &caption :
         {tr("Connect"), tr("Disconnect"), tr("Connecting..."), tr("Disconnecting...")}) {
        button->setText(caption);
        widest = qMax(widest, button->sizeHint().width());
    }
    button->setText(current);
    button->setFixedWidth(widest);
    ui->StartConnectPushButton->setFixedWidth(widest);
}

void MainWindow::onConnectClicked()
{
    if (m_connected) {
        requestDisconnect();
        return;
    }
    startConnection(false);
}

void MainWindow::startConnection(bool silent)
{
    if (m_connecting || m_link->isOpen())
        return;
    m_silentConnect = silent;

    const QString interfaceName = m_config.can.drive_interface;
    if (interfaceName.isEmpty()) {
        reportConnectionProblem(tr("Connection failed"),
                                tr("No CAN interface is selected for the actuator. Choose one "
                                   "in the Preferences window."));
        return;
    }
    const CanInterfaceInfo info = CanInterfaceList::describe(interfaceName);
    if (!info.usable()) {
        reportConnectionProblem(
                tr("Connection failed"),
                tr("%1\n\nCheck the interface or choose another one in the Preferences window.")
                        .arg(info.problem()));
        return;
    }

    m_connecting = true;
    updateUiState();
    showStatusMessage(tr("Listening for actuators on %1...").arg(interfaceName));
    // The board is listened for over the same discovery window. Opened first, so that
    // a drive interface failing at once finds it there to close.
    openBenchLink();
    // Answered by onConnectionFailed() or, after the discovery window, by
    // onDiscoveryFinished(). Neither blocks the GUI: the bus is served by
    // libcxxcanard's own threads.
    m_link->connectToInterface(interfaceName, static_cast<quint8>(m_config.can.local_node_id));
}

void MainWindow::offerConnection(const QString &title, QWidget *page, QPushButton *run)
{
    if (m_connecting || m_connected || m_pendingStart)
        return;
    const QString question =
            run ? tr("The connection to the actuator is not active.\n\nConnect now? The test "
                     "starts as soon as the actuator is ready.")
                : tr("The connection to the actuator is not active.\n\nConnect now? %1 opens "
                     "as soon as the actuator is ready.")
                          .arg(title);
    if (QMessageBox::question(this, title, question) != QMessageBox::Yes)
        return;
    m_pendingStart = PendingStart{title, ui->MainStackedWidget->currentWidget(), page, run,
                                  fieldValues(page)};
    m_pendingSinceConnected.invalidate();
    m_pendingStartTimer->start();
    startConnection(false);
    updateUiState();
}

bool MainWindow::driveReady() const
{
    if (!m_connected || m_currentNode < 0)
        return false;
    for (const QStringList &names : {identityRegisters(), statusRegisters()}) {
        for (const QString &name : names) {
            if (currentValue(name.toLatin1().constData()).isEmpty())
                return false;
        }
    }
    // Trajectory Response takes k_t and the current-loop gains from the drive.
    if (!m_trajRegistersToRefresh.isEmpty())
        return false;
    TelemetrySample state;
    return m_link->latestTelemetry(static_cast<quint8>(m_currentNode), &state);
}

void MainWindow::cancelPendingStart()
{
    if (!m_pendingStart)
        return;
    m_pendingStart.reset();
    m_pendingStartTimer->stop();
    updateUiState();
}

void MainWindow::onPendingStartTick()
{
    if (!m_pendingStart) {
        m_pendingStartTimer->stop();
        return;
    }
    // A message of the connection (a fault, a missing device) is answered first.
    if (QApplication::activeModalWidget() || m_connecting)
        return;
    // A failed connection has been reported already, and a user who has gone to
    // another page or started a test meanwhile has changed their mind.
    if (!m_connected || testActive()
        || ui->MainStackedWidget->currentWidget() != m_pendingStart->origin) {
        cancelPendingStart();
        return;
    }
    if (m_currentNode < 0) {
        cancelPendingStart();
        showStatusMessage(tr("No actuator found."));
        return;
    }
    if (!m_pendingSinceConnected.isValid())
        m_pendingSinceConnected.start();
    if (!driveReady()) {
        if (m_pendingSinceConnected.elapsed() < kPendingStartReadyMs)
            return;
        const QString title = m_pendingStart->title;
        cancelPendingStart();
        QMessageBox::warning(this, title,
                             tr("The actuator has not reported its state in time. Try again "
                                "once its readings appear in the header."));
        return;
    }

    const PendingStart pending = *m_pendingStart;
    cancelPendingStart();
    if (!pending.run) {
        showPage(pending.page);
        updateUiState();
        return;
    }
    // The actuator's limits, or the registers a page takes from it, may have changed
    // what the user set up offline, or made it invalid; such a test is not started
    // without a look.
    if (fieldValues(pending.page) != pending.conditions || !pending.run->isEnabled()) {
        QMessageBox::information(this, pending.title,
                                 tr("Connected. The actuator's limits and registers changed "
                                    "some of the conditions: check them and press Run Test."));
        return;
    }
    pending.run->click();
}

void MainWindow::requestDisconnect()
{
    if (m_disconnectPending)
        return;
    const bool automatedActive = m_trajSession->isActive() || m_freqSession->isActive()
            || m_bwSession->isActive() || m_getKtSession->isActive()
            || m_torqueDevSession->isActive() || m_perfSession->isActive();
    if (!m_liveSession->isActive() && !automatedActive) {
        disconnectLink();
        return;
    }
    // Stop takes the set-point off, restores what the test changed and, when is_on is
    // used, writes is_on = false; the session going idle, seen in onLiveSessionStateChanged() or
    // onTrajRespStateChanged(), is what lets the link close. A Trajectory Response
    // run then asks whether to keep its data, as after any other stop.
    m_disconnectPending = true;
    m_disconnectTimer->start(automatedActive ? kTrajCloseWaitMs : kCloseWaitMs);
    if (automatedActive) {
        m_trajSession->stop();
        m_freqSession->stop();
        m_bwSession->stop();
        m_getKtSession->stop();
        m_torqueDevSession->stop();
        m_perfSession->stop();
        showStatusMessage(tr("Stopping the test before disconnecting..."));
    } else {
        m_liveSession->stop();
        showStatusMessage(tr("Stopping Live Test before disconnecting..."));
    }
    updateUiState();
}

void MainWindow::disconnectLink()
{
    m_disconnectPending = false;
    m_disconnectTimer->stop();
    // A session still active here is shut down by DriveLink::aboutToClose, which
    // sends the zero command (and is_on = false) without waiting for the answer.
    m_link->closeLink();
    showStatusMessage(tr("Disconnected."));
}

void MainWindow::reportConnectionProblem(const QString &title, const QString &message)
{
    if (m_silentConnect) {
        showStatusMessage(message);
        return;
    }
    QMessageBox::critical(this, title, message);
}

void MainWindow::openBenchLink()
{
    const CanSettings &can = m_config.can;
    applyBenchScales();
    m_benchLink->setBrakeConversion(m_config.bench.brake_offset, m_config.bench.brake_divisor);
    BenchPorts ports;
    ports.nodeId = static_cast<quint8>(can.bench_node_id);
    ports.torqueSubject = static_cast<quint16>(can.ext_torque_subject_id);
    ports.velocitySubject = static_cast<quint16>(can.ext_velocity_subject_id);
    ports.brakeSubject = static_cast<quint16>(can.brake_command_subject_id);
    // On a bus of its own the board gets our heartbeat from this link; on the
    // actuator's bus DriveLink already sends it under the same node id.
    m_benchLink->open(can.bench_interface, static_cast<quint8>(can.local_node_id), ports,
                      can.bench_interface != can.drive_interface);
}

void MainWindow::onBenchAvailabilityChanged(bool brake, bool sensor)
{
    const bool sensorLost = m_benchTorqueSensorConnected && !sensor;
    const bool brakeLost = m_benchBrakeConnected && !brake;
    m_benchBrakeConnected = brake;
    m_benchTorqueSensorConnected = sensor;

    // Only a loss while connected is news; closing the link takes the devices too.
    if (m_connected && (sensorLost || brakeLost)) {
        const auto showsExt = [](const QComboBox *combo) {
            const auto signal = static_cast<PlotSignal>(combo->currentData().toInt());
            return signal == PlotSignal::ExtTorque || signal == PlotSignal::ExtVelocity;
        };
        const bool extShown = sensorLost
                && ui->MainStackedWidget->currentWidget() == ui->page8_newTrajResp
                && showsExt(ui->TrajRespLiveSignalComboBox);
        const QString text = brakeLost
                ? tr("The connection to the testbench board was lost: %1")
                          .arg(m_benchLink->missingReason())
                : tr("The torque sensor stopped sending readings: %1")
                          .arg(m_benchLink->missingReason());
        showStatusMessage(text);
        if (extShown) {
            // Deferred: this comes from the link's timer, and the dialog is modal.
            QTimer::singleShot(0, this, [this, text] {
                QMessageBox::warning(this, tr("Torque sensor lost"),
                                     tr("%1\n\nThe plot has been switched to Torque.").arg(text));
            });
        }
    }

    updateUiState();  // greys out the brake and the DYN-200 signals, or enables them
}

void MainWindow::onBenchSamples(const BenchBatch &samples)
{
    if (!m_connected)
        return;
    // Like the drive telemetry, the Live Test plot follows the board whether or not a
    // test runs; a test page shows its run only.
    BenchBatch live = samples;
    const double torqueSign = liveDynoTorqueSign();
    for (BenchSample &sample : live)
        sample.torque *= torqueSign;
    m_liveTestPlot->appendBench(live);
    if (m_trajSession->state() == TrajRespSession::State::Running)
        m_trajRespPlot->appendBench(samples);
    if (m_getKtSession->isRunPhase())
        m_getKtPlot->appendBench(samples);
    if (m_torqueDevSession->isRunPhase())
        m_torqueDevPlot->appendBench(samples);
    if (m_perfSession->isRunPhase()) {
        // Performance shows the DYN-200 torque by its size, as it records it.
        BenchBatch sizes = samples;
        for (BenchSample &sample : sizes)
            sample.torque = std::abs(sample.torque);
        m_perfPlot->appendBench(sizes);
    }
}

void MainWindow::applyBenchScales()
{
    m_benchLink->setScales(m_benchSign * m_config.bench.torque_scale,
                           m_benchSign * m_config.bench.velocity_scale);
    m_benchLink->setTorqueLimit(m_config.bench.torque_limit);
}

std::optional<int> MainWindow::driveAngleDirection(const QString &title)
{
    const RegisterValue value = currentValue(registers::kAngleDirection);
    const int angDir = value.isEmpty() ? 0 : value.toInt32();
    if (angDir == 1 || angDir == -1)
        return angDir;
    QMessageBox::critical(this, title,
                          tr("The direction of the actuator (ang_dir) is not known, so the sign "
                             "of the DYN-200 torque cannot be matched to it."));
    return std::nullopt;
}

double MainWindow::liveDynoTorqueSign() const
{
    const RegisterValue value = currentValue(registers::kAngleDirection);
    const int angDir = value.isEmpty() ? 0 : value.toInt32();
    if (angDir != 1 && angDir != -1)
        return 1.0;
    return dynoSign(angDir) * m_benchSign;
}

void MainWindow::reportMissingDevices(bool noActuator)
{
    QStringList missing;
    if (noActuator)
        missing << tr("actuator");
    if (!m_benchTorqueSensorConnected)
        missing << tr("torque sensor");
    if (!m_benchBrakeConnected)
        missing << tr("brake");
    if (missing.isEmpty())
        return;

    QStringList reasons;
    if (noActuator) {
        reasons << tr("No VBDrive actuator answered on %1 within %2 seconds.")
                           .arg(m_link->interfaceName())
                           .arg(DriveLink::kDiscoveryWindowMs / 1000);
    }
    if (!m_benchTorqueSensorConnected || !m_benchBrakeConnected)
        reasons << m_benchLink->missingReason();

    const QString text = tr("These devices are not connected: %1.")
                                 .arg(missing.join(QStringLiteral(", ")))
            + QStringLiteral("\n\n") + reasons.join(QLatin1Char('\n'));
    if (m_silentConnect) {
        showStatusMessage(tr("These devices are not connected: %1.")
                                  .arg(missing.join(QStringLiteral(", "))));
        return;
    }
    QMessageBox::warning(this, tr("Testbench is not fully ready"),
                         text + QStringLiteral("\n\n")
                                 + tr("Check physical connection or configure devices in "
                                      "Preferences dialog"));
}

void MainWindow::onConnectionFailed(const QString &message)
{
    m_benchLink->close();
    m_connecting = false;
    updateUiState();
    reportConnectionProblem(tr("Connection failed"), message);
}

void MainWindow::onDiscoveryFinished(const QVector<DriveProbe> &drives,
                                     const QList<quint8> &otherNodes)
{
    m_connecting = false;

    // With no actuator but the testbench board up, the program connects to what is
    // there: an actuator powered later is picked up as it appears.
    if (drives.isEmpty() && !m_benchBrakeConnected) {
        QString message = tr("No VBDrive actuator answered on %1 within %2 seconds.")
                                  .arg(m_link->interfaceName())
                                  .arg(DriveLink::kDiscoveryWindowMs / 1000);
        if (!otherNodes.isEmpty()) {
            QStringList ids;
            for (quint8 id : otherNodes)
                ids << QString::number(id);
            message += QLatin1Char('\n')
                    + tr("Other Cyphal nodes on the bus: %1.").arg(ids.join(QStringLiteral(", ")));
        }
        const QString benchReason = m_benchLink->missingReason();
        if (!benchReason.isEmpty())
            message += QStringLiteral("\n\n") + benchReason;
        {
            // A connection that never came up is not a disconnect worth announcing.
            const QSignalBlocker blocker(m_link);
            m_link->closeLink();
        }
        m_benchLink->close();
        updateUiState();
        reportConnectionProblem(tr("Connection failed"), message);
        return;
    }

    m_connected = true;
    if (!drives.isEmpty()) {
        {
            const QSignalBlocker blocker(ui->NodeIdComboBox);
            for (const DriveProbe &drive : drives)
                addDrive(drive.nodeId, drive.model);
            // After connecting a node id is always selected: the one used last time if
            // it is still there, otherwise the lowest.
            const int last = ui->NodeIdComboBox->findData(m_config.can.last_node_id);
            ui->NodeIdComboBox->setCurrentIndex(last >= 0 ? last : 0);
        }
        onNodeIdSelected(ui->NodeIdComboBox->currentIndex());
    }

    m_pollTimer->start();
    m_headerTimer->start();
    updateUiState();
    showStatusMessage(drives.isEmpty()
                              ? tr("Connected to the testbench board; no actuator found on %1.")
                                        .arg(m_link->interfaceName())
                              : tr("Connected to %1: %n actuator(s) found.", nullptr,
                                   drives.size())
                                        .arg(m_link->interfaceName()));
    reportMissingDevices(drives.isEmpty());

    // A drive in fault is reported now rather than when a test refuses to start. The
    // link stays up, so its temperatures and voltage can still be looked at.
    QStringList faulted;
    for (const DriveProbe &drive : drives) {
        if (drive.fault)
            faulted << tr("node %1 (%2)").arg(drive.nodeId).arg(drive.model);
    }
    if (!faulted.isEmpty()) {
        QMessageBox::warning(this, tr("Actuator fault"),
                             tr("These actuators report a fault (is_fault = 1): %1.\n\n"
                                "Tests cannot be run on them until the fault is cleared.")
                                     .arg(faulted.join(QStringLiteral(", "))));
    }
}

void MainWindow::onDriveDiscovered(const DriveProbe &drive)
{
    if (!m_connected || m_drives.contains(drive.nodeId))
        return;
    // Into an empty list, the first actuator becomes the current one through the
    // combo's own index change.
    addDrive(drive.nodeId, drive.model);
    updateUiState();
    showStatusMessage(drive.fault
                              ? tr("Actuator %1 (node %2) appeared on the bus and reports a fault.")
                                        .arg(drive.model)
                                        .arg(drive.nodeId)
                              : tr("Actuator %1 (node %2) appeared on the bus.")
                                        .arg(drive.model)
                                        .arg(drive.nodeId));
}

void MainWindow::addDrive(quint8 nodeId, const QString &model)
{
    DriveState &drive = m_drives[nodeId];
    drive.model = model;
    drive.values.insert(QString::fromLatin1(registers::kName), RegisterValue::fromString(model));

    if (ui->NodeIdComboBox->findData(nodeId) >= 0)
        return;
    int row = 0;
    while (row < ui->NodeIdComboBox->count()
           && ui->NodeIdComboBox->itemData(row).toInt() < nodeId) {
        ++row;
    }
    ui->NodeIdComboBox->insertItem(row, QString::number(nodeId), nodeId);
}

void MainWindow::onNodeIdSelected(int index)
{
    if (!m_connected || index < 0)
        return;
    const int nodeId = ui->NodeIdComboBox->itemData(index).toInt();
    if (nodeId == m_currentNode)
        return;

    // The program talks to this drive only from now on; the others are left alone.
    m_currentNode = nodeId;
    m_config.can.last_node_id = nodeId;

    DriveState &drive = m_drives[static_cast<quint8>(nodeId)];
    const QString model = drive.model;
    drive.values.clear();
    drive.values.insert(QString::fromLatin1(registers::kName), RegisterValue::fromString(model));

    // The spin boxes fall back to the default limits until this drive's own arrive.
    applyDriveLimits();
    m_link->readRegisters(static_cast<quint8>(nodeId), identityRegisters());

    // Another drive's registers: the old baselines and arrows mean nothing now, and
    // neither does the old drive's trace on the Live Test plot.
    m_liveTestPlot->clear();
    m_registerPanel->reset();
    m_liveRegistersToRefresh.clear();
    m_trajRegistersToRefresh.clear();
    m_trajRegisterBaseline.clear();
    if (ui->MainStackedWidget->currentWidget() == ui->page9_newLiveTest)
        refreshLiveRegisters();
    if (ui->MainStackedWidget->currentWidget() == ui->page8_newTrajResp)
        refreshTrajRespRegisters();
    updateHeaderLabels();
    updateUiState();
}

void MainWindow::onRegisterRead(quint8 nodeId, const QString &name, const RegisterValue &value,
                                bool ok, const QString &error)
{
    // A drive that dropped off and came back is identified again by the device read
    // onDeviceReappeared() queued, and named by the read queued here.
    if (!m_drives.contains(nodeId)) {
        if (!m_connected)
            return;
        if (name == QLatin1String(registers::kDevice) && ok && registers::isVbDrive(value))
            m_link->readRegister(nodeId, QString::fromLatin1(registers::kName));
        else if (name == QLatin1String(registers::kName))
            onDriveDiscovered(DriveProbe{nodeId, ok ? value.toString().trimmed() : QString(),
                                         false, false});
        return;
    }

    const bool refreshing = nodeId == m_currentNode && m_liveRegistersToRefresh.remove(name);
    const bool trajRefreshing = nodeId == m_currentNode && m_trajRegistersToRefresh.remove(name);

    if (!ok) {
        // A failed status poll is retried up to 100 times a second; only the one-off
        // reads are worth a message. The header keeps the last value it had.
        if (nodeId == m_currentNode && !statusRegisters().contains(name))
            showStatusMessage(tr("Could not read '%1': %2").arg(name, error));
        if (refreshing)
            updateUiState();
        return;
    }

    DriveState &drive = m_drives[nodeId];
    drive.values.insert(name, value);
    if (name == QLatin1String(registers::kName))
        drive.model = value.toString().trimmed();

    if (nodeId != m_currentNode)
        return;

    if (refreshing) {
        m_registerPanel->setDeviceValue(name, value);
        updateUiState();
    }
    if (trajRefreshing) {
        const QHash<QString, QDoubleSpinBox *> fields = {
                {QString::fromLatin1(registers::kTorqueConstant), ui->TrajRespKtSpinBox},
                {QString::fromLatin1(registers::kCurrentKp), ui->TrajRespIKpSpinBox},
                {QString::fromLatin1(registers::kCurrentKi), ui->TrajRespIKiSpinBox},
                {QString::fromLatin1(registers::kCurrentKd), ui->TrajRespIKdSpinBox}};
        const double v = value.toDouble();
        if (QDoubleSpinBox *field = fields.value(name); field && std::isfinite(v)) {
            field->setValue(v);
            // What the field shows after rounding and clamping, and what the drive
            // really holds; see collectTrajRespRegisters().
            m_trajRegisterBaseline.insert(name, {field->value(), v});
        }
    }
    feedLivePlotStatus(name, value);
    if (name == QLatin1String(registers::kMinAngle) || name == QLatin1String(registers::kMaxAngle)
        || name == QLatin1String(registers::kMaxSpeed)
        || name == QLatin1String(registers::kMaxTorque)
        || name == QLatin1String(registers::kMaxCurrent)
        || name == QLatin1String(registers::kRatedMaxTorque)
        || name == QLatin1String(registers::kRatedMaxCurrent)) {
        applyDriveLimits();
    }
}

void MainWindow::onDeviceLost(quint8 nodeId)
{
    if (!m_drives.contains(nodeId))
        return;  // not an actuator; the testbench board is watched by BenchLink

    if (nodeId != m_currentNode) {
        // A drive nobody is working with disappears without a dialog.
        m_drives.remove(nodeId);
        const QSignalBlocker blocker(ui->NodeIdComboBox);
        ui->NodeIdComboBox->removeItem(ui->NodeIdComboBox->findData(nodeId));
        showStatusMessage(tr("Actuator node %1 stopped sending heartbeats.").arg(nodeId));
        return;
    }

    // Trajectory Response and Get k_t write registers before they start and wait out
    // a restart of their own; the session decides when the drive is really gone.
    if (m_trajSession->expectsRestart()) {
        m_trajDriveLost = true;
        return;
    }
    if (m_getKtSession->expectsRestart()) {
        m_getKtDriveLost = true;
        return;
    }
    if (m_perfSession->expectsRestart()) {
        m_perfDriveLost = true;
        return;
    }

    // Right after a register write the drive may be restarting to apply the values;
    // that is waited out instead of dropping the connection.
    if ((m_registerWriteBatch >= 0 || m_writeGraceTimer->isActive()) && !m_liveSession->isActive()) {
        m_waitingForRestart = true;
        m_restartTimer->start(kRestartWaitMs);
        showStatusMessage(tr("Actuator %1 (node %2) went quiet after the register write; waiting "
                             "for it to restart...")
                                  .arg(m_drives.value(nodeId).model)
                                  .arg(nodeId));
        updateUiState();
        return;
    }
    handleCurrentDriveLost(nodeId);
}

void MainWindow::onRestartWaitExpired()
{
    if (!m_waitingForRestart)
        return;
    m_waitingForRestart = false;
    if (m_currentNode >= 0)
        handleCurrentDriveLost(static_cast<quint8>(m_currentNode));
}

void MainWindow::handleCurrentDriveLost(quint8 nodeId)
{
    const QString text = tr("Actuator %1 (node %2) stopped sending heartbeats. The connection "
                            "has been closed.")
                                 .arg(m_drives.value(nodeId).model)
                                 .arg(nodeId);
    // Closing the link stops a running Live Test first (DriveLink::aboutToClose).
    m_link->closeLink();
    showStatusMessage(text);
    // Deferred so the modal dialog does not sit inside the link's maintenance tick.
    QTimer::singleShot(0, this, [this, text] {
        QMessageBox::warning(this, tr("Connection lost"), text);
    });
}

void MainWindow::onDeviceReappeared(quint8 nodeId)
{
    if (nodeId == m_currentNode) {
        m_trajDriveLost = false;
        m_getKtDriveLost = false;
        m_perfDriveLost = false;
    }
    if (m_waitingForRestart && nodeId == m_currentNode) {
        // Back from the restart that applied the registers: read everything again,
        // which also confirms what the drive now runs with.
        m_waitingForRestart = false;
        m_restartTimer->stop();
        m_link->readRegisters(nodeId, identityRegisters());
        refreshLiveRegisters();
        showStatusMessage(tr("Actuator node %1 is back.").arg(nodeId));
        updateUiState();
        return;
    }
    // Only a drive that was dropped from the list needs identifying again.
    if (m_connected && !m_drives.contains(nodeId))
        m_link->readRegister(nodeId, QString::fromLatin1(registers::kDevice));
}

void MainWindow::onLinkClosed()
{
    m_connected = false;
    m_connecting = false;
    // After the drive link: a session shut down by its closing has released the brake
    // over the board link first.
    m_benchLink->close();
    m_disconnectPending = false;
    m_disconnectTimer->stop();
    m_pollTimer->stop();
    m_headerTimer->stop();
    m_drives.clear();
    m_currentNode = -1;
    {
        const QSignalBlocker blocker(ui->NodeIdComboBox);
        ui->NodeIdComboBox->clear();
    }

    m_registerPanel->reset();
    m_liveRegistersToRefresh.clear();
    m_trajRegistersToRefresh.clear();
    m_trajRegisterBaseline.clear();
    m_trajDriveLost = false;
    m_getKtDriveLost = false;
    m_perfDriveLost = false;
    m_registerWriteBatch = -1;
    m_registerWritesInFlight.clear();
    m_writeGraceTimer->stop();
    m_restartTimer->stop();
    m_waitingForRestart = false;

    // Back to the default limits of the spin boxes.
    m_driveLimits = spinbox_setup::DriveLimits{};
    refreshDriveDependentRanges();

    // Live Test cannot be open without a drive; the other pages can, their
    // conditions are editable offline.
    if (ui->MainStackedWidget->currentWidget() == ui->page9_newLiveTest)
        showStartPage();

    updateHeaderLabels();
    updateUiState();
}

// --- header -------------------------------------------------------------------------------

RegisterValue MainWindow::currentValue(const char *name) const
{
    if (m_currentNode < 0)
        return RegisterValue{};
    const auto it = m_drives.constFind(static_cast<quint8>(m_currentNode));
    if (it == m_drives.constEnd())
        return RegisterValue{};
    return it->values.value(QString::fromLatin1(name));
}

void MainWindow::onPollTick()
{
    if (!m_connected || m_currentNode < 0)
        return;
    const auto nodeId = static_cast<quint8>(m_currentNode);
    // The previous round has not even been sent yet (a drive that stopped answering,
    // or the identity reads after a selection): skipping a tick keeps the queue from
    // growing. A round still in flight is no reason to wait: reads are pipelined, and
    // one round trip through a CAN gateway is about as long as the poll period.
    if (m_link->hasQueuedAccess(nodeId))
        return;
    QStringList names = busRegisters();
    if (++m_pollTick % kSlowPollDivider == 0)
        names += slowStatusRegisters();
    m_link->readRegisters(nodeId, names);
}

void MainWindow::applyDriveLimits()
{
    const auto positive = [this](const char *name) {
        const double value = currentValue(name).toDouble();
        // NaN is how the firmware spells "no limit set".
        return std::isfinite(value) && value > 0.0 ? value : std::nan("");
    };

    spinbox_setup::DriveLimits limits;
    const double minAngle = std::fabs(currentValue(registers::kMinAngle).toDouble());
    const double maxAngle = std::fabs(currentValue(registers::kMaxAngle).toDouble());
    // The angle boxes are symmetric, so the wider side of the allowed range is used.
    const double angle = std::isfinite(minAngle) && std::isfinite(maxAngle)
            ? qMax(minAngle, maxAngle)
            : (std::isfinite(maxAngle) ? maxAngle : minAngle);
    if (std::isfinite(angle) && angle > 0.0)
        limits.max_angle = angle;
    if (const double v = positive(registers::kMaxSpeed); std::isfinite(v))
        limits.max_velocity = v;
    // The drive holds to the lower of the user and the rated limit; std::fmin skips
    // the one that is not set.
    if (const double v = std::fmin(positive(registers::kMaxTorque),
                                   positive(registers::kRatedMaxTorque));
        std::isfinite(v)) {
        limits.max_torque = v;
    }
    if (const double v = std::fmin(positive(registers::kMaxCurrent),
                                   positive(registers::kRatedMaxCurrent));
        std::isfinite(v)) {
        limits.max_current = v;
    }

    m_driveLimits = limits;
    refreshDriveDependentRanges();
}

void MainWindow::updateHeaderLabels()
{
    QLabel *const valueLabels[] = {ui->DeviceNameLabel, ui->VoltageLabel, ui->MotorTempLabel,
                                   ui->McuTempLabel, ui->ktLabel};
    if (!m_connected || m_currentNode < 0) {
        for (QLabel *label : valueLabels) {
            label->setText(kNoValue);
            setStyleState(label, "");
        }
        return;
    }

    const auto number = [](const RegisterValue &value, int decimals, const QString &unit) {
        const double v = value.toDouble();
        if (!std::isfinite(v))
            return kNoValue;
        const QString text = QString::number(v, 'f', decimals);
        return unit.isEmpty() ? text : text + QLatin1Char(' ') + unit;
    };

    const QString model = m_drives.value(static_cast<quint8>(m_currentNode)).model;
    ui->DeviceNameLabel->setText(model.isEmpty() ? kNoValue : model);
    ui->VoltageLabel->setText(number(currentValue(registers::kBusVoltage), 1, tr("V")));

    // The temperature registers are in kelvin; the header shows Celsius and flags a
    // reading past the limit set in Preferences.
    const auto showTemperature = [&](QLabel *label, const char *name, double limitC) {
        const double kelvin = currentValue(name).toDouble();
        if (!std::isfinite(kelvin)) {
            label->setText(kNoValue);
            setStyleState(label, "");
            return;
        }
        const double celsius = units::kelvinToCelsius(kelvin);
        label->setText(QString::number(celsius, 'f', 1) + QStringLiteral(" °C"));
        // Past the limit is the reading a test is stopped for; from 90 % of it the
        // reading is flagged ahead of that.
        const char *state = "";
        if (celsius > limitC)
            state = "error";
        else if (celsius >= kTempWarningShare * limitC)
            state = "warning";
        setStyleState(label, state);
    };
    showTemperature(ui->MotorTempLabel, registers::kTempStator, m_config.safety.max_stator_temp_c);
    showTemperature(ui->McuTempLabel, registers::kTempMcu, m_config.safety.max_mcu_temp_c);

    const double kt = currentValue(registers::kTorqueConstant).toDouble();
    ui->ktLabel->setText(std::isfinite(kt) ? QString::number(kt, 'g', 4) : kNoValue);
}

void MainWindow::updateStartPage()
{
    const CanSettings &can = m_config.can;
    const bool haveDrive = m_connected && m_currentNode >= 0 && !m_waitingForRestart;
    const bool benchReady = m_benchTorqueSensorConnected && m_benchBrakeConnected;

    // The headline: what can be done right now, in the colours of the header dot.
    const char *state = "busy";
    QString glyph = QStringLiteral("warning_white");
    QString title;
    QString subtitle;
    if (m_disconnectPending) {
        glyph = QStringLiteral("plug_white");
        title = tr("Disconnecting...");
        subtitle = tr("The link closes once the actuator has been switched off.");
    } else if (m_connecting) {
        glyph = QStringLiteral("plug_white");
        title = tr("Connecting...");
        subtitle = tr("Listening for actuators on %1...").arg(can.drive_interface);
    } else if (!m_connected) {
        state = "";
        glyph = QStringLiteral("plug_white");
        title = tr("No actuator connected");
        subtitle = tr("Connect to start a new test. Previous results can be viewed without "
                      "a connection.");
    } else if (m_waitingForRestart) {
        title = tr("The actuator is restarting");
        subtitle = tr("It is picked up again as soon as it is back on the bus.");
    } else if (!haveDrive) {
        title = tr("No actuator found");
        subtitle = tr("An actuator is picked up as soon as it appears on %1.")
                           .arg(can.drive_interface);
    } else if (!benchReady) {
        title = tr("Testbench is not fully ready");
        subtitle = tr("Tests that need the missing devices are not available. Check the "
                      "physical connection or configure the devices below.");
    } else {
        state = "on";
        glyph = QStringLiteral("ready_white");
        title = tr("Testbench is ready");
        subtitle = tr("Choose a test in the New Test list on the left.");
    }
    ui->StartTitleLabel->setText(title);
    ui->StartSubtitleLabel->setText(subtitle);

    // Redrawn only when it changes: this runs with every updateUiState().
    QLabel *icon = ui->StartStatusIconLabel;
    const QString iconKey = glyph + QLatin1Char('/') + QLatin1String(state) + QLatin1Char('/')
            + m_config.ui.theme;
    if (iconKey != m_startIconKey) {
        m_startIconKey = iconKey;
        icon->setPixmap(ThemeManager::statusIcon(glyph, m_config.ui.theme, QLatin1String(state),
                                                 kStartIconSize, icon->devicePixelRatioF()));
    }

    // Until there is a link, Connect stands in for the header's, whose caption and
    // availability updateUiState() has just set.
    ui->StartConnectPushButton->setVisible(!m_connected);
    ui->StartConnectPushButton->setText(ui->connectBtn->text());
    ui->StartConnectPushButton->setEnabled(ui->connectBtn->isEnabled());

    const storage::TestEntry *latest = latestTest();
    ui->StartOpenLastPushButton->setVisible(latest != nullptr);
    if (latest) {
        ui->StartOpenLastPushButton->setToolTip(
                tr("%1: %2, %3 %4")
                        .arg(ui->CTestTypeComboBox->itemText(static_cast<int>(latest->type)),
                             latest->testName, latest->date, latest->time));
    }

    // The TESTBENCH card, a row per device. A row that needs attention offers the
    // connection settings, except while the link is opening or closing.
    const bool linkBusy = m_connecting || m_disconnectPending;
    const auto showRow = [linkBusy](QLabel *dot, QLabel *text, QPushButton *configure,
                                    const char *rowState, const QString &detail,
                                    const QString &reason = QString()) {
        setStyleState(dot, rowState);
        text->setText(detail);
        text->setToolTip(reason);
        configure->setVisible(!linkBusy && qstrcmp(rowState, "busy") == 0);
    };
    const QString notConnected = tr("Not connected");

    // The interfaces are checked before connecting too, so a missing adapter shows here
    // and not first as a failed connection.
    QStringList interfaces{can.drive_interface};
    if (!can.bench_interface.isEmpty() && can.bench_interface != can.drive_interface)
        interfaces << can.bench_interface;
    const QString interfaceText = can.bench_interface.isEmpty()
            ? tr("%1 (actuator)").arg(can.drive_interface)
            : tr("%1 (actuator), %2 (testbench)").arg(can.drive_interface, can.bench_interface);
    QStringList problems;
    if (!m_connected && !linkBusy) {
        for (const QString &name : std::as_const(interfaces)) {
            const QString problem = CanInterfaceList::describe(name).problem();
            if (!problem.isEmpty())
                problems << problem;
        }
    }
    if (!problems.isEmpty()) {
        showRow(ui->StartInterfaceDotLabel, ui->StartInterfaceStateLabel,
                ui->StartInterfaceConfigurePushButton, "busy",
                problems.first().section(QLatin1Char('\n'), 0, 0),
                problems.join(QStringLiteral("\n\n")));
    } else {
        showRow(ui->StartInterfaceDotLabel, ui->StartInterfaceStateLabel,
                ui->StartInterfaceConfigurePushButton,
                m_connected && !linkBusy ? "on" : linkBusy ? "busy" : "", interfaceText);
    }

    QLabel *actuatorDot = ui->StartActuatorDotLabel;
    QLabel *actuatorText = ui->StartActuatorStateLabel;
    QPushButton *actuatorConfigure = ui->StartActuatorConfigurePushButton;
    if (haveDrive) {
        showRow(actuatorDot, actuatorText, actuatorConfigure, "on",
                tr("Node ID: %1, Model: %2")
                        .arg(m_currentNode)
                        .arg(m_drives.value(static_cast<quint8>(m_currentNode)).model));
    } else if (m_waitingForRestart) {
        showRow(actuatorDot, actuatorText, actuatorConfigure, "busy",
                tr("Node ID: %1, restarting").arg(m_currentNode));
    } else if (m_connected) {
        showRow(actuatorDot, actuatorText, actuatorConfigure, "busy", notConnected,
                tr("No actuator answered on %1.").arg(can.drive_interface));
    } else {
        showRow(actuatorDot, actuatorText, actuatorConfigure, linkBusy ? "busy" : "",
                linkBusy ? tr("Searching...") : notConnected);
    }

    // The board relays the DYN-200 and drives the brake. Up without torque readings it
    // still needs attention, and the reason says why.
    QLabel *benchDot = ui->StartTestbenchDotLabel;
    QLabel *benchText = ui->StartTestbenchStateLabel;
    QPushButton *benchConfigure = ui->StartTestbenchConfigurePushButton;
    if (!m_connected) {
        showRow(benchDot, benchText, benchConfigure, linkBusy ? "busy" : "",
                linkBusy ? tr("Searching...") : notConnected);
    } else if (m_benchBrakeConnected) {
        showRow(benchDot, benchText, benchConfigure, m_benchTorqueSensorConnected ? "on" : "busy",
                tr("Node ID: %1").arg(can.bench_node_id), m_benchLink->missingReason());
    } else {
        showRow(benchDot, benchText, benchConfigure, "busy", notConnected,
                m_benchLink->missingReason());
    }
}

// --- state ---------------------------------------------------------------------------------

void MainWindow::updateUiState()
{
    const bool connected = m_connected;
    const bool haveDrive = connected && m_currentNode >= 0;
    // While Live Test may be driving the actuator nothing else may start, switch
    // drives or drop the link from under it.
    const bool liveActive = m_liveSession && m_liveSession->isActive();
    const bool trajActive = m_trajSession && m_trajSession->isActive();
    const bool freqActive = m_freqSession && m_freqSession->isActive();
    const bool bwActive = m_bwSession && m_bwSession->isActive();
    const bool getKtActive = m_getKtSession && m_getKtSession->isActive();
    const bool torqueDevActive = m_torqueDevSession && m_torqueDevSession->isActive();
    const bool perfActive = this->perfActive();
    const bool automatedActive =
            trajActive || freqActive || bwActive || getKtActive || torqueDevActive || perfActive;
    // One test is written at a time, and none starts while one is being written.
    const bool saving = testSaving();
    const bool anyTest = liveActive || automatedActive;
    const bool writing = m_registerWriteBatch >= 0;
    const bool driveBusy = writing || m_waitingForRestart;

    // Disconnect stays available during a test: it stops the test first. Preferences
    // are locked for an automated test (REQ-TEST-08).
    ui->connectBtn->setEnabled(!m_connecting && !m_disconnectPending);
    ui->PreferencesPushButton->setEnabled(!automatedActive);
    ui->connectBtn->setText(m_disconnectPending ? tr("Disconnecting...")
                                    : connected       ? tr("Disconnect")
                                    : m_connecting    ? tr("Connecting...")
                                                      : tr("Connect"));
    updateConnectionDot();
    updateStartPage();
    ui->NodeIdComboBox->setEnabled(connected && !anyTest && !driveBusy);

    // Run Test doubles as Stop Test; only the finishing sequence leaves nothing to
    // press. Invalid conditions keep it blocked (REQ-TEST-05). Without the link it
    // stays usable and offers to connect; a start already waiting for the connection
    // is not asked for twice.
    const bool canStart = (connected ? haveDrive && !driveBusy : !m_connecting) && !m_pendingStart;
    m_trajConditionsValid = validateTrajRespConditions();
    ui->TrajRespRunTestPushButton->setEnabled(
            trajActive ? m_trajSession->state() != TrajRespSession::State::Finishing
                       : canStart && !liveActive && !freqActive && !bwActive
                               && !getKtActive && !torqueDevActive && !perfActive && !saving
                               && m_trajConditionsValid);
    m_freqConditionsValid = validateFreqRespConditions();
    ui->FreqRespRunTestPushButton->setEnabled(
            freqActive ? m_freqSession->state() != FreqRespSession::State::Finishing
                       : canStart && !liveActive && !trajActive && !bwActive
                               && !getKtActive && !torqueDevActive && !perfActive && !saving
                               && m_freqConditionsValid);
    m_bwConditionsValid = validateBandwidthConditions();
    ui->BwRunTestPushButton->setEnabled(
            bwActive ? m_bwSession->state() != FreqRespSession::State::Finishing
                     : canStart && !liveActive && !trajActive && !freqActive
                               && !getKtActive && !torqueDevActive && !perfActive && !saving
                               && m_bwConditionsValid);
    m_getKtConditionsValid = validateGetKtConditions();
    ui->GetKtRunTestPushButton->setEnabled(
            getKtActive ? m_getKtSession->state() != GetKtSession::State::Finishing
                        : canStart && !liveActive && !trajActive && !freqActive
                                && !bwActive && !torqueDevActive && !perfActive && !saving
                                && m_getKtConditionsValid);
    m_torqueDevConditionsValid = validateTorqueDevConditions();
    ui->TorqueDevRunTestPushButton->setEnabled(
            torqueDevActive
                    ? m_torqueDevSession->state() != TorqueDevSession::State::Finishing
                    : canStart && !liveActive && !trajActive && !freqActive && !bwActive
                            && !getKtActive && !perfActive && !saving
                            && m_torqueDevConditionsValid);
    m_perfConditionsValid = validatePerfConditions();
    // Between stages the session is idle while the instruction is open; the button is
    // Stop Test all the same.
    ui->PerfRunTestPushButton->setEnabled(
            perfActive ? m_perfSession->state() != PerformanceSession::State::Finishing
                       : canStart && !liveActive && !trajActive && !freqActive
                               && !bwActive && !getKtActive && !torqueDevActive && !saving
                               && m_perfConditionsValid);
    // Why Run Test cannot be pressed, under the button itself.
    const auto showRunHint = [](QLabel *label, const QString &reason) {
        label->setText(reason);
        label->setVisible(!reason.isEmpty());
    };
    showRunHint(ui->TrajRespRunHintLabel,
                trajActive ? QString()
                           : runBlockedReason(m_trajConditionsValid,
                                              liveActive || freqActive || bwActive
                                                      || getKtActive || torqueDevActive
                                                      || perfActive));
    showRunHint(ui->FreqRespRunHintLabel,
                freqActive ? QString()
                           : runBlockedReason(m_freqConditionsValid,
                                              liveActive || trajActive || bwActive
                                                      || getKtActive || torqueDevActive
                                                      || perfActive));
    showRunHint(ui->BwRunHintLabel,
                bwActive ? QString()
                         : runBlockedReason(m_bwConditionsValid,
                                            liveActive || trajActive || freqActive
                                                    || getKtActive || torqueDevActive
                                                    || perfActive));
    showRunHint(ui->GetKtRunHintLabel,
                getKtActive ? QString()
                            : runBlockedReason(m_getKtConditionsValid,
                                               liveActive || trajActive || freqActive
                                                       || bwActive || torqueDevActive
                                                       || perfActive));
    showRunHint(ui->TorqueDevRunHintLabel,
                torqueDevActive ? QString()
                                : runBlockedReason(m_torqueDevConditionsValid,
                                                   liveActive || trajActive || freqActive
                                                           || bwActive || getKtActive
                                                           || perfActive));
    showRunHint(ui->PerfRunHintLabel,
                perfActive ? QString()
                           : runBlockedReason(m_perfConditionsValid,
                                              liveActive || trajActive || freqActive
                                                      || bwActive || getKtActive
                                                      || torqueDevActive));

    // Run doubles as Stop, so it stays usable while starting; only the moment the
    // drive is being switched off leaves nothing to press.
    const bool stopping = m_liveSession
            && m_liveSession->state() == LiveTestSession::State::Stopping;
    ui->RunLiveTestPushButton->setEnabled(liveActive ? !stopping
                                                     : haveDrive && !driveBusy && !automatedActive);
    ui->RegistersGroupBox->setEnabled(haveDrive && !anyTest && !driveBusy);
    ui->WriteRegisterLiveTestPushButton->setEnabled(
            haveDrive && !anyTest && !driveBusy && m_registerPanel
            && m_registerPanel->isLoaded() && m_liveRegistersToRefresh.isEmpty());

    updateBenchAvailability();

    // The results card acts on the stored test it shows.
    const bool haveCard = m_resultsCard && m_resultsCard->hasTest();
    const bool comparing = compareActive();
    // Run Again sets up a new run on the actuator, so it needs the link.
    ui->RunAgainPushButton->setEnabled(connected && haveCard && !anyTest && !saving);
    ui->RunAgainPushButton->setToolTip(
            connected ? QString() : tr("Connect to the actuator to run the test again."));
    ui->ComparePushButton->setEnabled(haveCard && !anyTest);
    const bool compareLoaded = comparing && m_compare->isLoaded();
    const bool cardLoaded = haveCard && m_resultsCard->isLoaded();
    for (QPushButton *button :
         {ui->CompareSaveAsPushButton, ui->CrosshairPushButton_2, ui->FitPushButton_2})
        button->setEnabled(compareLoaded);
    for (QPushButton *button : {ui->SaveAsPushButton, ui->CrosshairPushButton, ui->FitPushButton})
        button->setEnabled(cardLoaded);
    // Only Get k_t offers this, and only from its own card (REQ-UI-RESULTS-12).
    const bool ktCard = haveCard && m_resultsCard->entry().type == TestType::GetKt;
    ui->WriteKtPushButton->setVisible(ktCard);
    if (ktCard) {
        const std::optional<double> mean = storedKtMean(m_resultsCard->params());
        QString reason;
        if (!haveDrive)
            reason = tr("Connect an actuator to write k_t into it.");
        else if (!mean || !std::isfinite(*mean))
            reason = tr("This test has no mean torque constant.");
        else if (*mean <= 0.0)
            reason = tr("The mean torque constant of this test is not positive: check the "
                        "sign of the torque scale in Preferences.");
        else if (anyTest || driveBusy)
            reason = tr("The actuator is busy.");
        ui->WriteKtPushButton->setEnabled(reason.isEmpty());
        ui->WriteKtPushButton->setToolTip(reason);
    }
    // Only the types with a results view have cards.
    for (int i = 0; i < kTestTypeCount; ++i) {
        setComboItemEnabled(ui->CTestTypeComboBox, i,
                            resultViewFor(static_cast<TestType>(i)) != nullptr,
                            tr("Viewing results of this test type is not available yet."));
    }

    // A test page opens without the link: its conditions are edited offline and Run
    // Test offers to connect. Live Test needs the drive itself, so without the link
    // its entry offers to connect; with a link but no actuator there is nothing to
    // connect to.
    for (const NewTestButton &entry : std::as_const(m_newTestButtons)) {
        // A running test is left with Stop Test, not by closing its page.
        entry.close->setEnabled(!anyTest);
        if (entry.page != ui->page9_newLiveTest) {
            entry.button->setEnabled(!anyTest);
            continue;
        }
        QString reason;
        if (m_connecting)
            reason = tr("Connecting...");
        else if (connected && !haveDrive)
            reason = tr("No actuator found.");
        else if (m_pendingStart)
            reason = tr("Waiting for the actuator.");
        entry.button->setEnabled(!anyTest && reason.isEmpty());
        entry.button->setToolTip(reason);
    }
    // Only tests of one type are compared (REQ-UI-CMP-08).
    ui->CTestTypeComboBox->setEnabled(!anyTest && !comparing);
    ui->CTestTypeComboBox->setToolTip(
            comparing ? tr("Only tests of the same type can be compared.") : QString());
    ui->TestListTreeWidget->setEnabled(!anyTest);

    // Always available, connection or not.
    ui->PausePltBtn->setEnabled(true);
    ui->SavePltBtn->setEnabled(true);
    ui->CrosshairPltBtn->setEnabled(true);
}

QString MainWindow::runBlockedReason(bool conditionsValid, bool otherTestActive) const
{
    // In the order they would have to be dealt with.
    if (m_pendingStart)
        return tr("The test starts once the actuator is ready.");
    if (m_connecting)
        return tr("Connecting...");
    if (!m_connected) {
        // Not a block: Run Test offers to connect.
        return conditionsValid ? tr("Not connected: Run Test connects to the actuator first.")
                               : tr("Correct the conditions marked in red.");
    }
    if (m_currentNode < 0)
        return tr("No actuator found.");
    if (m_registerWriteBatch >= 0 || m_waitingForRestart)
        return tr("The actuator is busy.");
    if (otherTestActive)
        return tr("Another test is running.");
    if (testSaving())
        return tr("The previous test is still being saved.");
    if (!conditionsValid)
        return tr("Correct the conditions marked in red.");
    return QString();
}

void MainWindow::showStatusMessage(const QString &message)
{
    if (!m_statusMessageLabel)
        return;
    m_statusMessageLabel->setText(message);
    m_statusMessageTimer->start(kStatusMessageMs);
}

void MainWindow::closeEvent(QCloseEvent *event)
{
    // A running test is switched off first; the window closes once the test is idle
    // (is_on = false answered, when is_on is used), or when the wait runs out.
    const bool trajActive = m_trajSession->isActive();
    const bool freqActive = m_freqSession->isActive();
    const bool bwActive = m_bwSession->isActive();
    const bool getKtActive = m_getKtSession->isActive();
    const bool torqueDevActive = m_torqueDevSession->isActive();
    const bool perfRunning = m_perfSession->isActive();
    const bool automatedActive =
            trajActive || freqActive || bwActive || getKtActive || torqueDevActive || perfRunning;
    if ((m_liveSession->isActive() || automatedActive) && !m_closeWaitExpired) {
        if (!m_closePending) {
            if (trajActive
                && QMessageBox::question(this, tr("Trajectory Response"),
                                         tr("A Trajectory Response test is running. Stop it "
                                            "and close the program? The data collected so "
                                            "far will be discarded."))
                        != QMessageBox::Yes) {
                event->ignore();
                return;
            }
            if (freqActive
                && QMessageBox::question(this, tr("Frequency Response"),
                                         tr("A Frequency Response test is running. Stop it "
                                            "and close the program? The data collected so "
                                            "far will be discarded."))
                        != QMessageBox::Yes) {
                event->ignore();
                return;
            }
            if (bwActive
                && QMessageBox::question(this, tr("Bandwidth"),
                                         tr("A Bandwidth test is running. Stop it and close "
                                            "the program? The data collected so far will be "
                                            "discarded."))
                        != QMessageBox::Yes) {
                event->ignore();
                return;
            }
            if (getKtActive
                && QMessageBox::question(this, tr("Get k_t"),
                                         tr("A Get k_t test is running. Stop it and close the "
                                            "program? The data collected so far will be "
                                            "discarded."))
                        != QMessageBox::Yes) {
                event->ignore();
                return;
            }
            if (torqueDevActive
                && QMessageBox::question(this, tr("Torque Deviation"),
                                         tr("A Torque Deviation test is running. Stop it and "
                                            "close the program? The data collected so far will "
                                            "be discarded."))
                        != QMessageBox::Yes) {
                event->ignore();
                return;
            }
            if (perfRunning
                && QMessageBox::question(this, tr("Performance"),
                                         tr("A Performance test is running. Stop it and close "
                                            "the program? The data collected so far will be "
                                            "discarded."))
                        != QMessageBox::Yes) {
                event->ignore();
                return;
            }
            m_closePending = true;
            m_liveSession->stop();
            m_trajSession->stop();
            m_freqSession->stop();
            m_bwSession->stop();
            m_getKtSession->stop();
            m_torqueDevSession->stop();
            m_perfSession->stop();
            showStatusMessage(automatedActive ? tr("Stopping the test before closing...")
                                              : tr("Stopping Live Test before closing..."));
            QTimer::singleShot(automatedActive ? kTrajCloseWaitMs : kCloseWaitMs, this, [this] {
                m_closeWaitExpired = true;
                close();
            });
        }
        event->ignore();
        return;
    }

    // A finished run still being written is let through: its folder would be left
    // half written otherwise.
    m_trajSaveWatcher->waitForFinished();
    m_freqSaveWatcher->waitForFinished();
    m_bwSaveWatcher->waitForFinished();
    m_getKtSaveWatcher->waitForFinished();
    m_torqueDevSaveWatcher->waitForFinished();
    m_perfSaveWatcher->waitForFinished();
    saveSettings();
    // The link below closes with its signals blocked, so a session the wait above
    // gave up on is shut down here rather than through DriveLink::aboutToClose.
    m_liveSession->shutdown();
    m_trajSession->shutdown();
    m_freqSession->shutdown();
    m_bwSession->shutdown();
    m_getKtSession->shutdown();
    m_torqueDevSession->shutdown();
    m_perfSession->shutdown();
    // Nothing is shown for a link closed on the way out.
    {
        const QSignalBlocker blocker(m_link);
        m_link->closeLink();
    }
    {
        const QSignalBlocker blocker(m_benchLink);
        m_benchLink->close();
    }
    QMainWindow::closeEvent(event);
}
