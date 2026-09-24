#ifndef VBDA_UI_REGISTER_PANEL_H
#define VBDA_UI_REGISTER_PANEL_H

#include "core/register_value.h"
#include "transport/drive_link.h"

#include <QObject>
#include <QStringList>
#include <QVector>

QT_BEGIN_NAMESPACE
class QDoubleSpinBox;
QT_END_NAMESPACE

class RestoreLabel;

/// Editors for a few writable drive registers, each with its Restore arrow.
///
/// Behaves like the CONFIGURATION panel of VBDriveWizard: every editor remembers the
/// value the drive reported (the baseline), the arrow next to it shows while the
/// editor differs from that value, and a click on the arrow puts the baseline back.
/// A successful write makes the written value the new baseline.
///
/// The panel only holds values; reading and writing the registers is the caller's.
class RegisterPanel : public QObject
{
    Q_OBJECT

public:
    explicit RegisterPanel(QObject *parent = nullptr);

    /// Binds register `name` (a real32 register) to an editor and its arrow.
    void addBinding(const char *name, QDoubleSpinBox *editor, RestoreLabel *restore);

    QStringList names() const;
    bool contains(const QString &name) const;

    /// A value read from the drive: shown in the editor and taken as its baseline.
    void setDeviceValue(const QString &name, const RegisterValue &value);
    /// Forgets every baseline, e.g. when another actuator is selected. The editors
    /// keep showing their values until the new ones are read.
    void reset();
    /// Every register has been read since the last reset().
    bool isLoaded() const;

    /// Editors whose value differs from their baseline, as writes in drive units.
    RegisterWrites pendingWrites() const;
    /// The drive accepted `writes`; they become the baselines.
    void commit(const RegisterWrites &writes);

private:
    struct Binding
    {
        QString name;
        QDoubleSpinBox *editor = nullptr;
        RestoreLabel *restore = nullptr;
        /// The baseline as the editor shows it, i.e. clamped to its range and rounded
        /// to its decimals, so an unedited field never looks modified.
        double shown = 0.0;
        bool hasBaseline = false;
    };

    Binding *find(const QString &name);
    bool isModified(const Binding &binding) const;
    void refreshArrow(const Binding &binding);
    void showBaseline(Binding &binding, double value);

    QVector<Binding> m_bindings;
};

#endif // VBDA_UI_REGISTER_PANEL_H
