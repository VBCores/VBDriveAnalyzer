#ifndef VBDA_UI_CONFIG_MANAGER_H
#define VBDA_UI_CONFIG_MANAGER_H

#include "app_types.h"

#include <QString>

/// Application settings stored as a nested YAML file: struct-level defaults, a load
/// that never fails hard, and a sanitising pass that replaces any out-of-range value
/// with its default.
///
/// The file is nested rather than flat because the settings span several unrelated
/// subsystems (interface, plots, CAN, testbench, safety, storage) plus the last
/// conditions of five test pages, and a flat namespace for all of that would collide.
class ConfigManager
{
public:
    enum class LoadStatus
    {
        Loaded,
        NotFoundDefaultsUsed,
        ParseFailedDefaultsUsed
    };

    static AppConfig defaultConfig();

    static AppConfig loadConfig(const QString &path,
                                QString *message = nullptr,
                                LoadStatus *status = nullptr);

    static bool saveConfig(const QString &path, const AppConfig &config,
                           QString *error = nullptr);

    static QString loadStatusMessage(LoadStatus status);

    /// Path of the user's config. Honours the VBDRIVEANALYZER_CONFIG environment
    /// variable, then the per-user config location.
    static QString resolveConfigFilePath();

    /// Root of the stored tests. An empty setting resolves to the source tree's
    /// recent_tests in a development build, otherwise to the per-user data location.
    static QString resolveRecentTestsPath(const StorageSettings &storage);

    /// Canonical subfolder name of a test type. Part of the on-disk format, never
    /// translated.
    static QString subfolderForTestType(TestType type);

private:
    static void sanitize(AppConfig *config);
};

#endif // VBDA_UI_CONFIG_MANAGER_H
