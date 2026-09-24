#ifndef CORE_DRIVE_REGISTERS_H
#define CORE_DRIVE_REGISTERS_H

/// Names of the VBDrive registers this application reads or writes.
///
/// These are the flat names the firmware actually serves (`max_i`, `is_on`, ...), as
/// documented in https://github.com/VBCores/VBDrive; the dotted names found in older
/// documents (`limit.current`, `state.is_on`) are stale and do not resolve. The set
/// is the one VBDriveWizard uses, cut down to what the analyzer needs.
namespace registers {

// Identity; a node is a VBDrive exactly when vbdrive_model reads back.
inline constexpr auto kModel = "vbdrive_model";
inline constexpr auto kGear = "gear";

// Limits that set the ranges of the set-point spin boxes.
inline constexpr auto kMinAngle = "min_ang";
inline constexpr auto kMaxAngle = "max_ang";
inline constexpr auto kMaxSpeed = "max_spd";
inline constexpr auto kMaxTorque = "max_tq";
inline constexpr auto kMaxCurrent = "max_i";

// Torque constant and the current-loop gains.
inline constexpr auto kTorqueConstant = "kt";
inline constexpr auto kCurrentKp = "kp";
inline constexpr auto kCurrentKi = "ki";
inline constexpr auto kCurrentKd = "kd";

// Runtime control.
inline constexpr auto kIsOn = "is_on";

// Read-only status, polled at 50 Hz: none of it is in the telemetry message.
inline constexpr auto kBusVoltage = "bus_voltage";
inline constexpr auto kBusCurrent = "bus_current";
inline constexpr auto kTempMcu = "temp_mcu";       ///< kelvin
inline constexpr auto kTempStator = "temp_stator"; ///< kelvin
inline constexpr auto kIsFault = "is_fault";

} // namespace registers

#endif // CORE_DRIVE_REGISTERS_H
