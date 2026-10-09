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
struct GetKtSpec;
struct TorqueDevSpec;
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

    /// `highlight` is shaded down to zero under the curve, a NaN closing each patch.
    void setCurve(const Curve &curve, const QString &valueLabel, const Curve &highlight = {});
    void clear();

    /// Axis title for the quantity a Reference Value drives.
    static QString valueLabel(RefValue ref, AngleUnit unit);

    /// The whole Trajectory Response run: pause, the waveform, pause. `spec.amplitude`
    /// is taken as it should be shown.
    static Curve trajRespCurve(const TrajRespSpec &spec);
    /// The plan of a sweep: the frequency of every sine over the time it runs, with
    /// gaps for the pauses. Drawn against frequencyLabel().
    static Curve sweepCurve(const FreqRespSpec &spec);
    static QString frequencyLabel();
    /// The current set-point of a whole Get k_t run, drawn against currentLabel().
    static Curve getKtCurve(const GetKtSpec &spec);
    /// The averaging windows of a Get k_t run, as a highlight for getKtCurve().
    static Curve getKtWindows(const GetKtSpec &spec);
    static QString currentLabel();
    /// The torque set-point of a whole Torque Deviation run, drawn against
    /// valueLabel(RefValue::Torque).
    static Curve torqueDevCurve(const TorqueDevSpec &spec);
    /// The averaging windows of a Torque Deviation run, as a highlight for
    /// torqueDevCurve().
    static Curve torqueDevWindows(const TorqueDevSpec &spec);

private:
    void applyTheme();

    QCustomPlot *m_plot = nullptr;
    QCPGraph *m_graph = nullptr;
    QCPGraph *m_highlight = nullptr;
    UiSettings m_settings;
};

#endif // VBDA_UI_SIGNAL_PREVIEW_H
