#ifndef VBDA_UI_SPINBOX_SETUP_H
#define VBDA_UI_SPINBOX_SETUP_H

#include "app_types.h"

QT_BEGIN_NAMESPACE
class QDoubleSpinBox;
class QSlider;
class QSpinBox;
class QWidget;
QT_END_NAMESPACE

/// The parts of the [REQ-UI-SPIN-01] table that cannot live in mainwindow.ui.
///
/// Static properties - decimals, step, suffix and the default limits - are set in
/// Designer. What is left here is what changes while the program runs: limits that
/// follow the connected drive's registers, and the units that follow the selected
/// Reference Value and the angle unit from Preferences.
namespace spinbox_setup {

/// Limits read from the current drive. The defaults are the "default limit" column
/// of the table, used until a drive is connected.
struct DriveLimits
{
    double max_angle = 30.0;    ///< rad, from max_ang
    double max_velocity = 300.0;///< rad/s, from max_spd
    double max_torque = 5.0;    ///< N*m, from max_tq
    double max_current = 10.0;  ///< A, from max_i
};

/// Forces the C locale on every spin box under `root`, so the decimal separator is
/// a dot whatever the interface language is. Without this, a Russian interface would
/// accept "0,5" and then disagree with the dot written into YAML and CSV.
void applyCLocale(QWidget *root);

/// Range, decimals and suffix of a reference-signal amplitude box, which change with
/// the selected Reference Value: radians, radians per second or newton metres.
void configureAmplitude(QDoubleSpinBox *box, RefValue ref, AngleUnit unit,
                        const DriveLimits &limits);

/// An angular velocity box, which only follows the angle unit.
void configureAngularVelocity(QDoubleSpinBox *box, AngleUnit unit, const DriveLimits &limits,
                              bool signedRange);

/// An angle box.
void configureAngle(QDoubleSpinBox *box, AngleUnit unit, const DriveLimits &limits,
                    bool signedRange);

/// A torque box.
void configureTorque(QDoubleSpinBox *box, const DriveLimits &limits, bool signedRange);

/// Overrides the precision a configure call chose for a box.
void setDecimals(QDoubleSpinBox *box, int decimals);

/// In torque mode the drive ignores the position-loop gains, so they are zeroed and
/// disabled rather than left showing a value that has no effect.
void setGainsActive(QDoubleSpinBox *kp, QDoubleSpinBox *kd, bool active);

/// The same for one gain: in velocity mode only Kp is unused (REQ-TEST-15).
void setGainActive(QDoubleSpinBox *gain, bool active);

/// Couples a slider to a spin box: the slider works in hundredths of the spin box's
/// value, and its range follows the spin box's.
void pairWithSlider(QSlider *slider, QDoubleSpinBox *box);

/// The same for an integer spin box: one slider position is one unit.
void pairWithSlider(QSlider *slider, QSpinBox *box);

/// Re-seats a slider after its spin box's range changed.
void syncSliderRange(QSlider *slider, const QDoubleSpinBox *box);
void syncSliderRange(QSlider *slider, const QSpinBox *box);

/// Gives a paired slider its own span, in the spin box's units, instead of the spin
/// box's range, and re-seats the handle from the spin box.
void setSliderSpan(QSlider *slider, const QDoubleSpinBox *box, double minimum, double maximum);

} // namespace spinbox_setup

#endif // VBDA_UI_SPINBOX_SETUP_H
