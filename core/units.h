#ifndef CORE_UNITS_H
#define CORE_UNITS_H

#include "app_types.h"

#include <QCoreApplication>
#include <QString>

#include <cmath>

namespace units {

inline constexpr double kPi = 3.14159265358979323846;
inline constexpr double kRadToDeg = 180.0 / kPi;
inline constexpr double kDegToRad = kPi / 180.0;

/// Drive-native (radian) value -> the unit currently shown in the UI.
inline double fromRadians(double radians, AngleUnit unit)
{
    return unit == AngleUnit::Degrees ? radians * kRadToDeg : radians;
}

/// Value as entered by the user -> drive-native radians.
inline double toRadians(double displayed, AngleUnit unit)
{
    return unit == AngleUnit::Degrees ? displayed * kDegToRad : displayed;
}

inline double kelvinToCelsius(double kelvin)
{
    return kelvin - 273.15;
}

/// Latin spelling; marked for lupdate so that spin boxes can translate it in the
/// "units" context.
inline const char *angleSuffix(AngleUnit unit)
{
    return unit == AngleUnit::Degrees ? QT_TRANSLATE_NOOP("units", "deg")
                                      : QT_TRANSLATE_NOOP("units", "rad");
}

inline const char *angularVelocitySuffix(AngleUnit unit)
{
    return unit == AngleUnit::Degrees ? QT_TRANSLATE_NOOP("units", "deg/s")
                                      : QT_TRANSLATE_NOOP("units", "rad/s");
}

/// angleSuffix() in the interface language, for what the window shows.
inline QString angleUnitText(AngleUnit unit)
{
    return QCoreApplication::translate("units", angleSuffix(unit));
}

/// angularVelocitySuffix() in the interface language.
inline QString angularVelocityUnitText(AngleUnit unit)
{
    return QCoreApplication::translate("units", angularVelocitySuffix(unit));
}

/// Config spelling ("radians" / "degrees") -> AngleUnit. Anything else is radians,
/// which is what the drive works in and therefore the safe reading.
inline AngleUnit angleUnitFromString(const QString &text)
{
    return text.compare(QLatin1String("degrees"), Qt::CaseInsensitive) == 0
            ? AngleUnit::Degrees
            : AngleUnit::Radians;
}

} // namespace units

#endif // CORE_UNITS_H
