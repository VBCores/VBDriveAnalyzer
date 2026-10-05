#ifndef VBDA_UI_METRIC_NAMES_H
#define VBDA_UI_METRIC_NAMES_H

#include "app_types.h"

#include <QString>

/// Display names and units of the keys in params.yaml, per appendix C of the
/// specification. The keys themselves are part of the file format and never
/// translated; only what the tables show is (REQ-I18N-06).
namespace metric_names {

/// What a value measures, which decides its unit and how the angle unit applies.
enum class Quantity {
    None,
    Angle,            ///< stored in rad
    AngularVelocity,  ///< stored in rad/s
    Torque,           ///< N·m
    TorqueConstant,   ///< N·m/A
    Current,          ///< A
    Voltage,          ///< V
    Power,            ///< W
    Time,             ///< s
    Frequency,        ///< Hz
    Percent,
    Temperature,      ///< °C
    /// Measured in whatever the reference drives: an angle, an angular velocity or a
    /// torque, depending on Reference Value.
    ReferenceQuantity,
};

/// Translated name of a flattened key: "square.plus.overshoot" -> "Overshoot (+)".
/// The waveform level is left out, since the form is shown among the conditions;
/// a key that is not in the dictionary is shown as it is.
QString displayName(const QString &path);

/// The quantity of a key, with the reference-dependent ones resolved for `ref`.
Quantity quantityOf(const QString &path, RefValue ref);

/// A stored value in the unit it is shown in, e.g. rad -> deg.
double toDisplay(double value, Quantity quantity, AngleUnit unit);
/// The unit in the interface language; `unit` matters for angles only.
QString unitText(Quantity quantity, AngleUnit unit = AngleUnit::Radians);

/// Keys whose value is a count or an identifier and is shown without decimals.
bool isInteger(const QString &path);

/// The translated meaning of an enumerated value (ref_value, traj_form); empty when
/// `path` is not an enumeration or `value` is not one of its values.
QString enumText(const QString &path, double value);

/// Translated name of a Reference Value, as on the test pages.
QString refValueName(RefValue ref);

} // namespace metric_names

#endif // VBDA_UI_METRIC_NAMES_H
