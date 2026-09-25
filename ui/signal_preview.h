#ifndef VBDA_UI_SIGNAL_PREVIEW_H
#define VBDA_UI_SIGNAL_PREVIEW_H

#include "app_types.h"

#include <QObject>
#include <QString>
#include <QVector>

QT_BEGIN_NAMESPACE
class QWidget;
QT_END_NAMESPACE

class QCPGraph;
class QCustomPlot;
struct FreqRespSpec;
struct TrajRespSpec;

/// The reference a test page is about to send, drawn before Run Test so the
/// conditions can be checked by eye. A static chart: one curve, no legend, no
/// interaction. Once the test runs, the page shows its live plot instead.
class SignalPreview : public QObject
{
    Q_OBJECT

public:
    /// A curve ready to draw: time in seconds and the reference in display units.
    struct Curve
    {
        QVector<double> t;
        QVector<double> value;
    };

    explicit SignalPreview(QObject *parent = nullptr);

    /// Builds the chart inside a bare placeholder widget from mainwindow.ui, the way
    /// LivePlotController does.
    void setupPlot(QWidget *hostWidget);
    void applySettings(const UiSettings &settings);

    void setCurve(const Curve &curve, const QString &valueLabel);
    void clear();

    /// Axis title for the quantity a Reference Value drives.
    static QString valueLabel(RefValue ref, AngleUnit unit);

    /// The whole Trajectory Response run: pause, the waveform, pause. `spec.amplitude`
    /// is taken as it should be shown.
    static Curve trajRespCurve(const TrajRespSpec &spec);
    /// The plan of a sweep: the frequency of every step over the time it runs, with
    /// a gap for the pause before it. Drawn against frequencyLabel().
    static Curve sweepCurve(const FreqRespSpec &spec);
    static QString frequencyLabel();

private:
    void applyTheme();

    QCustomPlot *m_plot = nullptr;
    QCPGraph *m_graph = nullptr;
    UiSettings m_settings;
};

#endif // VBDA_UI_SIGNAL_PREVIEW_H
