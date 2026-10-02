#ifndef VBDA_UI_PREFERENCES_DIALOG_H
#define VBDA_UI_PREFERENCES_DIALOG_H

#include "app_types.h"

#include <QDialog>

QT_BEGIN_NAMESPACE
namespace Ui {
class PreferencesDialog;
}
class QComboBox;
QT_END_NAMESPACE

/// The application settings window, modelled on VBDriveWizard's.
///
/// The dialog never writes the settings file and never applies anything itself: it
/// reports every Apply and OK through configApplied(), and MainWindow applies and
/// saves. That keeps the rollback on Cancel in one place - MainWindow re-applies the
/// configuration it had when the dialog opened.
class PreferencesDialog : public QDialog
{
    Q_OBJECT

public:
    explicit PreferencesDialog(QWidget *parent = nullptr);
    ~PreferencesDialog() override;

    void setConfig(const AppConfig &config);
    AppConfig config() const { return m_config; }

    /// While a CAN link is open, the interfaces and the local node id cannot change
    /// under it; they are shown but locked.
    void setConnectionLocked(bool locked);
    void showConnectionTab();

signals:
    void configApplied(const AppConfig &config);

protected:
    void changeEvent(QEvent *event) override;

private:
    void applyChanges();
    /// Fills both interface combos from the system, keeping the configured choices
    /// even when that interface is currently absent.
    void refreshInterfaces();
    void fillInterfaceCombo(QComboBox *combo, const QString &selected);
    void browseRecentTests();
    /// Texts set from code, which retranslateUi() does not reach.
    void retranslateDynamicTexts();

    Ui::PreferencesDialog *ui;
    AppConfig m_config;
    bool m_connectionLocked = false;
};

#endif // VBDA_UI_PREFERENCES_DIALOG_H
