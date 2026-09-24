#ifndef VBDA_UI_RESULT_PLOT_CONTROLLER_H
#define VBDA_UI_RESULT_PLOT_CONTROLLER_H

#include "app_types.h"

#include <QObject>
#include <QString>
#include <QVector>

QT_BEGIN_NAMESPACE
class QVBoxLayout;
class QWidget;
QT_END_NAMESPACE

class QCPGraph;
class QCustomPlot;

/// The chart on the results card and in compare mode.
///
/// Unlike LivePlotController this draws finished data: a test is read from disk and
/// handed over as complete series, so there is no clock, no buffer and no draw timer.
/// Compare mode is the same plot with series from two tests, told apart by `dataset`.
class ResultPlotController : public QObject
{
    Q_OBJECT

public:
    /// One curve. Keys are whatever the plot type is indexed by: seconds for a
    /// transient, hertz for a Bode plot, amperes for a k_t sweep.
    struct Series
    {
        QString name;
        QVector<double> keys;
        QVector<double> values;
        /// Reference trajectories are drawn dashed against the solid measured one.
        bool reference = false;
        /// 0 for the test being viewed, 1 for the one it is compared against.
        int dataset = 0;
    };

    explicit ResultPlotController(QObject *parent = nullptr);

    /// Builds the chart inside the placeholder widget from mainwindow.ui.
    void setupPlot(QWidget *hostWidget);

    void applySettings(const UiSettings &settings);
    void applyTheme(const QString &theme);
    /// QCustomPlot elements are not widgets and never receive QEvent::LanguageChange,
    /// so the axis labels are re-applied from here after a language change.
    void retranslate();

    /// Axis labels belong to the plot type, so the caller supplies them already
    /// translated and repeats the call from its own retranslate step.
    void setAxisLabels(const QString &xLabel, const QString &yLabel);

    void setSeries(const QVector<Series> &series);
    void clear();

    bool savePng(const QString &filePath, QString *error);
    bool saveCsv(const QString &filePath, QString *error);

private:
    void applyPens();
    void rescaleAxes();

    QCustomPlot *m_plot = nullptr;
    QVBoxLayout *m_layout = nullptr;
    QVector<QCPGraph *> m_graphs;
    QVector<Series> m_series;

    UiSettings m_settings;
    QString m_theme = QStringLiteral("dark");
    QString m_xLabel;
    QString m_yLabel;
    bool m_initialized = false;
};

#endif // VBDA_UI_RESULT_PLOT_CONTROLLER_H
