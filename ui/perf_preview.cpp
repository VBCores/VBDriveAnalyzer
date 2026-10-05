#include "ui/perf_preview.h"

#include "control/performance.h"
#include "core/units.h"
#include "ui/theme_manager.h"

#include <QCoreApplication>

namespace {

class PerfPreview
{
    Q_DECLARE_TR_FUNCTIONS(PerfPreview)
};

QString number(double value)
{
    return QString::number(value, 'g', 4);
}

QString current(double value)
{
    return QString::number(value, 'f', 2);
}

QString seconds(double value)
{
    return PerfPreview::tr("%1 s").arg(number(value));
}

} // namespace

namespace perf_preview {

Preview build(const PerfConditions &conditions, AngleUnit unit, bool stallLimitedByMaxI,
              const QString &theme)
{
    const QString secondary = ThemeManager::secondaryTextColor(theme).name();
    const QString rule = QStringLiteral("border-bottom: 1px solid %1;")
                                 .arg(ThemeManager::gridColor(theme).name());
    const QString cell = QStringLiteral("<td style=\"%1\">%2</td>");
    const QString numeric = rule + QStringLiteral(" white-space: nowrap;");

    Preview out;
    QString rows;
    // gear and kt only scale the command, not the timing.
    const auto addRow = [&](PerfStage stage, const QString &name, const QString &bench,
                            const QStringList &setpoints) {
        const PerfStageSpec spec = performance::stageSpec(conditions, stage, 1.0, 1.0);
        ++out.stageCount;
        out.duration += spec.duration();
        QStringList lines;
        for (const QString &line : setpoints)
            lines << line.toHtmlEscaped();
        rows += QStringLiteral("<tr>")
                + cell.arg(rule,
                           QStringLiteral("<b>%1</b><br><span style=\"color:%2\">%3</span>")
                                   .arg(name.toHtmlEscaped(), secondary, bench.toHtmlEscaped()))
                + cell.arg(rule, lines.join(QStringLiteral("<br>")))
                + cell.arg(numeric, QString::number(spec.stepCount()))
                + cell.arg(numeric, seconds(spec.duration()).toHtmlEscaped())
                + QStringLiteral("</tr>");
    };

    const QString velocity = PerfPreview::tr("%1 %2 %3 · Kd %4")
                                     .arg(QChar(0x03C9))
                                     .arg(number(units::fromRadians(conditions.refVelocity, unit)))
                                     .arg(units::angularVelocityUnitText(unit))
                                     .arg(number(conditions.kd));
    if (conditions.stageNoLoad)
        addRow(PerfStage::NoLoad, PerfPreview::tr("No-load"), PerfPreview::tr("Free shaft"),
               {velocity});
    if (conditions.stageLoaded) {
        addRow(PerfStage::Loaded, PerfPreview::tr("Loaded"),
               PerfPreview::tr("Brake, torque sensor"),
               {PerfPreview::tr("Brake %1 → %2 A, step %3 A")
                        .arg(current(conditions.firstBrakeCurrent),
                             current(conditions.lastBrakeCurrent),
                             current(conditions.stepBrakeCurrent)),
                velocity});
    }
    if (conditions.stageStall) {
        const PerfStageSpec stall = performance::stageSpec(conditions, PerfStage::Stall, 1.0, 1.0);
        QStringList setpoints = {PerfPreview::tr("Motor current %1 → %2 A, %3 each")
                                         .arg(current(stall.stallCurrents.front()),
                                              current(stall.stallCurrents.back()),
                                              seconds(stall.holdTime))};
        if (stallLimitedByMaxI)
            setpoints << PerfPreview::tr("Limited by max_i");
        addRow(PerfStage::Stall, PerfPreview::tr("Stall"),
               PerfPreview::tr("Locked shaft, torque sensor"), setpoints);
    }

    QString header;
    for (const QString &title : {PerfPreview::tr("Stage"), PerfPreview::tr("Set-points"),
                                 PerfPreview::tr("Steps"), PerfPreview::tr("Duration")}) {
        header += QStringLiteral("<th align=\"left\" style=\"color:%1; %2\">%3</th>")
                          .arg(secondary, rule, title.toHtmlEscaped());
    }
    out.html = QStringLiteral("<table width=\"100%\" cellspacing=\"0\" cellpadding=\"5\" "
                              "style=\"border-collapse: collapse\"><tr>%1</tr>%2</table>")
                       .arg(header, rows);
    return out;
}

} // namespace perf_preview
