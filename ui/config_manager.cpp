#include "ui/config_manager.h"

#include "ui/language_manager.h"

#include <QCoreApplication>
#include <QDir>
#include <QFileInfo>
#include <QSaveFile>
#include <QStandardPaths>
#include <QTextStream>

#include <yaml-cpp/yaml.h>

#include <cmath>

namespace {

constexpr auto kConfigFileName = "config.yaml";

/// Every reader takes the section node rather than the document root, so a missing
/// or malformed section degrades to defaults instead of aborting the whole load.

int readInt(const YAML::Node &node, const char *key, int fallback)
{
    if (!node || !node.IsMap() || !node[key])
        return fallback;
    try {
        return node[key].as<int>();
    } catch (const YAML::Exception &) {
        return fallback;
    }
}

double readDouble(const YAML::Node &node, const char *key, double fallback)
{
    if (!node || !node.IsMap() || !node[key])
        return fallback;
    try {
        return node[key].as<double>();
    } catch (const YAML::Exception &) {
        return fallback;
    }
}

bool readBool(const YAML::Node &node, const char *key, bool fallback)
{
    if (!node || !node.IsMap() || !node[key])
        return fallback;
    try {
        return node[key].as<bool>();
    } catch (const YAML::Exception &) {
        return fallback;
    }
}

QString readString(const YAML::Node &node, const char *key, const QString &fallback)
{
    if (!node || !node.IsMap() || !node[key])
        return fallback;
    try {
        return QString::fromStdString(node[key].as<std::string>());
    } catch (const YAML::Exception &) {
        return fallback;
    }
}

/// Clamps to the default rather than to the nearest bound: a value outside the range
/// means the file was hand-edited wrongly, and the default is the safer guess.
template <typename T>
void clampToDefault(T &value, T low, T high, T fallback)
{
    if (value < low || value > high)
        value = fallback;
}

void sanitizeUi(UiSettings &ui, const UiSettings &defaults)
{
    ui.language = LanguageManager::normalizeConfiguredLanguage(ui.language);

    if (ui.theme.compare(QLatin1String("dark"), Qt::CaseInsensitive) != 0
        && ui.theme.compare(QLatin1String("light"), Qt::CaseInsensitive) != 0) {
        ui.theme = defaults.theme;
    }
    ui.theme = ui.theme.toLower();

    if (ui.angle_unit.compare(QLatin1String("radians"), Qt::CaseInsensitive) != 0
        && ui.angle_unit.compare(QLatin1String("degrees"), Qt::CaseInsensitive) != 0) {
        ui.angle_unit = defaults.angle_unit;
    }
    ui.angle_unit = ui.angle_unit.toLower();

    clampToDefault(ui.font_size, 6, 48, defaults.font_size);
    clampToDefault(ui.result_decimals, 0, 6, defaults.result_decimals);
    clampToDefault(ui.plot_draw_rate_hz, 1, 144, defaults.plot_draw_rate_hz);
    clampToDefault(ui.plot_line_width, 1, 10, defaults.plot_line_width);
    clampToDefault(ui.plot_font_size, 6, 48, defaults.plot_font_size);
    if (!std::isfinite(ui.plot_buffer_s) || ui.plot_buffer_s < 1.0 || ui.plot_buffer_s > 3600.0)
        ui.plot_buffer_s = defaults.plot_buffer_s;

    if (!std::isfinite(ui.plot_time_window_s) || ui.plot_time_window_s <= 0.0
        || ui.plot_time_window_s > 3600.0) {
        ui.plot_time_window_s = defaults.plot_time_window_s;
    }

    static const QStringList formats = {QStringLiteral("PNG"), QStringLiteral("JPG"),
                                        QStringLiteral("SVG"), QStringLiteral("CSV")};
    ui.save_format = ui.save_format.toUpper();
    if (!formats.contains(ui.save_format))
        ui.save_format = defaults.save_format;

    static const QVector<int> dpis = {72, 96, 150, 300, 600};
    if (!dpis.contains(ui.save_dpi))
        ui.save_dpi = defaults.save_dpi;
}

void sanitizeConditions(LastConditions &c, const LastConditions &d)
{
    // Only the values that would break a spin box or a page are corrected here; the
    // full precondition check happens when the user presses Run Test.
    clampToDefault(c.traj_resp.ref_value, 1, 4, d.traj_resp.ref_value);
    clampToDefault(c.freq_resp.ref_value, 1, 4, d.freq_resp.ref_value);
    // Bandwidth has no torque reference: there are no gains to sweep in it.
    clampToDefault(c.bandwidth.ref_value, 1, 3, d.bandwidth.ref_value);
    clampToDefault(c.traj_resp.traj_form, 1, 3, d.traj_resp.traj_form);
    clampToDefault(c.traj_resp.n_periods, 1, 100, d.traj_resp.n_periods);
    clampToDefault(c.live_test.traj_form, 0, 3, d.live_test.traj_form);
    clampToDefault(c.live_test.plot_signal, 0, static_cast<int>(PlotSignal::BusVoltage),
                   d.live_test.plot_signal);
}

/// Bundled config shipped with the build, used to seed the user's copy.
QString bundledConfigPath()
{
    const QStringList candidates = {
        QCoreApplication::applicationDirPath() + QStringLiteral("/") + kConfigFileName,
#ifdef VBDRIVEANALYZER_SOURCE_DIR
        QStringLiteral(VBDRIVEANALYZER_SOURCE_DIR) + QStringLiteral("/") + kConfigFileName,
#endif
    };
    QString newest;
    QDateTime newestTime;
    for (const QString &path : candidates) {
        const QFileInfo info(path);
        if (!info.exists())
            continue;
        if (newest.isEmpty() || info.lastModified() > newestTime) {
            newest = info.absoluteFilePath();
            newestTime = info.lastModified();
        }
    }
    return newest;
}

} // namespace

AppConfig ConfigManager::defaultConfig()
{
    return AppConfig{};
}

void ConfigManager::sanitize(AppConfig *config)
{
    const AppConfig defaults = defaultConfig();

    sanitizeUi(config->ui, defaults.ui);

    CanSettings &can = config->can;
    // Cyphal node ids are 7 bit; 0 is the anonymous id and cannot address a device.
    clampToDefault(can.local_node_id, 1, 126, defaults.can.local_node_id);
    clampToDefault(can.bench_node_id, 1, 126, defaults.can.bench_node_id);
    clampToDefault(can.ext_torque_subject_id, 0, 8191, defaults.can.ext_torque_subject_id);
    clampToDefault(can.ext_velocity_subject_id, 0, 8191, defaults.can.ext_velocity_subject_id);
    clampToDefault(can.brake_command_subject_id, 0, 8191, defaults.can.brake_command_subject_id);
    if (can.last_node_id < 0 || can.last_node_id > 126)
        can.last_node_id = defaults.can.last_node_id;

    BenchSettings &bench = config->bench;
    if (!std::isfinite(bench.torque_scale) || bench.torque_scale == 0.0)
        bench.torque_scale = defaults.bench.torque_scale;
    if (!std::isfinite(bench.velocity_scale) || bench.velocity_scale == 0.0)
        bench.velocity_scale = defaults.bench.velocity_scale;
    if (!std::isfinite(bench.torque_limit) || bench.torque_limit <= 0.0)
        bench.torque_limit = defaults.bench.torque_limit;
    if (!std::isfinite(bench.brake_offset))
        bench.brake_offset = defaults.bench.brake_offset;
    // Zero cannot be divided by, and a negative divisor would turn the current around.
    if (!std::isfinite(bench.brake_divisor) || bench.brake_divisor <= 0.0)
        bench.brake_divisor = defaults.bench.brake_divisor;
    if (!std::isfinite(bench.max_brake_current))
        bench.max_brake_current = defaults.bench.max_brake_current;
    clampToDefault(bench.max_brake_current, 0.01, 10.0, defaults.bench.max_brake_current);

    SafetySettings &safety = config->safety;
    clampToDefault(safety.max_stator_temp_c, 0.0, 250.0, defaults.safety.max_stator_temp_c);
    clampToDefault(safety.max_mcu_temp_c, 0.0, 250.0, defaults.safety.max_mcu_temp_c);
    clampToDefault(safety.long_test_warning_minutes, 1, 1440,
                   defaults.safety.long_test_warning_minutes);
    clampToDefault(safety.stall_max_current, 0.1, 100.0, defaults.safety.stall_max_current);
    clampToDefault(safety.stall_steps, 1, 100, defaults.safety.stall_steps);
    clampToDefault(safety.stall_hold_time_s, 0.2, 10.0, defaults.safety.stall_hold_time_s);
    clampToDefault(safety.stall_position_tolerance, 0.01, 6.3,
                   defaults.safety.stall_position_tolerance);

    StorageSettings &storage = config->storage;
    clampToDefault(storage.log_rate_hz, 1, 1000, defaults.storage.log_rate_hz);

    WindowSettings &window = config->window;
    clampToDefault(window.width, 640, 16384, defaults.window.width);
    clampToDefault(window.height, 480, 16384, defaults.window.height);

    sanitizeConditions(config->last_conditions, defaults.last_conditions);
}

AppConfig ConfigManager::loadConfig(const QString &path, QString *message, LoadStatus *status)
{
    AppConfig config = defaultConfig();
    LoadStatus result = LoadStatus::Loaded;

    if (!QFileInfo::exists(path)) {
        result = LoadStatus::NotFoundDefaultsUsed;
    } else {
        try {
            const YAML::Node root = YAML::LoadFile(path.toStdString());
            if (!root.IsMap()) {
                result = LoadStatus::ParseFailedDefaultsUsed;
            } else {
                UiSettings &ui = config.ui;
                const YAML::Node uiNode = root["ui"];
                ui.language = readString(uiNode, "language", ui.language);
                ui.theme = readString(uiNode, "theme", ui.theme);
                ui.font_size = readInt(uiNode, "font_size", ui.font_size);
                ui.angle_unit = readString(uiNode, "angle_unit", ui.angle_unit);
                ui.result_decimals = readInt(uiNode, "result_decimals", ui.result_decimals);
                ui.plot_draw_rate_hz = readInt(uiNode, "plot_draw_rate_hz", ui.plot_draw_rate_hz);
                ui.plot_time_window_s =
                        readDouble(uiNode, "plot_time_window_s", ui.plot_time_window_s);
                ui.plot_line_width = readInt(uiNode, "plot_line_width", ui.plot_line_width);
                ui.plot_font_size = readInt(uiNode, "plot_font_size", ui.plot_font_size);
                ui.plot_buffer_s = readDouble(uiNode, "plot_buffer_s", ui.plot_buffer_s);
                ui.save_format = readString(uiNode, "save_format", ui.save_format);
                ui.save_dpi = readInt(uiNode, "save_dpi", ui.save_dpi);

                CanSettings &can = config.can;
                const YAML::Node canNode = root["can"];
                can.drive_interface = readString(canNode, "drive_interface", can.drive_interface);
                can.bench_interface = readString(canNode, "bench_interface", can.bench_interface);
                can.local_node_id = readInt(canNode, "local_node_id", can.local_node_id);
                can.bench_node_id = readInt(canNode, "bench_node_id", can.bench_node_id);
                can.ext_torque_subject_id =
                        readInt(canNode, "ext_torque_subject_id", can.ext_torque_subject_id);
                can.ext_velocity_subject_id =
                        readInt(canNode, "ext_velocity_subject_id", can.ext_velocity_subject_id);
                can.brake_command_subject_id =
                        readInt(canNode, "brake_command_subject_id", can.brake_command_subject_id);
                can.last_node_id = readInt(canNode, "last_node_id", can.last_node_id);
                can.auto_connect = readBool(canNode, "auto_connect", can.auto_connect);

                BenchSettings &bench = config.bench;
                const YAML::Node benchNode = root["bench"];
                bench.torque_scale = readDouble(benchNode, "torque_scale", bench.torque_scale);
                bench.velocity_scale =
                        readDouble(benchNode, "velocity_scale", bench.velocity_scale);
                bench.torque_limit = readDouble(benchNode, "torque_limit", bench.torque_limit);
                bench.brake_offset = readDouble(benchNode, "brake_offset", bench.brake_offset);
                bench.brake_divisor =
                        readDouble(benchNode, "brake_divisor", bench.brake_divisor);
                bench.max_brake_current =
                        readDouble(benchNode, "max_brake_current", bench.max_brake_current);

                SafetySettings &safety = config.safety;
                const YAML::Node safetyNode = root["safety"];
                safety.max_stator_temp_c =
                        readDouble(safetyNode, "max_stator_temp_c", safety.max_stator_temp_c);
                safety.max_mcu_temp_c =
                        readDouble(safetyNode, "max_mcu_temp_c", safety.max_mcu_temp_c);
                safety.long_test_warning_minutes = readInt(
                        safetyNode, "long_test_warning_minutes", safety.long_test_warning_minutes);
                safety.stall_max_current =
                        readDouble(safetyNode, "stall_max_current", safety.stall_max_current);
                safety.stall_steps = readInt(safetyNode, "stall_steps", safety.stall_steps);
                safety.stall_hold_time_s =
                        readDouble(safetyNode, "stall_hold_time_s", safety.stall_hold_time_s);
                safety.stall_position_tolerance = readDouble(
                        safetyNode, "stall_position_tolerance", safety.stall_position_tolerance);
                safety.use_is_on = readBool(safetyNode, "use_is_on", safety.use_is_on);

                StorageSettings &storage = config.storage;
                const YAML::Node storageNode = root["storage"];
                storage.recent_tests_path =
                        readString(storageNode, "recent_tests_path", storage.recent_tests_path);
                storage.confirm_delete =
                        readBool(storageNode, "confirm_delete", storage.confirm_delete);
                storage.log_rate_hz = readInt(storageNode, "log_rate_hz", storage.log_rate_hz);

                WindowSettings &window = config.window;
                const YAML::Node windowNode = root["window"];
                window.x = readInt(windowNode, "x", window.x);
                window.y = readInt(windowNode, "y", window.y);
                window.width = readInt(windowNode, "width", window.width);
                window.height = readInt(windowNode, "height", window.height);
                window.maximized = readBool(windowNode, "maximized", window.maximized);

                const YAML::Node condNode = root["last_conditions"];
                LastConditions &c = config.last_conditions;

                const YAML::Node ktNode = condNode ? condNode["get_kt"] : YAML::Node();
                c.get_kt.first_current =
                        readDouble(ktNode, "first_current", c.get_kt.first_current);
                c.get_kt.last_current = readDouble(ktNode, "last_current", c.get_kt.last_current);
                c.get_kt.step_current = readDouble(ktNode, "step_current", c.get_kt.step_current);

                const YAML::Node devNode = condNode ? condNode["torque_deviation"] : YAML::Node();
                TorqueDeviationConditions &dev = c.torque_deviation;
                dev.first_torque = readDouble(devNode, "first_torque", dev.first_torque);
                dev.last_torque = readDouble(devNode, "last_torque", dev.last_torque);
                dev.step_torque = readDouble(devNode, "step_torque", dev.step_torque);

                const YAML::Node perfNode = condNode ? condNode["performance"] : YAML::Node();
                c.performance.first_brake_current = readDouble(
                        perfNode, "first_brake_current", c.performance.first_brake_current);
                c.performance.last_brake_current = readDouble(
                        perfNode, "last_brake_current", c.performance.last_brake_current);
                c.performance.step_brake_current = readDouble(
                        perfNode, "step_brake_current", c.performance.step_brake_current);
                c.performance.ref_velocity =
                        readDouble(perfNode, "ref_velocity", c.performance.ref_velocity);
                c.performance.kd = readDouble(perfNode, "kd", c.performance.kd);
                c.performance.stage_no_load =
                        readBool(perfNode, "stage_no_load", c.performance.stage_no_load);
                c.performance.stage_loaded =
                        readBool(perfNode, "stage_loaded", c.performance.stage_loaded);
                c.performance.stage_stall =
                        readBool(perfNode, "stage_stall", c.performance.stage_stall);

                const YAML::Node bwNode = condNode ? condNode["bandwidth"] : YAML::Node();
                c.bandwidth.ref_value = readInt(bwNode, "ref_value", c.bandwidth.ref_value);
                c.bandwidth.amplitude = readDouble(bwNode, "amplitude", c.bandwidth.amplitude);
                c.bandwidth.first_freq = readDouble(bwNode, "first_freq", c.bandwidth.first_freq);
                c.bandwidth.last_freq = readDouble(bwNode, "last_freq", c.bandwidth.last_freq);
                c.bandwidth.step_freq = readDouble(bwNode, "step_freq", c.bandwidth.step_freq);
                c.bandwidth.first_kp = readDouble(bwNode, "first_kp", c.bandwidth.first_kp);
                c.bandwidth.last_kp = readDouble(bwNode, "last_kp", c.bandwidth.last_kp);
                c.bandwidth.step_kp = readDouble(bwNode, "step_kp", c.bandwidth.step_kp);
                c.bandwidth.first_kd = readDouble(bwNode, "first_kd", c.bandwidth.first_kd);
                c.bandwidth.last_kd = readDouble(bwNode, "last_kd", c.bandwidth.last_kd);
                c.bandwidth.step_kd = readDouble(bwNode, "step_kd", c.bandwidth.step_kd);

                const YAML::Node frNode = condNode ? condNode["freq_resp"] : YAML::Node();
                c.freq_resp.ref_value = readInt(frNode, "ref_value", c.freq_resp.ref_value);
                c.freq_resp.amplitude = readDouble(frNode, "amplitude", c.freq_resp.amplitude);
                c.freq_resp.first_freq = readDouble(frNode, "first_freq", c.freq_resp.first_freq);
                c.freq_resp.last_freq = readDouble(frNode, "last_freq", c.freq_resp.last_freq);
                c.freq_resp.step_freq = readDouble(frNode, "step_freq", c.freq_resp.step_freq);
                c.freq_resp.kp = readDouble(frNode, "kp", c.freq_resp.kp);
                c.freq_resp.kd = readDouble(frNode, "kd", c.freq_resp.kd);

                const YAML::Node trNode = condNode ? condNode["traj_resp"] : YAML::Node();
                c.traj_resp.ref_value = readInt(trNode, "ref_value", c.traj_resp.ref_value);
                c.traj_resp.traj_form = readInt(trNode, "traj_form", c.traj_resp.traj_form);
                c.traj_resp.amplitude = readDouble(trNode, "amplitude", c.traj_resp.amplitude);
                c.traj_resp.frequency = readDouble(trNode, "frequency", c.traj_resp.frequency);
                c.traj_resp.n_periods = readInt(trNode, "n_periods", c.traj_resp.n_periods);
                c.traj_resp.kp = readDouble(trNode, "kp", c.traj_resp.kp);
                c.traj_resp.kd = readDouble(trNode, "kd", c.traj_resp.kd);
                c.traj_resp.kt = readDouble(trNode, "kt", c.traj_resp.kt);
                c.traj_resp.i_kp = readDouble(trNode, "i_kp", c.traj_resp.i_kp);
                c.traj_resp.i_ki = readDouble(trNode, "i_ki", c.traj_resp.i_ki);
                c.traj_resp.i_kd = readDouble(trNode, "i_kd", c.traj_resp.i_kd);
                c.traj_resp.registers_expanded =
                        readBool(trNode, "registers_expanded", c.traj_resp.registers_expanded);

                const YAML::Node liveNode = condNode ? condNode["live_test"] : YAML::Node();
                c.live_test.traj_form = readInt(liveNode, "traj_form", c.live_test.traj_form);
                c.live_test.kp = readDouble(liveNode, "kp", c.live_test.kp);
                c.live_test.kd = readDouble(liveNode, "kd", c.live_test.kd);
                c.live_test.frequency = readDouble(liveNode, "frequency", c.live_test.frequency);
                c.live_test.plot_signal =
                        readInt(liveNode, "plot_signal", c.live_test.plot_signal);
            }
        } catch (const YAML::Exception &) {
            config = defaultConfig();
            result = LoadStatus::ParseFailedDefaultsUsed;
        }
    }

    sanitize(&config);
    if (status)
        *status = result;
    if (message)
        *message = loadStatusMessage(result);
    return config;
}

bool ConfigManager::saveConfig(const QString &path, const AppConfig &config, QString *error)
{
    QDir().mkpath(QFileInfo(path).absolutePath());

    QSaveFile file(path);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Text)) {
        if (error) {
            *error = QCoreApplication::translate("ConfigManager", "Cannot write %1: %2")
                             .arg(QDir::toNativeSeparators(path), file.errorString());
        }
        return false;
    }

    QTextStream out(&file);
    out.setEncoding(QStringConverter::Utf8);
    // A Russian or Chinese locale would otherwise write "10,0", which yaml-cpp reads
    // back as a string.
    out.setLocale(QLocale::c());
    out.setRealNumberNotation(QTextStream::FixedNotation);
    out.setRealNumberPrecision(6);

    const UiSettings &ui = config.ui;
    const CanSettings &can = config.can;
    const BenchSettings &bench = config.bench;
    const SafetySettings &safety = config.safety;
    const StorageSettings &storage = config.storage;
    const WindowSettings &window = config.window;
    const LastConditions &c = config.last_conditions;

    out << "# VBDriveAnalyzer application settings.\n"
        << "\nui:\n"
        << "  language: " << ui.language << '\n'
        << "  theme: " << ui.theme << '\n'
        << "  font_size: " << ui.font_size << '\n'
        << "  angle_unit: " << ui.angle_unit << '\n'
        << "  result_decimals: " << ui.result_decimals << '\n'
        << "  plot_draw_rate_hz: " << ui.plot_draw_rate_hz << '\n'
        << "  plot_time_window_s: " << ui.plot_time_window_s << '\n'
        << "  plot_line_width: " << ui.plot_line_width << '\n'
        << "  plot_font_size: " << ui.plot_font_size << '\n'
        << "  plot_buffer_s: " << ui.plot_buffer_s << '\n'
        << "  save_format: " << ui.save_format << '\n'
        << "  save_dpi: " << ui.save_dpi << '\n';

    out << "\n# CAN FD / Cyphal addressing. Node ids are 1..126.\n"
        << "can:\n"
        << "  drive_interface: \"" << can.drive_interface << "\"\n"
        << "  bench_interface: \"" << can.bench_interface << "\"\n"
        << "  local_node_id: " << can.local_node_id << '\n'
        << "  bench_node_id: " << can.bench_node_id << '\n'
        << "  ext_torque_subject_id: " << can.ext_torque_subject_id << '\n'
        << "  ext_velocity_subject_id: " << can.ext_velocity_subject_id << '\n'
        << "  brake_command_subject_id: " << can.brake_command_subject_id << '\n'
        << "  last_node_id: " << can.last_node_id << '\n'
        << "  auto_connect: " << (can.auto_connect ? "true" : "false") << '\n';

    out << "\n# Raw DYN-200 readings are multiplied by these to get SI units; torque readings\n"
        << "# beyond torque_limit (N*m) either way are dropped as not physical. The brake\n"
        << "# regulator gets (current + brake_offset) / brake_divisor, with the current\n"
        << "# entered no higher than max_brake_current.\n"
        << "bench:\n"
        << "  torque_scale: " << bench.torque_scale << '\n'
        << "  velocity_scale: " << bench.velocity_scale << '\n'
        << "  torque_limit: " << bench.torque_limit << '\n'
        << "  brake_offset: " << bench.brake_offset << '\n'
        << "  brake_divisor: " << bench.brake_divisor << '\n'
        << "  max_brake_current: " << bench.max_brake_current << '\n';

    out << "\n# Only the temperature limits abort a running test.\n"
        << "safety:\n"
        << "  max_stator_temp_c: " << safety.max_stator_temp_c << '\n'
        << "  max_mcu_temp_c: " << safety.max_mcu_temp_c << '\n'
        << "  long_test_warning_minutes: " << safety.long_test_warning_minutes << '\n'
        << "  stall_max_current: " << safety.stall_max_current << '\n'
        << "  stall_steps: " << safety.stall_steps << '\n'
        << "  stall_hold_time_s: " << safety.stall_hold_time_s << '\n'
        << "  stall_position_tolerance: " << safety.stall_position_tolerance << '\n'
        << "  use_is_on: " << (safety.use_is_on ? "true" : "false") << '\n';

    out << "\n# An empty recent_tests_path resolves at runtime.\n"
        << "storage:\n"
        << "  recent_tests_path: \"" << storage.recent_tests_path << "\"\n"
        << "  confirm_delete: " << (storage.confirm_delete ? "true" : "false") << '\n'
        << "  log_rate_hz: " << storage.log_rate_hz << '\n';

    out << "\nwindow:\n"
        << "  x: " << window.x << '\n'
        << "  y: " << window.y << '\n'
        << "  width: " << window.width << '\n'
        << "  height: " << window.height << '\n'
        << "  maximized: " << (window.maximized ? "true" : "false") << '\n';

    out << "\n# Conditions each test page was last left with, restored on startup.\n"
        << "last_conditions:\n"
        << "  get_kt:\n"
        << "    first_current: " << c.get_kt.first_current << '\n'
        << "    last_current: " << c.get_kt.last_current << '\n'
        << "    step_current: " << c.get_kt.step_current << '\n'
        << "  torque_deviation:\n"
        << "    first_torque: " << c.torque_deviation.first_torque << '\n'
        << "    last_torque: " << c.torque_deviation.last_torque << '\n'
        << "    step_torque: " << c.torque_deviation.step_torque << '\n'
        << "  performance:\n"
        << "    first_brake_current: " << c.performance.first_brake_current << '\n'
        << "    last_brake_current: " << c.performance.last_brake_current << '\n'
        << "    step_brake_current: " << c.performance.step_brake_current << '\n'
        << "    ref_velocity: " << c.performance.ref_velocity << '\n'
        << "    kd: " << c.performance.kd << '\n'
        << "    stage_no_load: " << (c.performance.stage_no_load ? "true" : "false") << '\n'
        << "    stage_loaded: " << (c.performance.stage_loaded ? "true" : "false") << '\n'
        << "    stage_stall: " << (c.performance.stage_stall ? "true" : "false") << '\n'
        << "  bandwidth:\n"
        << "    ref_value: " << c.bandwidth.ref_value << '\n'
        << "    amplitude: " << c.bandwidth.amplitude << '\n'
        << "    first_freq: " << c.bandwidth.first_freq << '\n'
        << "    last_freq: " << c.bandwidth.last_freq << '\n'
        << "    step_freq: " << c.bandwidth.step_freq << '\n'
        << "    first_kp: " << c.bandwidth.first_kp << '\n'
        << "    last_kp: " << c.bandwidth.last_kp << '\n'
        << "    step_kp: " << c.bandwidth.step_kp << '\n'
        << "    first_kd: " << c.bandwidth.first_kd << '\n'
        << "    last_kd: " << c.bandwidth.last_kd << '\n'
        << "    step_kd: " << c.bandwidth.step_kd << '\n'
        << "  freq_resp:\n"
        << "    ref_value: " << c.freq_resp.ref_value << '\n'
        << "    amplitude: " << c.freq_resp.amplitude << '\n'
        << "    first_freq: " << c.freq_resp.first_freq << '\n'
        << "    last_freq: " << c.freq_resp.last_freq << '\n'
        << "    step_freq: " << c.freq_resp.step_freq << '\n'
        << "    kp: " << c.freq_resp.kp << '\n'
        << "    kd: " << c.freq_resp.kd << '\n'
        << "  traj_resp:\n"
        << "    ref_value: " << c.traj_resp.ref_value << '\n'
        << "    traj_form: " << c.traj_resp.traj_form << '\n'
        << "    amplitude: " << c.traj_resp.amplitude << '\n'
        << "    frequency: " << c.traj_resp.frequency << '\n'
        << "    n_periods: " << c.traj_resp.n_periods << '\n'
        << "    kp: " << c.traj_resp.kp << '\n'
        << "    kd: " << c.traj_resp.kd << '\n'
        << "    kt: " << c.traj_resp.kt << '\n'
        << "    i_kp: " << c.traj_resp.i_kp << '\n'
        << "    i_ki: " << c.traj_resp.i_ki << '\n'
        << "    i_kd: " << c.traj_resp.i_kd << '\n'
        << "    registers_expanded: " << (c.traj_resp.registers_expanded ? "true" : "false")
        << '\n'
        << "  live_test:\n"
        << "    traj_form: " << c.live_test.traj_form << '\n'
        << "    kp: " << c.live_test.kp << '\n'
        << "    kd: " << c.live_test.kd << '\n'
        << "    frequency: " << c.live_test.frequency << '\n'
        << "    plot_signal: " << c.live_test.plot_signal << '\n';

    if (!file.commit()) {
        if (error) {
            *error = QCoreApplication::translate("ConfigManager", "Cannot write %1: %2")
                             .arg(QDir::toNativeSeparators(path), file.errorString());
        }
        return false;
    }
    return true;
}

QString ConfigManager::loadStatusMessage(LoadStatus status)
{
    switch (status) {
    case LoadStatus::Loaded:
        return QCoreApplication::translate("ConfigManager", "Settings loaded.");
    case LoadStatus::NotFoundDefaultsUsed:
        return QCoreApplication::translate("ConfigManager",
                                           "No settings file found; defaults are in use.");
    case LoadStatus::ParseFailedDefaultsUsed:
        return QCoreApplication::translate("ConfigManager",
                                           "Settings file could not be read; defaults are in use.");
    }
    return QString();
}

QString ConfigManager::resolveConfigFilePath()
{
    const QString override = qEnvironmentVariable("VBDRIVEANALYZER_CONFIG");
    if (!override.isEmpty())
        return override;

    QString dir = QStandardPaths::writableLocation(QStandardPaths::AppConfigLocation);
    if (dir.isEmpty())
        dir = QCoreApplication::applicationDirPath();
    const QString userPath = QDir(dir).filePath(QString::fromLatin1(kConfigFileName));

    if (QFileInfo::exists(userPath))
        return userPath;

    // First run: seed the user's copy from the bundled one so the file is discoverable.
    const QString bundled = bundledConfigPath();
    if (!bundled.isEmpty()) {
        QDir().mkpath(dir);
        if (QFile::copy(bundled, userPath))
            return userPath;
        return bundled;
    }
    return userPath;
}

QString ConfigManager::resolveRecentTestsPath(const StorageSettings &storage)
{
    if (!storage.recent_tests_path.trimmed().isEmpty())
        return storage.recent_tests_path;

#ifdef VBDRIVEANALYZER_SOURCE_DIR
    // Development build: prefer the sample tests checked into the source tree.
    const QString inTree =
            QStringLiteral(VBDRIVEANALYZER_SOURCE_DIR) + QStringLiteral("/recent_tests");
    if (QFileInfo::exists(inTree))
        return inTree;
#endif

    QString dir = QStandardPaths::writableLocation(QStandardPaths::AppDataLocation);
    if (dir.isEmpty())
        dir = QCoreApplication::applicationDirPath();
    return QDir(dir).filePath(QStringLiteral("recent_tests"));
}
