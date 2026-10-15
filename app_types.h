#ifndef APP_TYPES_H
#define APP_TYPES_H

#include <QMetaType>
#include <QString>
#include <QVector>

#include <chrono>
#include <limits>

/// Angle unit used for display and user input. The drive always works in radians;
/// conversion happens at the UI boundary so a unit change can never reach the wire
/// and never lands in a saved file.
enum class AngleUnit { Radians, Degrees };

/// The kinds of test the program can run and store, in the order the test type combo
/// lists them. Only their recent_tests subfolder names (storage::testTypeFolder()) are
/// part of the on-disk format, never the numbers.
enum class TestType { GetKt, TorqueDeviation, Performance, Bandwidth, FreqResp, TrajResp };

/// Number of entries in TestType, for array sizing and range loops.
inline constexpr int kTestTypeCount = 6;

/// Kind of set-point driven onto the actuator. The numeric values are the ref_value
/// encoding written to params.yaml and must not be renumbered.
enum class RefValue {
    Position = 1,        ///< POSITION with set_ref_vel = 0
    PositionVelocity = 2,///< POSITION with set_ref_vel = 1
    Velocity = 3,
    Torque = 4,
};

/// Shape of the Trajectory Response reference signal. Values are the traj_form
/// encoding written to params.yaml.
enum class TrajForm { Square = 1, Sine = 2, Triangle = 3 };

/// Quantity shown on a plot. Covers both the test pages' LiveSignal combo boxes and
/// the richer set the Live Test page offers.
enum class PlotSignal {
    Position,
    Velocity,
    Torque,
    ExtTorque,   ///< DYN-200 torque
    ExtVelocity, ///< DYN-200 angular velocity
    BusCurrent,  ///< bus_current register; the firmware exposes no phase current
    Temperature, ///< temp_stator register
    BusVoltage,
};

struct TelemetrySample
{
    /// Microseconds, taken from the drive's own clock in voltbro.foc.State.1.0. It
    /// spaces the samples truly, but runs fast while the drive follows MIT commands, so
    /// a recording maps it onto host_us (test_recording::fillState()).
    qint64 t_us = 0;
    /// Microseconds on the host's steady clock at which the kernel received the
    /// sample; 0 when unknown. Samples arrive in bursts, so this is the delivery
    /// instant, not the sampling one.
    qint64 host_us = 0;
    double position = 0.0;
    double velocity = 0.0;
    double torque = 0.0;
};

/// Host wall clock in microseconds, for samples the drive does not timestamp itself.
/// Millisecond resolution is not enough: two samples taken in the same millisecond
/// would collapse onto one point of the plot.
inline qint64 hostTimeUs()
{
    return std::chrono::duration_cast<std::chrono::microseconds>(
                   std::chrono::system_clock::now().time_since_epoch())
            .count();
}

/// Telemetry arrives at 1 kHz and is handed to the GUI in batches, never sample by
/// sample.
using TelemetryBatch = QVector<TelemetrySample>;

/// Values polled from the drive's registers: the bus at 100 Hz, the rest at 50 Hz.
/// None of these are present in the telemetry message, so the register poll is the
/// only source.
struct DeviceStatus
{
    static constexpr double kUnknown = std::numeric_limits<double>::quiet_NaN();

    double busVoltage = kUnknown; ///< V
    double busCurrent = kUnknown; ///< A
    double tempMcu = kUnknown;    ///< degrees Celsius (converted from the register's kelvin)
    double tempStator = kUnknown; ///< degrees Celsius
    bool fault = false;
    bool faultKnown = false;
};

/// One sample of the testbench devices.
struct BenchSample
{
    /// Microseconds of std::chrono::steady_clock at arrival: Real32 carries no
    /// timestamp, and the steady clock is the one the 1 kHz test loops run on, so a
    /// recording can be aligned to their rows.
    qint64 t_us = 0;
    double torque = 0.0;   ///< N*m, from the DYN-200
    double velocity = 0.0; ///< rad/s, from the DYN-200
};

/// DYN-200 readings handed to the GUI in batches, like the drive telemetry.
using BenchBatch = QVector<BenchSample>;

// --- settings -----------------------------------------------------------------

/// Field names in the settings structs mirror the YAML keys one to one, which keeps
/// ConfigManager a plain key-to-field mapping with nothing to look up.

struct UiSettings
{
    QString language = QStringLiteral("system");
    QString theme = QStringLiteral("dark");
    int font_size = 11;
    QString angle_unit = QStringLiteral("radians");
    int result_decimals = 3;

    int plot_draw_rate_hz = 30;
    double plot_time_window_s = 10.0; ///< visible width of a live plot
    int plot_line_width = 2;
    int plot_font_size = 11;
    /// "Maximum time in live plot": how much history a live plot keeps, which is
    /// what a paused plot can be scrolled back over. Never less than the window.
    double plot_buffer_s = 60.0;
    QString save_format = QStringLiteral("PNG");
    int save_dpi = 150;
};

struct CanSettings
{
    /// SocketCAN interface of the actuator bus; also what auto-connect opens.
    QString drive_interface;
    /// SocketCAN interface of the bus the testbench board (DYN-200 and brake
    /// regulator) sits on. The ethernet-can bridge exposes each bus separately.
    QString bench_interface;
    int local_node_id = 101; ///< 100 is commonly taken by Yakut, so it is not the default
    int bench_node_id = 79;  ///< the board relaying the torque sensor and the brake
    int ext_torque_subject_id = 5101;
    int ext_velocity_subject_id = 5100;
    int brake_command_subject_id = 5103;
    int last_node_id = 0; ///< actuator selected last time, re-selected on connect
    bool auto_connect = false;
};

/// Raw DYN-200 readings are converted to SI with these factors.
struct BenchSettings
{
    double torque_scale = 1.0; ///< raw DYN-200 reading (N*m) to N*m
    /// The sensor's physical range, N*m: readings beyond ±this are dropped as glitches.
    double torque_limit = 50.0;
    /// Raw DYN-200 reading to rad/s; the board reports rpm, hence 2*pi/60.
    double velocity_scale = 0.10471975511965977;
    /// The brake current typed in is sent to the regulator as
    /// (current + brake_offset) / brake_divisor. 0 A, which releases the brake, is
    /// always sent as 0.
    double brake_offset = 0.01; ///< A
    double brake_divisor = 4.0;
    /// The highest brake current brakeCurrentGroupBox accepts, A; at most 10.
    double max_brake_current = 10.0;
};

struct SafetySettings
{
    double max_stator_temp_c = 90.0;
    double max_mcu_temp_c = 85.0;
    /// Bandwidth asks for confirmation when its estimated duration exceeds this.
    int long_test_warning_minutes = 30;
    /// The Stall stage of Performance raises the current in stall_steps equal steps up
    /// to this, or to the actuator's max_i when that is lower, A.
    double stall_max_current = 5.0;
    int stall_steps = 10;
    double stall_hold_time_s = 1.0; ///< each stall step
    /// A shaft that moves further than this from where the stall began is taken as not
    /// locked and the stall is stopped, rad. Backlash and the twist of the coupling stay
    /// well inside it.
    double stall_position_tolerance = 0.2;
    /// Whether a test writes is_on = true before it starts and is_on = false at the
    /// end. Off while the firmware mishandles is_on: a test then starts and ends with
    /// an all-zero MIT command, and the drive must be on already.
    bool use_is_on = false;
};

struct StorageSettings
{
    /// Empty means "resolve at runtime": the source tree's recent_tests in a dev
    /// build, otherwise the per-user data location.
    QString recent_tests_path;
    bool confirm_delete = true;
    int log_rate_hz = 1000;
};

struct WindowSettings
{
    int x = 0;
    int y = 0;
    int width = 1382;
    int height = 976;
    bool maximized = false;
};

// --- last entered test conditions ---------------------------------------------

/// The conditions each test page was last left with. Restored on startup so a test
/// can be repeated without retyping it.

struct GetKtConditions
{
    double first_current = 0.5;
    double last_current = 2.0;
    double step_current = 0.25;
};

struct TorqueDeviationConditions
{
    double first_torque = 0.5;
    double last_torque = 2.0;
    double step_torque = 0.25;
};

struct PerformanceConditions
{
    double first_brake_current = 0.0;
    double last_brake_current = 5.0;
    double step_brake_current = 0.5;
    double ref_velocity = 30.0;
    double kd = 2.0;
    bool stage_no_load = true;
    bool stage_loaded = true;
    bool stage_stall = true;
};

struct BandwidthConditions
{
    int ref_value = static_cast<int>(RefValue::PositionVelocity);
    double amplitude = 0.1;
    double first_freq = 1.0;
    double last_freq = 30.0;
    double step_freq = 1.0;
    double first_kp = 10.0;
    double last_kp = 20.0;
    double step_kp = 5.0;
    double first_kd = 1.0;
    double last_kd = 2.0;
    double step_kd = 0.5;
};

struct FreqRespConditions
{
    int ref_value = static_cast<int>(RefValue::PositionVelocity);
    double amplitude = 0.2;
    double first_freq = 1.0;
    double last_freq = 30.0;
    double step_freq = 2.0;
    double kp = 20.0;
    double kd = 2.0;
};

struct TrajRespConditions
{
    int ref_value = static_cast<int>(RefValue::PositionVelocity);
    int traj_form = static_cast<int>(TrajForm::Square);
    double amplitude = 0.2;
    double frequency = 1.0;
    int n_periods = 10;
    double kp = 20.0;
    double kd = 2.0;
    double kt = 0.5;
    double i_kp = 0.25;
    double i_ki = 0.01;
    double i_kd = 0.005;
    bool registers_expanded = false; ///< the Drive registers section is unfolded
};

/// Live Test restores only the shape of the session, never a set-point: targets and
/// brake current always come back as zero so that opening the panel can never drive
/// the actuator on values the user has forgotten about.
struct LiveTestConditions
{
    int traj_form = 0; ///< index of the selected MitTrajectory radio button
    double kp = 0.0;
    double kd = 0.0;
    double frequency = 1.0;
    int plot_signal = static_cast<int>(PlotSignal::Torque);
};

struct LastConditions
{
    GetKtConditions get_kt;
    TorqueDeviationConditions torque_deviation;
    PerformanceConditions performance;
    BandwidthConditions bandwidth;
    FreqRespConditions freq_resp;
    TrajRespConditions traj_resp;
    LiveTestConditions live_test;
};

struct AppConfig
{
    UiSettings ui;
    CanSettings can;
    BenchSettings bench;
    SafetySettings safety;
    StorageSettings storage;
    WindowSettings window;
    LastConditions last_conditions;
};

Q_DECLARE_METATYPE(TelemetrySample)
Q_DECLARE_METATYPE(TelemetryBatch)
Q_DECLARE_METATYPE(DeviceStatus)
Q_DECLARE_METATYPE(BenchSample)
Q_DECLARE_METATYPE(BenchBatch)

#endif // APP_TYPES_H
