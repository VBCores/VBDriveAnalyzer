#include "ui/result_plot_controller.h"

#include "third_party/qcustomplot/qcustomplot.h"
#include "ui/theme_manager.h"

#include <QSaveFile>
#include <QTextStream>
#include <QVBoxLayout>

#include <cmath>

namespace {
constexpr double kAxisMargin = 1.05;
constexpr int kExportDpi = 96;
} // namespace

ResultPlotController::ResultPlotController(QObject *parent)
    : QObject(parent)
{
}

void ResultPlotController::setupPlot(QWidget *hostWidget)
{
    if (!hostWidget || m_initialized)
        return;

    // Constructor-parented, so the host adopts it without a setLayout() call.
    m_layout = new QVBoxLayout(hostWidget);
    m_layout->setContentsMargins(0, 0, 0, 0);

    m_plot = new QCustomPlot(hostWidget);
    m_plot->setPlottingHints(QCP::phFastPolylines | QCP::phCacheLabels);
    // Stored results are static, so the user gets to pan and zoom from the start.
    m_plot->setInteractions(QCP::iRangeDrag | QCP::iRangeZoom | QCP::iSelectPlottables);
    m_plot->legend->setVisible(true);

    m_layout->addWidget(m_plot);
    m_initialized = true;

    applySettings(m_settings);
    applyTheme(m_theme);
    retranslate();
}

void ResultPlotController::applySettings(const UiSettings &settings)
{
    m_settings = settings;
    if (!m_initialized)
        return;
    applyPens();
    applyTheme(m_theme);
}

void ResultPlotController::applyTheme(const QString &theme)
{
    m_theme = theme;
    if (!m_initialized)
        return;
    ThemeManager::applyPlotTheme(m_plot, theme, m_settings.plot_font_size);
    applyPens();
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void ResultPlotController::retranslate()
{
    if (!m_initialized)
        return;
    m_plot->xAxis->setLabel(m_xLabel);
    m_plot->yAxis->setLabel(m_yLabel);
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void ResultPlotController::setAxisLabels(const QString &xLabel, const QString &yLabel)
{
    m_xLabel = xLabel;
    m_yLabel = yLabel;
    retranslate();
}

void ResultPlotController::applyPens()
{
    if (!m_initialized)
        return;

    // Two datasets, two base colours, so a curve's test is readable without the
    // legend; within a dataset the reference is the same colour dashed, which keeps
    // a compare plot down to two hues instead of four.
    for (int i = 0; i < m_graphs.size() && i < m_series.size(); ++i) {
        const Series &series = m_series.at(i);
        const QColor colour = series.dataset == 0 ? ThemeManager::measuredColor(m_theme)
                                                  : ThemeManager::secondaryColor(m_theme);
        QPen pen(colour, m_settings.plot_line_width);
        if (series.reference)
            pen.setStyle(Qt::DashLine);
        m_graphs.at(i)->setPen(pen);
    }
}

void ResultPlotController::setSeries(const QVector<Series> &series)
{
    m_series = series;
    if (!m_initialized)
        return;

    m_plot->clearGraphs();
    m_graphs.clear();
    m_graphs.reserve(series.size());

    for (const Series &one : series) {
        QCPGraph *graph = m_plot->addGraph();
        graph->setName(one.name);
        graph->setAdaptiveSampling(true);
        // setData() sorts unless told the keys are already ascending; result files
        // are written in order, so the copy is spared.
        graph->setData(one.keys, one.values, true);
        m_graphs.push_back(graph);
    }

    applyPens();
    m_plot->legend->setVisible(series.size() > 1);
    rescaleAxes();
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

void ResultPlotController::rescaleAxes()
{
    if (!m_initialized || m_graphs.isEmpty())
        return;

    m_plot->rescaleAxes();

    // A flat trace rescales to a zero-height range, which QCustomPlot draws as a
    // single line with no room around it.
    for (QCPAxis *axis : {m_plot->xAxis, m_plot->yAxis}) {
        QCPRange range = axis->range();
        if (!std::isfinite(range.lower) || !std::isfinite(range.upper))
            continue;
        if (qFuzzyCompare(range.lower, range.upper)) {
            const double pad = qMax(1.0, std::abs(range.lower) * 0.2);
            axis->setRange(range.lower - pad, range.upper + pad);
        } else {
            const double centre = (range.lower + range.upper) / 2.0;
            const double half = (range.upper - range.lower) / 2.0 * kAxisMargin;
            axis->setRange(centre - half, centre + half);
        }
    }
}

void ResultPlotController::clear()
{
    m_series.clear();
    m_graphs.clear();
    if (!m_initialized)
        return;
    m_plot->clearGraphs();
    m_plot->legend->setVisible(false);
    m_plot->replot(QCustomPlot::rpQueuedReplot);
}

bool ResultPlotController::savePng(const QString &filePath, QString *error)
{
    if (!m_initialized) {
        if (error)
            *error = tr("The plot is not initialised.");
        return false;
    }

    // Export on the light theme so the image is usable in documents regardless of
    // the interface theme.
    ThemeManager::applyPlotTheme(m_plot, QStringLiteral("light"), m_settings.plot_font_size);
    m_plot->replot(QCustomPlot::rpImmediateRefresh);

    QImage image = m_plot->toPixmap().toImage();
    ThemeManager::applyPlotTheme(m_plot, m_theme, m_settings.plot_font_size);
    m_plot->replot(QCustomPlot::rpQueuedReplot);

    if (image.isNull()) {
        if (error)
            *error = tr("The plot could not be rendered.");
        return false;
    }
    const int dotsPerMeter = qRound(kExportDpi / 0.0254);
    image.setDotsPerMeterX(dotsPerMeter);
    image.setDotsPerMeterY(dotsPerMeter);
    if (!image.save(filePath, "PNG", -1)) {
        if (error)
            *error = tr("Could not write %1.").arg(filePath);
        return false;
    }
    return true;
}

bool ResultPlotController::saveCsv(const QString &filePath, QString *error)
{
    if (m_series.isEmpty()) {
        if (error)
            *error = tr("There is nothing to save.");
        return false;
    }

    QSaveFile file(filePath);
    if (!file.open(QIODevice::WriteOnly | QIODevice::Text)) {
        if (error)
            *error = tr("Could not write %1: %2").arg(filePath, file.errorString());
        return false;
    }

    QTextStream out(&file);
    out.setEncoding(QStringConverter::Utf8);
    out.setLocale(QLocale::c());
    out.setRealNumberNotation(QTextStream::SmartNotation);
    out.setRealNumberPrecision(12);

    // The curves of one plot share a key column only when they were sampled
    // together, which is not true across two tests, so each series gets its own
    // key column and the file stays a faithful dump of what is drawn.
    QStringList header;
    int rows = 0;
    for (const Series &series : m_series) {
        header << QStringLiteral("key_%1").arg(series.name) << series.name;
        rows = qMax(rows, series.keys.size());
    }
    out << header.join(QLatin1Char(',')) << '\n';

    for (int row = 0; row < rows; ++row) {
        QStringList cells;
        for (const Series &series : m_series) {
            if (row < series.keys.size()) {
                cells << QString::number(series.keys.at(row), 'g', 12)
                      << QString::number(series.values.at(row), 'g', 12);
            } else {
                cells << QString() << QString();
            }
        }
        out << cells.join(QLatin1Char(',')) << '\n';
    }

    if (!file.commit()) {
        if (error)
            *error = tr("Could not write %1: %2").arg(filePath, file.errorString());
        return false;
    }
    return true;
}
