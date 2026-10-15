#include "ui/metric_names.h"

#include "core/units.h"

#include <QCoreApplication>
#include <QHash>
#include <QStringList>

namespace metric_names {

namespace {

constexpr char kContext[] = "metric_names";

struct Entry
{
    const char *key;
    const char *name; ///< source text, translated in the "metric_names" context
    Quantity quantity;
};

/// Appendix C, plus the header fields every params.yaml carries (REQ-FS-10).
const Entry kEntries[] = {
    {"device_model", QT_TRANSLATE_NOOP("metric_names", "Actuator model"), Quantity::None},
    {"firmware_rev", QT_TRANSLATE_NOOP("metric_names", "Firmware version"), Quantity::None},
    {"node_id", QT_TRANSLATE_NOOP("metric_names", "Node ID"), Quantity::None},
    {"gear", QT_TRANSLATE_NOOP("metric_names", "Gear ratio"), Quantity::None},
    {"kt_register", QT_TRANSLATE_NOOP("metric_names", "Torque constant before the test"),
     Quantity::TorqueConstant},
    {"ang_dir", QT_TRANSLATE_NOOP("metric_names", "Angle direction"), Quantity::None},

    {"amplitude", QT_TRANSLATE_NOOP("metric_names", "Amplitude"), Quantity::ReferenceQuantity},
    {"frequency", QT_TRANSLATE_NOOP("metric_names", "Frequency"), Quantity::Frequency},
    {"first_freq", QT_TRANSLATE_NOOP("metric_names", "First frequency"), Quantity::Frequency},
    {"last_freq", QT_TRANSLATE_NOOP("metric_names", "Last frequency"), Quantity::Frequency},
    {"step_freq", QT_TRANSLATE_NOOP("metric_names", "Frequency step"), Quantity::Frequency},
    {"first_current", QT_TRANSLATE_NOOP("metric_names", "First current"), Quantity::Current},
    {"last_current", QT_TRANSLATE_NOOP("metric_names", "Last current"), Quantity::Current},
    {"step_current", QT_TRANSLATE_NOOP("metric_names", "Current step"), Quantity::Current},
    {"first_torque", QT_TRANSLATE_NOOP("metric_names", "First torque"), Quantity::Torque},
    {"last_torque", QT_TRANSLATE_NOOP("metric_names", "Last torque"), Quantity::Torque},
    {"step_torque", QT_TRANSLATE_NOOP("metric_names", "Torque step"), Quantity::Torque},
    {"first_brake_current", QT_TRANSLATE_NOOP("metric_names", "First brake current"),
     Quantity::Current},
    {"last_brake_current", QT_TRANSLATE_NOOP("metric_names", "Last brake current"),
     Quantity::Current},
    {"step_brake_current", QT_TRANSLATE_NOOP("metric_names", "Brake current step"),
     Quantity::Current},
    {"ref_velocity", QT_TRANSLATE_NOOP("metric_names", "Reference velocity"),
     Quantity::AngularVelocity},
    {"stage_no_load", QT_TRANSLATE_NOOP("metric_names", "No-load stage"), Quantity::None},
    {"stage_loaded", QT_TRANSLATE_NOOP("metric_names", "Loaded stage"), Quantity::None},
    {"stage_stall", QT_TRANSLATE_NOOP("metric_names", "Stall stage"), Quantity::None},
    {"brake_calibration.offset", QT_TRANSLATE_NOOP("metric_names", "Brake current offset"),
     Quantity::Current},
    {"brake_calibration.divisor", QT_TRANSLATE_NOOP("metric_names", "Brake current divisor"),
     Quantity::None},
    {"stall_max_current", QT_TRANSLATE_NOOP("metric_names", "Stall max current"),
     Quantity::Current},
    {"stall_steps", QT_TRANSLATE_NOOP("metric_names", "Stall steps"), Quantity::None},
    {"stall_hold_time", QT_TRANSLATE_NOOP("metric_names", "Stall hold time"), Quantity::Time},
    {"stall_position_tolerance",
     QT_TRANSLATE_NOOP("metric_names", "Stall position tolerance"), Quantity::Angle},
    // Tests saved before the Stall check went by displacement.
    {"stall_velocity_tolerance",
     QT_TRANSLATE_NOOP("metric_names", "Stall velocity tolerance"), Quantity::AngularVelocity},
    {"n_periods", QT_TRANSLATE_NOOP("metric_names", "Periods"), Quantity::None},
    {"ref_value", QT_TRANSLATE_NOOP("metric_names", "Reference value"), Quantity::None},
    {"traj_form", QT_TRANSLATE_NOOP("metric_names", "Trajectory form"), Quantity::None},
    {"kp", QT_TRANSLATE_NOOP("metric_names", "Kp"), Quantity::None},
    {"Kp", QT_TRANSLATE_NOOP("metric_names", "Kp"), Quantity::None},
    {"kd", QT_TRANSLATE_NOOP("metric_names", "Kd"), Quantity::None},
    {"first_kp", QT_TRANSLATE_NOOP("metric_names", "First Kp"), Quantity::None},
    {"last_kp", QT_TRANSLATE_NOOP("metric_names", "Last Kp"), Quantity::None},
    {"step_kp", QT_TRANSLATE_NOOP("metric_names", "Kp step"), Quantity::None},
    {"first_kd", QT_TRANSLATE_NOOP("metric_names", "First Kd"), Quantity::None},
    {"last_kd", QT_TRANSLATE_NOOP("metric_names", "Last Kd"), Quantity::None},
    {"step_kd", QT_TRANSLATE_NOOP("metric_names", "Kd step"), Quantity::None},
    {"Kd", QT_TRANSLATE_NOOP("metric_names", "Kd"), Quantity::None},
    {"i_kp", QT_TRANSLATE_NOOP("metric_names", "Current loop Kp"), Quantity::None},
    {"i_kd", QT_TRANSLATE_NOOP("metric_names", "Current loop Kd"), Quantity::None},
    {"i_ki", QT_TRANSLATE_NOOP("metric_names", "Current loop Ki"), Quantity::None},
    {"k_t", QT_TRANSLATE_NOOP("metric_names", "Torque constant"), Quantity::TorqueConstant},
    {"k_t.plus", QT_TRANSLATE_NOOP("metric_names", "Torque constant (CW)"),
     Quantity::TorqueConstant},
    {"k_t.minus", QT_TRANSLATE_NOOP("metric_names", "Torque constant (CCW)"),
     Quantity::TorqueConstant},
    {"k_t.mean", QT_TRANSLATE_NOOP("metric_names", "Torque constant"),
     Quantity::TorqueConstant},
    {"k_t.max_rel_error",
     QT_TRANSLATE_NOOP("metric_names", "Torque constant max relative error"), Quantity::Percent},
    {"kt_plus", QT_TRANSLATE_NOOP("metric_names", "Torque constant (CW)"),
     Quantity::TorqueConstant},
    {"kt_minus", QT_TRANSLATE_NOOP("metric_names", "Torque constant (CCW)"),
     Quantity::TorqueConstant},
    {"kt_mean", QT_TRANSLATE_NOOP("metric_names", "Torque constant (mean)"),
     Quantity::TorqueConstant},
    {"kt_step", QT_TRANSLATE_NOOP("metric_names", "Torque constant (step)"),
     Quantity::TorqueConstant},
    {"max_abs_deviation.plus", QT_TRANSLATE_NOOP("metric_names", "Max deviation (CW)"),
     Quantity::Torque},
    {"max_abs_deviation.minus", QT_TRANSLATE_NOOP("metric_names", "Max deviation (CCW)"),
     Quantity::Torque},
    {"max_rel_deviation.plus", QT_TRANSLATE_NOOP("metric_names", "Max relative deviation (CW)"),
     Quantity::Percent},
    {"max_rel_deviation.minus",
     QT_TRANSLATE_NOOP("metric_names", "Max relative deviation (CCW)"), Quantity::Percent},
    {"bandwidth", QT_TRANSLATE_NOOP("metric_names", "Bandwidth"), Quantity::Frequency},
    {"resonant_peak", QT_TRANSLATE_NOOP("metric_names", "Resonant peak"), Quantity::None},
    {"resonant_freq", QT_TRANSLATE_NOOP("metric_names", "Resonant frequency"),
     Quantity::Frequency},
    {"best_kp", QT_TRANSLATE_NOOP("metric_names", "Best Kp"), Quantity::None},
    {"best_kd", QT_TRANSLATE_NOOP("metric_names", "Best Kd"), Quantity::None},
    {"best_bandwidth", QT_TRANSLATE_NOOP("metric_names", "Best bandwidth"), Quantity::Frequency},
    {"overshoot", QT_TRANSLATE_NOOP("metric_names", "Overshoot"), Quantity::Percent},
    {"rise_time", QT_TRANSLATE_NOOP("metric_names", "Rise time"), Quantity::Time},
    {"settling_time", QT_TRANSLATE_NOOP("metric_names", "Settling time"), Quantity::Time},
    {"steady_state_value", QT_TRANSLATE_NOOP("metric_names", "Steady-state value"),
     Quantity::ReferenceQuantity},
    {"steady_state_error", QT_TRANSLATE_NOOP("metric_names", "Steady-state error"),
     Quantity::ReferenceQuantity},
    {"peak", QT_TRANSLATE_NOOP("metric_names", "Peak"), Quantity::ReferenceQuantity},
    {"peak_time", QT_TRANSLATE_NOOP("metric_names", "Peak time"), Quantity::Time},
    {"amplitude_ratio", QT_TRANSLATE_NOOP("metric_names", "Amplitude ratio"), Quantity::None},
    {"phase_lag", QT_TRANSLATE_NOOP("metric_names", "Phase lag"), Quantity::Angle},
    {"time_lag", QT_TRANSLATE_NOOP("metric_names", "Time lag"), Quantity::Time},
    // Resolved in quantityOf(): the slope of a position triangle is a velocity.
    {"velocity_error", QT_TRANSLATE_NOOP("metric_names", "Velocity error"),
     Quantity::AngularVelocity},
    {"no_load_speed", QT_TRANSLATE_NOOP("metric_names", "No-load speed"),
     Quantity::AngularVelocity},
    {"no_load_velocity", QT_TRANSLATE_NOOP("metric_names", "No-load speed"),
     Quantity::AngularVelocity},
    {"no_load_current", QT_TRANSLATE_NOOP("metric_names", "No-load current"), Quantity::Current},
    {"rated_speed", QT_TRANSLATE_NOOP("metric_names", "Rated speed"), Quantity::AngularVelocity},
    {"rated_torque", QT_TRANSLATE_NOOP("metric_names", "Rated torque"), Quantity::Torque},
    {"rated_current", QT_TRANSLATE_NOOP("metric_names", "Rated current"), Quantity::Current},
    {"rated_power", QT_TRANSLATE_NOOP("metric_names", "Rated power"), Quantity::Power},
    {"max_efficiency", QT_TRANSLATE_NOOP("metric_names", "Max efficiency"), Quantity::Percent},
    {"max_efficiency_torque", QT_TRANSLATE_NOOP("metric_names", "Torque at max efficiency"),
     Quantity::Torque},
    {"max_mech_power_torque", QT_TRANSLATE_NOOP("metric_names", "Torque at max power"),
     Quantity::Torque},
    {"max_tested_torque", QT_TRANSLATE_NOOP("metric_names", "Max tested torque"),
     Quantity::Torque},
    {"max_tested_current", QT_TRANSLATE_NOOP("metric_names", "Max tested current"),
     Quantity::Current},
    {"max_mech_power", QT_TRANSLATE_NOOP("metric_names", "Max mechanical power"),
     Quantity::Power},
    {"max_power", QT_TRANSLATE_NOOP("metric_names", "Max mechanical power"), Quantity::Power},
    {"stall_torque", QT_TRANSLATE_NOOP("metric_names", "Stall torque"), Quantity::Torque},
    {"stall_current", QT_TRANSLATE_NOOP("metric_names", "Stall current"), Quantity::Current},
    {"efficiency", QT_TRANSLATE_NOOP("metric_names", "Efficiency"), Quantity::Percent},
    {"heat_losses", QT_TRANSLATE_NOOP("metric_names", "Heat losses"), Quantity::Power},
    {"mech_power", QT_TRANSLATE_NOOP("metric_names", "Mechanical power"), Quantity::Power},
    {"electric_power", QT_TRANSLATE_NOOP("metric_names", "Electric power"), Quantity::Power},
    {"torque", QT_TRANSLATE_NOOP("metric_names", "Torque"), Quantity::Torque},
    {"velocity", QT_TRANSLATE_NOOP("metric_names", "Velocity"), Quantity::AngularVelocity},
    {"current", QT_TRANSLATE_NOOP("metric_names", "Current"), Quantity::Current},
    {"torque_dyno", QT_TRANSLATE_NOOP("metric_names", "Torque (DYN-200)"), Quantity::Torque},
    {"interrupted", QT_TRANSLATE_NOOP("metric_names", "Interrupted"), Quantity::None},
};

const QHash<QString, const Entry *> &table()
{
    static const QHash<QString, const Entry *> entries = [] {
        QHash<QString, const Entry *> map;
        for (const Entry &entry : kEntries)
            map.insert(QString::fromLatin1(entry.key), &entry);
        return map;
    }();
    return entries;
}

QString translated(const char *text)
{
    return QCoreApplication::translate(kContext, text);
}

bool isWaveform(const QString &key)
{
    return key == QLatin1String("square") || key == QLatin1String("sine")
            || key == QLatin1String("triangle");
}

/// The sections of a Performance test's results; their keys name the stage already,
/// e.g. no_load.no_load_speed.
bool isPerformanceSection(const QString &key)
{
    return key == QLatin1String("no_load") || key == QLatin1String("rated")
            || key == QLatin1String("stall");
}

QString lastComponent(const QString &path)
{
    return path.section(QLatin1Char('.'), -1);
}

const Entry *find(const QString &path)
{
    const auto &entries = table();
    if (const auto it = entries.constFind(path); it != entries.constEnd())
        return *it;
    if (const auto it = entries.constFind(lastComponent(path)); it != entries.constEnd())
        return *it;
    return nullptr;
}

} // namespace

QString displayName(const QString &path)
{
    // A whole path of its own, e.g. k_t.plus, is taken as it is.
    if (const auto it = table().constFind(path); it != table().constEnd())
        return translated((*it)->name);

    const QStringList parts = path.split(QLatin1Char('.'));
    const QString leaf = parts.last();
    const Entry *leafEntry = table().value(leaf);
    const QString name = leafEntry ? translated(leafEntry->name) : leaf;

    QStringList qualifiers;
    for (int i = 0; i + 1 < parts.size(); ++i) {
        const QString &part = parts.at(i);
        if (isWaveform(part) || isPerformanceSection(part))
            continue;
        if (part == QLatin1String("plus"))
            qualifiers << QStringLiteral("+");
        else if (part == QLatin1String("minus"))
            qualifiers << QString(QChar(0x2212));
        else if (const Entry *entry = table().value(part))
            qualifiers << translated(entry->name);
        else
            qualifiers << part;
    }
    if (qualifiers.isEmpty())
        return name;
    return QStringLiteral("%1 (%2)").arg(name, qualifiers.join(QStringLiteral(", ")));
}

Quantity quantityOf(const QString &path, RefValue ref)
{
    const Entry *entry = find(path);
    if (!entry)
        return Quantity::None;

    const bool torque = ref == RefValue::Torque;
    if (lastComponent(path) == QLatin1String("velocity_error"))
        return torque ? Quantity::Torque : Quantity::AngularVelocity;
    if (entry->quantity != Quantity::ReferenceQuantity)
        return entry->quantity;
    switch (ref) {
    case RefValue::Position:
    case RefValue::PositionVelocity:
        return Quantity::Angle;
    case RefValue::Velocity:
        return Quantity::AngularVelocity;
    case RefValue::Torque:
        return Quantity::Torque;
    }
    return Quantity::None;
}

double toDisplay(double value, Quantity quantity, AngleUnit unit)
{
    switch (quantity) {
    case Quantity::Angle:
    case Quantity::AngularVelocity:
        return units::fromRadians(value, unit);
    default:
        return value;
    }
}

QString unitText(Quantity quantity, AngleUnit unit)
{
    const QChar dot(0x00B7);
    switch (quantity) {
    case Quantity::Angle:
        return units::angleUnitText(unit);
    case Quantity::AngularVelocity:
        return units::angularVelocityUnitText(unit);
    case Quantity::Torque:
        return QCoreApplication::translate("units", "N%1m").arg(dot);
    case Quantity::TorqueConstant:
        return QCoreApplication::translate("units", "N%1m/A").arg(dot);
    case Quantity::Current:
        return QCoreApplication::translate("units", "A");
    case Quantity::Voltage:
        return QCoreApplication::translate("units", "V");
    case Quantity::Power:
        return QCoreApplication::translate("units", "W");
    case Quantity::Time:
        return QCoreApplication::translate("units", "s");
    case Quantity::Frequency:
        return QCoreApplication::translate("units", "Hz");
    case Quantity::Percent:
        return QStringLiteral("%");
    case Quantity::Temperature:
        return QString(QChar(0x00B0)) + QStringLiteral("C");
    case Quantity::None:
    case Quantity::ReferenceQuantity:
        break;
    }
    return QString();
}

bool isInteger(const QString &path)
{
    return path == QLatin1String("n_periods") || path == QLatin1String("node_id")
            || path == QLatin1String("gear") || path == QLatin1String("stall_steps")
            || path == QLatin1String("ang_dir");
}

QString refValueName(RefValue ref)
{
    switch (ref) {
    case RefValue::Position:
        return translated(QT_TRANSLATE_NOOP("metric_names", "Position"));
    case RefValue::PositionVelocity:
        return translated(QT_TRANSLATE_NOOP("metric_names", "Position + Velocity"));
    case RefValue::Velocity:
        return translated(QT_TRANSLATE_NOOP("metric_names", "Velocity"));
    case RefValue::Torque:
        return translated(QT_TRANSLATE_NOOP("metric_names", "Torque"));
    }
    return QString();
}

QString enumText(const QString &path, double value)
{
    const int code = static_cast<int>(value);
    if (code != value)
        return QString();
    if (path == QLatin1String("ref_value")) {
        if (code >= static_cast<int>(RefValue::Position) && code <= static_cast<int>(RefValue::Torque))
            return refValueName(static_cast<RefValue>(code));
        return QString();
    }
    if (path == QLatin1String("traj_form")) {
        switch (static_cast<TrajForm>(code)) {
        case TrajForm::Square:
            return translated(QT_TRANSLATE_NOOP("metric_names", "Square"));
        case TrajForm::Sine:
            return translated(QT_TRANSLATE_NOOP("metric_names", "Sine"));
        case TrajForm::Triangle:
            return translated(QT_TRANSLATE_NOOP("metric_names", "Triangle"));
        }
    }
    return QString();
}

} // namespace metric_names
