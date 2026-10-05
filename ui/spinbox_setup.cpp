#include "ui/spinbox_setup.h"

#include "core/units.h"

#include <QCoreApplication>
#include <QDoubleSpinBox>
#include <QLocale>
#include <QSignalBlocker>
#include <QSlider>
#include <QSpinBox>
#include <QWidget>

#include <algorithm>
#include <cmath>

namespace {

/// The slider is an integer widget, so it carries the spin box's value in hundredths.
/// Two decimals of slider resolution is plenty for dragging; the exact value is
/// typed into the spin box.
constexpr double kSliderScale = 100.0;

/// An angle amplitude never goes beyond one turn, whatever max_ang allows.
constexpr double kMaxAngleAmplitude = 6.28; // rad

void applyRange(QDoubleSpinBox *box, double minimum, double maximum, double step, int decimals,
                const QString &suffix)
{
    if (!box)
        return;
    // setRange() clamps the current value, and setDecimals() rounds it; both emit
    // valueChanged, which would look like user input to the handlers.
    const QSignalBlocker blocker(box);
    box->setDecimals(decimals);
    box->setRange(minimum, maximum);
    box->setSingleStep(step);
    box->setSuffix(suffix);
}

} // namespace

namespace spinbox_setup {

void applyCLocale(QWidget *root)
{
    if (!root)
        return;
    const QLocale c(QLocale::C);
    for (QDoubleSpinBox *box : root->findChildren<QDoubleSpinBox *>())
        box->setLocale(c);
}

void configureAngle(QDoubleSpinBox *box, AngleUnit unit, const DriveLimits &limits,
                    bool signedRange)
{
    const double limit = units::fromRadians(limits.max_angle, unit);
    const bool degrees = (unit == AngleUnit::Degrees);
    // Degrees are ~57x larger than radians, so a step and a precision that suit
    // radians would make the field unusable in degrees.
    applyRange(box, signedRange ? -limit : 0.0, limit, degrees ? 1.0 : 0.050,
               degrees ? 2 : 3,
               QLatin1Char(' ') + units::angleUnitText(unit));
}

void configureAngularVelocity(QDoubleSpinBox *box, AngleUnit unit, const DriveLimits &limits,
                              bool signedRange)
{
    const double limit = units::fromRadians(limits.max_velocity, unit);
    const bool degrees = (unit == AngleUnit::Degrees);
    applyRange(box, signedRange ? -limit : 0.01, limit, degrees ? 5.0 : 0.50,
               degrees ? 1 : 2,
               QLatin1Char(' ') + units::angularVelocityUnitText(unit));
}

void configureTorque(QDoubleSpinBox *box, const DriveLimits &limits, bool signedRange)
{
    const QString suffix =
            QLatin1Char(' ') + QCoreApplication::translate("units", "N%1m").arg(QChar(0x00B7));
    applyRange(box, signedRange ? -limits.max_torque : 0.001, limits.max_torque, 0.050, 3,
               suffix);
}

void configureAmplitude(QDoubleSpinBox *box, RefValue ref, AngleUnit unit,
                        const DriveLimits &limits)
{
    switch (ref) {
    case RefValue::Position:
    case RefValue::PositionVelocity: {
        DriveLimits capped = limits;
        capped.max_angle = std::min(limits.max_angle, kMaxAngleAmplitude);
        configureAngle(box, unit, capped, false);
        break;
    }
    case RefValue::Velocity:
        configureAngularVelocity(box, unit, limits, false);
        break;
    case RefValue::Torque:
        configureTorque(box, limits, false);
        break;
    }
}

void setDecimals(QDoubleSpinBox *box, int decimals)
{
    if (!box)
        return;
    // setDecimals() rounds the value and emits valueChanged, as applyRange() notes.
    const QSignalBlocker blocker(box);
    box->setDecimals(decimals);
}

void setGainsActive(QDoubleSpinBox *kp, QDoubleSpinBox *kd, bool active)
{
    setGainActive(kp, active);
    setGainActive(kd, active);
}

void setGainActive(QDoubleSpinBox *gain, bool active)
{
    if (!gain)
        return;
    gain->setEnabled(active);
    if (!active) {
        const QSignalBlocker blocker(gain);
        gain->setValue(0.0);
    }
}

void setSliderSpan(QSlider *slider, const QDoubleSpinBox *box, double minimum, double maximum)
{
    if (!slider || !box)
        return;
    const QSignalBlocker blocker(slider);
    slider->setRange(qRound(minimum * kSliderScale), qRound(maximum * kSliderScale));
    // setRange() clamps the handle, so it is re-seated from the spin box afterwards.
    slider->setValue(qRound(box->value() * kSliderScale));
}

void syncSliderRange(QSlider *slider, const QDoubleSpinBox *box)
{
    if (!slider || !box)
        return;
    setSliderSpan(slider, box, box->minimum(), box->maximum());
}

void pairWithSlider(QSlider *slider, QDoubleSpinBox *box)
{
    if (!slider || !box)
        return;

    slider->setSingleStep(1);
    slider->setPageStep(10);
    syncSliderRange(slider, box);

    // The two directions are deliberately asymmetric. Slider to spin box is left
    // unblocked, so the spin box's own handlers run and a drag reaches whatever is
    // listening. Spin box to slider is blocked, which is what stops the loop.
    QObject::connect(slider, &QSlider::valueChanged, box, [box](int position) {
        box->setValue(position / kSliderScale);
    });
    QObject::connect(box, &QDoubleSpinBox::valueChanged, slider, [slider](double value) {
        const QSignalBlocker blocker(slider);
        // A spin box accepts values outside the slider's span; the handle then just
        // sits at the nearer end.
        slider->setValue(qRound(value * kSliderScale));
    });
}

void syncSliderRange(QSlider *slider, const QSpinBox *box)
{
    if (!slider || !box)
        return;
    const QSignalBlocker blocker(slider);
    slider->setRange(box->minimum(), box->maximum());
    slider->setValue(box->value());
}

void pairWithSlider(QSlider *slider, QSpinBox *box)
{
    if (!slider || !box)
        return;

    slider->setSingleStep(1);
    slider->setPageStep(10);
    syncSliderRange(slider, box);

    // Blocked in one direction only, as for the QDoubleSpinBox pairing.
    QObject::connect(slider, &QSlider::valueChanged, box, &QSpinBox::setValue);
    QObject::connect(box, &QSpinBox::valueChanged, slider, [slider](int value) {
        const QSignalBlocker blocker(slider);
        slider->setValue(value);
    });
}

} // namespace spinbox_setup
