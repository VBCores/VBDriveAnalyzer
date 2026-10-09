#include "mainwindow.h"

#include "app_types.h"
#include "control/freq_response.h"
#include "control/trajectory.h"
#include "core/register_value.h"
#include "transport/drive_link.h"
#include "ui/config_manager.h"
#include "ui/translation_controller.h"
#include "version.h"

#include <QApplication>
#include <QIcon>

int main(int argc, char *argv[])
{
    QApplication app(argc, argv);

    // Set before anything reads QStandardPaths::AppConfigLocation: the config path
    // is derived from these two names.
    app.setOrganizationName(QStringLiteral("Voltbro"));
    app.setApplicationName(QStringLiteral("VBDriveAnalyzer"));
    app.setApplicationVersion(QStringLiteral(VBDRIVEANALYZER_VERSION));
    // Matches VBDriveAnalyzer.desktop: on Wayland (and GNOME's dock on X11) the taskbar
    // icon comes from that entry, so the app id has to be set for it to be found.
    app.setDesktopFileName(QStringLiteral("VBDriveAnalyzer"));
    app.setWindowIcon(QIcon(QStringLiteral(":/icons/icon2.png")));

    // These cross thread boundaries through queued connections.
    qRegisterMetaType<TelemetrySample>("TelemetrySample");
    qRegisterMetaType<TelemetryBatch>("TelemetryBatch");
    qRegisterMetaType<DeviceStatus>("DeviceStatus");
    qRegisterMetaType<BenchSample>("BenchSample");
    qRegisterMetaType<BenchBatch>("BenchBatch");
    qRegisterMetaType<RegisterValue>("RegisterValue");
    qRegisterMetaType<DriveProbe>("DriveProbe");
    qRegisterMetaType<TrajectoryOutput>("TrajectoryOutput");
    qRegisterMetaType<TrajectoryBatch>("TrajectoryBatch");
    qRegisterMetaType<FreqRespPoint>("FreqRespPoint");

    // The language is applied before MainWindow is built so that setupUi() already
    // produces translated strings.
    const AppConfig initialConfig =
            ConfigManager::loadConfig(ConfigManager::resolveConfigFilePath());
    TranslationController translationController(app);
    translationController.applyConfiguredLanguage(initialConfig.ui.language);

    MainWindow window(&translationController);
    window.show();
    return app.exec();
}
