#include "ui/register_panel.h"

#include "ui/restore_label.h"

#include <QDoubleSpinBox>
#include <QSignalBlocker>

#include <cmath>

RegisterPanel::RegisterPanel(QObject *parent)
    : QObject(parent)
{
}

void RegisterPanel::addBinding(const char *name, QDoubleSpinBox *editor, RestoreLabel *restore)
{
    Binding binding;
    binding.name = QString::fromLatin1(name);
    binding.editor = editor;
    binding.restore = restore;
    m_bindings.append(binding);

    const QString key = binding.name;
    connect(editor, &QDoubleSpinBox::valueChanged, this, [this, key] {
        if (Binding *b = find(key))
            refreshArrow(*b);
    });
    connect(restore, &RestoreLabel::clicked, this, [this, key] {
        Binding *b = find(key);
        if (b && b->hasBaseline)
            b->editor->setValue(b->shown);
    });
    restore->setVisible(false);
}

QStringList RegisterPanel::names() const
{
    QStringList result;
    for (const Binding &binding : m_bindings)
        result << binding.name;
    return result;
}

bool RegisterPanel::contains(const QString &name) const
{
    for (const Binding &binding : m_bindings) {
        if (binding.name == name)
            return true;
    }
    return false;
}

RegisterPanel::Binding *RegisterPanel::find(const QString &name)
{
    for (Binding &binding : m_bindings) {
        if (binding.name == name)
            return &binding;
    }
    return nullptr;
}

void RegisterPanel::showBaseline(Binding &binding, double value)
{
    {
        const QSignalBlocker blocker(binding.editor);
        binding.editor->setValue(value);
    }
    // Read back rather than kept: setValue() clamps and rounds.
    binding.shown = binding.editor->value();
    binding.hasBaseline = true;
    refreshArrow(binding);
}

void RegisterPanel::setDeviceValue(const QString &name, const RegisterValue &value)
{
    Binding *binding = find(name);
    if (!binding)
        return;
    const double v = value.toDouble();
    if (!std::isfinite(v))
        return;  // an unset register has no value the editor could show
    showBaseline(*binding, v);
}

void RegisterPanel::reset()
{
    for (Binding &binding : m_bindings) {
        binding.hasBaseline = false;
        binding.restore->setVisible(false);
    }
}

bool RegisterPanel::isLoaded() const
{
    for (const Binding &binding : m_bindings) {
        if (!binding.hasBaseline)
            return false;
    }
    return !m_bindings.isEmpty();
}

bool RegisterPanel::isModified(const Binding &binding) const
{
    if (!binding.hasBaseline)
        return false;
    // Half of the last shown digit: anything smaller cannot be told apart on screen.
    const double resolution = 0.5 * std::pow(10.0, -binding.editor->decimals());
    return std::abs(binding.editor->value() - binding.shown) > resolution;
}

void RegisterPanel::refreshArrow(const Binding &binding)
{
    binding.restore->setVisible(isModified(binding));
}

RegisterWrites RegisterPanel::pendingWrites() const
{
    RegisterWrites writes;
    for (const Binding &binding : m_bindings) {
        if (isModified(binding))
            writes.append({binding.name, RegisterValue::fromReal32(binding.editor->value())});
    }
    return writes;
}

void RegisterPanel::commit(const RegisterWrites &writes)
{
    for (const RegisterWrite &write : writes) {
        if (Binding *binding = find(write.first))
            showBaseline(*binding, write.second.toDouble());
    }
}
