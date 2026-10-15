#ifndef CORE_DRIVE_REGISTERS_H
#define CORE_DRIVE_REGISTERS_H

#include "core/register_value.h"

#include <QString>

/// Names of the VBDrive registers this application reads or writes.
///
/// These are the flat names the firmware actually serves (`max_i`, `is_on`, ...), as
/// documented in https://github.com/VBCores/VBDrive; the dotted names found in older
/// documents (`limit.current`, `state.is_on`) are stale and do not resolve. The set
/// is the one VBDriveWizard uses, cut down to what the analyzer needs.
namespace registers {

// Identity; a node is a VBDrive exactly when device reads back as kDeviceType. name is
// the user-writable label shown as the actuator model.
inline constexpr auto kDevice = "device";
inline constexpr auto kName = "name";
inline constexpr auto kFirmwareRev = "firmware_rev";
inline constexpr auto kGear = "gear";

/// What device holds on every VBDrive, whatever its name.
inline constexpr auto kDeviceType = "vbdrive";

// Limits that set the ranges of the set-point spin boxes.
inline constexpr auto kMinAngle = "min_ang";
inline constexpr auto kMaxAngle = "max_ang";
inline constexpr auto kMaxSpeed = "max_spd";
inline constexpr auto kMaxTorque = "max_tq";
inline constexpr auto kMaxCurrent = "max_i";
// The rated limits; the drive applies the lower of a rated and a user limit, and the
// rated one alone while the user limit is NaN.
inline constexpr auto kRatedMaxTorque = "rated_max_torque";
inline constexpr auto kRatedMaxCurrent = "rated_max_current";

// +1 or -1: the direction the drive counts angle, velocity and torque in. The DYN-200
// measures the shaft whatever it is.
inline constexpr auto kAngleDirection = "ang_dir";

// Output-shaft torque per ampere (tau = Iq * kt, gear is not part of it) and the
// current-loop gains.
inline constexpr auto kTorqueConstant = "kt";
inline constexpr auto kCurrentKp = "kp";
inline constexpr auto kCurrentKi = "ki";
inline constexpr auto kCurrentKd = "kd";

// Runtime control.
inline constexpr auto kIsOn = "is_on";

// Read-only status, polled at 100 Hz (bus) and 50 Hz (the rest): none of it is in the
// telemetry message.
inline constexpr auto kBusVoltage = "bus_voltage";
inline constexpr auto kBusCurrent = "bus_current";
inline constexpr auto kTempMcu = "temp_mcu";       ///< kelvin
inline constexpr auto kTempStator = "temp_stator"; ///< kelvin
inline constexpr auto kIsFault = "is_fault";

/// Wire type the firmware serves each of these registers as, from its register table
/// (the same as VBDriveWizard's catalog). Empty for a name not listed here.
///
/// An answer to register.Access carries no register name, only a transfer id, so the
/// type is the one thing that can tell a stray answer from the right one; and a write
/// of the wrong type is refused rather than left for the firmware to reinterpret.
inline RegisterType expectedType(const QString &name)
{
    const auto is = [&name](const char *candidate) { return name == QLatin1String(candidate); };
    if (is(kDevice) || is(kName) || is(kFirmwareRev))
        return RegisterType::String;
    if (is(kGear))
        return RegisterType::UInt32;
    if (is(kAngleDirection))
        return RegisterType::Int32;
    if (is(kIsOn) || is(kIsFault))
        return RegisterType::Bool;
    for (const char *real : {kMinAngle, kMaxAngle, kMaxSpeed, kMaxTorque, kMaxCurrent,
                             kRatedMaxTorque, kRatedMaxCurrent, kTorqueConstant, kCurrentKp, kCurrentKi, kCurrentKd, kBusVoltage,
                             kBusCurrent, kTempMcu, kTempStator}) {
        if (is(real))
            return RegisterType::Real32;
    }
    return RegisterType::Empty;
}

/// Whether a read of kDevice says the node is a VBDrive.
inline bool isVbDrive(const RegisterValue &device)
{
    return device.toString().trimmed() == QLatin1String(kDeviceType);
}

} // namespace registers

#endif // CORE_DRIVE_REGISTERS_H
