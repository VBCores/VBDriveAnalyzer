#include "ui/preferences_dialog.h"

#include "ui_preferences_dialog.h"

#include "transport/can_interface_list.h"
#include "ui/config_manager.h"
#include "ui/language_manager.h"
#include "ui/spinbox_setup.h"

#include <QAbstractButton>
#include <QDialogButtonBox>
#include <QDir>
#include <QEvent>
#include <QFileDialog>
#include <QIcon>
#include <QPushButton>
#include <QSignalBlocker>
#include <QStyle>

namespace {

/// Selects the item whose data is `data`, or the first item when there is none.
void selectData(QComboBox *combo, const QVariant &data)
{
    const int index = combo->findData(data);
    combo->setCurrentIndex(index >= 0 ? index : 0);
}

/// Flag shown next to a language in LanguageComboBox; `language` is an effective code.
QIcon languageFlag(const QString &language)
{
    if (language == QLatin1String("ru_RU"))
        return QIcon(QStringLiteral(":/icons/flag_russia.png"));
    if (language == QLatin1String("zh_CN"))
        return QIcon(QStringLiteral(":/icons/flag_china.png"));
    return QIcon(QStringLiteral(":/icons/flag_uk.png"));
}

} // namespace

PreferencesDialog::PreferencesDialog(QWidget *parent)
    : QDialog(parent)
    , ui(new Ui::PreferencesDialog)
{
    ui->setupUi(this);
    // A dot decimal separator, as in the main window and in config.yaml.
    spinbox_setup::applyCLocale(this);

    // The language names are written in their own language and never translated;
    // only "System" follows the interface. "System" carries the flag of the language
    // it resolves to; the host locale does not change while the application runs.
    ui->LanguageComboBox->addItem(
        languageFlag(LanguageManager::effectiveLanguage(QStringLiteral("system"))),
        QString(), QStringLiteral("system"));
    ui->LanguageComboBox->addItem(languageFlag(QStringLiteral("en_US")),
                                  QStringLiteral("English"), QStringLiteral("en_US"));
    ui->LanguageComboBox->addItem(languageFlag(QStringLiteral("ru_RU")),
                                  QStringLiteral("Русский"), QStringLiteral("ru_RU"));
    ui->LanguageComboBox->addItem(languageFlag(QStringLiteral("zh_CN")),
                                  QStringLiteral("中文"), QStringLiteral("zh_CN"));

    ui->ThemeComboBox->setItemData(0, QStringLiteral("dark"));
    ui->ThemeComboBox->setItemData(1, QStringLiteral("light"));
    ui->AngleUnitComboBox->setItemData(0, QStringLiteral("radians"));
    ui->AngleUnitComboBox->setItemData(1, QStringLiteral("degrees"));

    // The default is resolved at runtime, so the empty field shows where it lands.
    ui->RecentTestsPathLineEdit->setPlaceholderText(QDir::toNativeSeparators(
            ConfigManager::resolveRecentTestsPath(StorageSettings{})));

    connect(ui->RefreshInterfacesPushButton, &QPushButton::clicked, this,
            &PreferencesDialog::refreshInterfaces);
    connect(ui->BrowseRecentTestsPushButton, &QPushButton::clicked, this,
            &PreferencesDialog::browseRecentTests);

    // The platform style decorates standard buttons with icons; keep them text-only.
    for (QAbstractButton *button : ui->ButtonBox->buttons())
        button->setIcon(QIcon());
    // A dynamic property set after the button was polished only reaches the
    // stylesheet on a repolish.
    QPushButton *ok = ui->ButtonBox->button(QDialogButtonBox::Ok);
    ok->setProperty("variant", "primary");
    ok->style()->unpolish(ok);
    ok->style()->polish(ok);

    connect(ui->ButtonBox, &QDialogButtonBox::accepted, this, [this] {
        applyChanges();
        accept();
    });
    connect(ui->ButtonBox, &QDialogButtonBox::rejected, this, &QDialog::reject);
    connect(ui->ButtonBox, &QDialogButtonBox::clicked, this, [this](QAbstractButton *button) {
        if (ui->ButtonBox->standardButton(button) == QDialogButtonBox::Apply)
            applyChanges();
    });

    retranslateDynamicTexts();
}

PreferencesDialog::~PreferencesDialog()
{
    delete ui;
}

void PreferencesDialog::setConfig(const AppConfig &config)
{
    m_config = config;

    const UiSettings &u = config.ui;
    selectData(ui->LanguageComboBox, LanguageManager::normalizeConfiguredLanguage(u.language));
    selectData(ui->ThemeComboBox, u.theme.toLower());
    ui->FontSizeSpinBox->setValue(u.font_size);
    selectData(ui->AngleUnitComboBox, u.angle_unit.toLower());
    ui->ResultDecimalsSpinBox->setValue(u.result_decimals);

    ui->PlotDrawRateSpinBox->setValue(u.plot_draw_rate_hz);
    ui->PlotTimeWindowSpinBox->setValue(u.plot_time_window_s);
    ui->PlotBufferSpinBox->setValue(u.plot_buffer_s);
    ui->PlotLineWidthSpinBox->setValue(u.plot_line_width);
    ui->PlotFontSizeSpinBox->setValue(u.plot_font_size);
    const int formatIndex = ui->SaveFormatComboBox->findText(u.save_format.toUpper());
    ui->SaveFormatComboBox->setCurrentIndex(qMax(0, formatIndex));
    const int dpiIndex = ui->SaveDpiComboBox->findText(QString::number(u.save_dpi));
    ui->SaveDpiComboBox->setCurrentIndex(qMax(0, dpiIndex));

    const CanSettings &can = config.can;
    // Emptied first, so the refresh selects the configured interfaces rather than
    // whatever the combos showed before.
    ui->DriveInterfaceComboBox->clear();
    ui->BenchInterfaceComboBox->clear();
    refreshInterfaces();
    ui->LocalNodeIdSpinBox->setValue(can.local_node_id);
    ui->AutoConnectCheckBox->setChecked(can.auto_connect);
    ui->BenchNodeIdSpinBox->setValue(can.bench_node_id);
    ui->ExtTorqueSubjectSpinBox->setValue(can.ext_torque_subject_id);
    ui->ExtVelocitySubjectSpinBox->setValue(can.ext_velocity_subject_id);
    ui->BrakeSubjectSpinBox->setValue(can.brake_command_subject_id);
    ui->TorqueScaleSpinBox->setValue(config.bench.torque_scale);
    ui->VelocityScaleSpinBox->setValue(config.bench.velocity_scale);
    ui->TorqueLimitSpinBox->setValue(config.bench.torque_limit);
    ui->BrakeOffsetSpinBox->setValue(config.bench.brake_offset);
    ui->BrakeDivisorSpinBox->setValue(config.bench.brake_divisor);
    ui->MaxBrakeCurrentSpinBox->setValue(config.bench.max_brake_current);

    ui->RecentTestsPathLineEdit->setText(QDir::toNativeSeparators(config.storage.recent_tests_path));
    ui->ConfirmDeleteCheckBox->setChecked(config.storage.confirm_delete);
    ui->LogRateSpinBox->setValue(config.storage.log_rate_hz);

    ui->MaxStatorTempSpinBox->setValue(config.safety.max_stator_temp_c);
    ui->MaxMcuTempSpinBox->setValue(config.safety.max_mcu_temp_c);
    ui->LongTestWarningSpinBox->setValue(config.safety.long_test_warning_minutes);
    ui->StallMaxCurrentSpinBox->setValue(config.safety.stall_max_current);
    ui->StallStepsSpinBox->setValue(config.safety.stall_steps);
    ui->StallHoldTimeSpinBox->setValue(config.safety.stall_hold_time_s);
    ui->StallPositionToleranceSpinBox->setValue(config.safety.stall_position_tolerance);
    ui->UseIsOnCheckBox->setChecked(config.safety.use_is_on);

    retranslateDynamicTexts();
}

void PreferencesDialog::setConnectionLocked(bool locked)
{
    m_connectionLocked = locked;
    // The testbench ports are subscribed when the link opens, so they too wait for
    // the next connection; the scale factors apply at once.
    for (QWidget *widget : {static_cast<QWidget *>(ui->DriveInterfaceComboBox),
                            static_cast<QWidget *>(ui->BenchInterfaceComboBox),
                            static_cast<QWidget *>(ui->RefreshInterfacesPushButton),
                            static_cast<QWidget *>(ui->LocalNodeIdSpinBox),
                            static_cast<QWidget *>(ui->BenchNodeIdSpinBox),
                            static_cast<QWidget *>(ui->ExtTorqueSubjectSpinBox),
                            static_cast<QWidget *>(ui->ExtVelocitySubjectSpinBox),
                            static_cast<QWidget *>(ui->BrakeSubjectSpinBox)}) {
        widget->setEnabled(!locked);
    }
    retranslateDynamicTexts();
}

void PreferencesDialog::showConnectionTab()
{
    ui->PreferencesTabWidget->setCurrentWidget(ui->ConnectionTab);
}

void PreferencesDialog::applyChanges()
{
    // Every editor is range-constrained by the widget itself, so there is nothing to
    // reject here.
    UiSettings &u = m_config.ui;
    u.language = ui->LanguageComboBox->currentData().toString();
    u.theme = ui->ThemeComboBox->currentData().toString();
    u.font_size = ui->FontSizeSpinBox->value();
    u.angle_unit = ui->AngleUnitComboBox->currentData().toString();
    u.result_decimals = ui->ResultDecimalsSpinBox->value();

    u.plot_draw_rate_hz = ui->PlotDrawRateSpinBox->value();
    u.plot_time_window_s = ui->PlotTimeWindowSpinBox->value();
    u.plot_buffer_s = ui->PlotBufferSpinBox->value();
    u.plot_line_width = ui->PlotLineWidthSpinBox->value();
    u.plot_font_size = ui->PlotFontSizeSpinBox->value();
    u.save_format = ui->SaveFormatComboBox->currentText();
    u.save_dpi = ui->SaveDpiComboBox->currentText().toInt();

    CanSettings &can = m_config.can;
    if (!m_connectionLocked) {
        can.drive_interface = ui->DriveInterfaceComboBox->currentData().toString();
        can.bench_interface = ui->BenchInterfaceComboBox->currentData().toString();
        can.local_node_id = ui->LocalNodeIdSpinBox->value();
    }
    can.auto_connect = ui->AutoConnectCheckBox->isChecked();
    if (!m_connectionLocked) {
        can.bench_node_id = ui->BenchNodeIdSpinBox->value();
        can.ext_torque_subject_id = ui->ExtTorqueSubjectSpinBox->value();
        can.ext_velocity_subject_id = ui->ExtVelocitySubjectSpinBox->value();
        can.brake_command_subject_id = ui->BrakeSubjectSpinBox->value();
    }
    m_config.bench.torque_scale = ui->TorqueScaleSpinBox->value();
    m_config.bench.velocity_scale = ui->VelocityScaleSpinBox->value();
    m_config.bench.torque_limit = ui->TorqueLimitSpinBox->value();
    m_config.bench.brake_offset = ui->BrakeOffsetSpinBox->value();
    m_config.bench.brake_divisor = ui->BrakeDivisorSpinBox->value();
    m_config.bench.max_brake_current = ui->MaxBrakeCurrentSpinBox->value();

    m_config.storage.recent_tests_path =
            QDir::fromNativeSeparators(ui->RecentTestsPathLineEdit->text().trimmed());
    m_config.storage.confirm_delete = ui->ConfirmDeleteCheckBox->isChecked();
    m_config.storage.log_rate_hz = ui->LogRateSpinBox->value();

    m_config.safety.max_stator_temp_c = ui->MaxStatorTempSpinBox->value();
    m_config.safety.max_mcu_temp_c = ui->MaxMcuTempSpinBox->value();
    m_config.safety.long_test_warning_minutes = ui->LongTestWarningSpinBox->value();
    m_config.safety.stall_max_current = ui->StallMaxCurrentSpinBox->value();
    m_config.safety.stall_steps = ui->StallStepsSpinBox->value();
    m_config.safety.stall_hold_time_s = ui->StallHoldTimeSpinBox->value();
    m_config.safety.stall_position_tolerance = ui->StallPositionToleranceSpinBox->value();
    m_config.safety.use_is_on = ui->UseIsOnCheckBox->isChecked();

    emit configApplied(m_config);
}

void PreferencesDialog::refreshInterfaces()
{
    // What is on screen wins over the stored value, so a refresh keeps an unapplied
    // choice.
    const auto current = [](QComboBox *combo, const QString &stored) {
        return combo->count() > 0 ? combo->currentData().toString() : stored;
    };
    const QString drive = current(ui->DriveInterfaceComboBox, m_config.can.drive_interface);
    const QString bench = current(ui->BenchInterfaceComboBox, m_config.can.bench_interface);
    fillInterfaceCombo(ui->DriveInterfaceComboBox, drive);
    fillInterfaceCombo(ui->BenchInterfaceComboBox, bench);
}

void PreferencesDialog::fillInterfaceCombo(QComboBox *combo, const QString &selected)
{
    const QSignalBlocker blocker(combo);
    combo->clear();
    combo->addItem(tr("Not selected"), QString());

    bool found = selected.isEmpty();
    for (const CanInterfaceInfo &info : CanInterfaceList::available()) {
        // Cyphal runs over CAN FD only, so a classic-CAN interface is not offered at
        // all. A down FD interface is listed, marked, so the user sees it exists.
        if (!info.canFd)
            continue;
        combo->addItem(info.up ? info.name : tr("%1 (down)").arg(info.name), info.name);
        if (!info.up)
            combo->setItemData(combo->count() - 1, info.problem(), Qt::ToolTipRole);
        if (info.name == selected)
            found = true;
    }
    // A configured interface that is not plugged in right now stays selectable, so
    // opening and closing the dialog never loses it.
    if (!found) {
        combo->addItem(tr("%1 (not found)").arg(selected), selected);
        combo->setItemData(combo->count() - 1,
                           tr("This interface is not present in the system right now."),
                           Qt::ToolTipRole);
    }
    selectData(combo, selected);
}

void PreferencesDialog::browseRecentTests()
{
    QString start = ui->RecentTestsPathLineEdit->text().trimmed();
    if (start.isEmpty())
        start = ui->RecentTestsPathLineEdit->placeholderText();
    const QString dir = QFileDialog::getExistingDirectory(this, tr("Select the recent_tests folder"),
                                                          start);
    if (!dir.isEmpty())
        ui->RecentTestsPathLineEdit->setText(QDir::toNativeSeparators(dir));
}

void PreferencesDialog::retranslateDynamicTexts()
{
    ui->LanguageComboBox->setItemText(0, tr("System"));

    const QString lockTip = m_connectionLocked ? tr("Disconnect to change.") : QString();
    ui->DriveInterfaceComboBox->setToolTip(lockTip);
    ui->BenchInterfaceComboBox->setToolTip(lockTip);
    for (QWidget *widget : {static_cast<QWidget *>(ui->BenchNodeIdSpinBox),
                            static_cast<QWidget *>(ui->ExtTorqueSubjectSpinBox),
                            static_cast<QWidget *>(ui->ExtVelocitySubjectSpinBox),
                            static_cast<QWidget *>(ui->BrakeSubjectSpinBox)}) {
        widget->setToolTip(lockTip);
    }
    ui->LocalNodeIdSpinBox->setToolTip(
            m_connectionLocked
                    ? lockTip
                    : tr("Node ID this application announces on the CAN bus. It must not "
                         "collide with any device."));

    const CanSettings &can = m_config.can;
    ui->LastConnectionLabel->setText(
            can.drive_interface.isEmpty()
                    ? tr("No CAN interface has been used yet.")
                    : (can.last_node_id > 0
                               ? tr("Last used: %1, node ID %2.")
                                         .arg(can.drive_interface)
                                         .arg(can.last_node_id)
                               : tr("Last used: %1.").arg(can.drive_interface)));

    // The "(down)" and "(not found)" markers are built from tr() strings as well.
    refreshInterfaces();
}

void PreferencesDialog::changeEvent(QEvent *event)
{
    QDialog::changeEvent(event);
    if (event->type() == QEvent::LanguageChange) {
        ui->retranslateUi(this);
        retranslateDynamicTexts();
    }
}
