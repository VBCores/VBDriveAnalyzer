#ifndef VBDA_UI_TEST_RESULT_VIEW_H
#define VBDA_UI_TEST_RESULT_VIEW_H

#include "app_types.h"
#include "storage/csv_reader.h"
#include "storage/test_index.h"
#include "storage/test_params.h"
#include "ui/result_plot_controller.h"

#include <QString>
#include <QStringList>
#include <QVector>

/// One entry of the plot type combos (REQ-UI-RESULTS-06).
struct PlotKind
{
    /// Tells the plot apart from the others of its test and matches it with the same
    /// plot of another test in compare mode, e.g. "bode" or "sin:1.5"; not shown.
    QString id;
    /// Translated, as the combos list it.
    QString name;
    /// Untranslated, for file names.
    QString fileTag;
    /// The file of the test folder the plot is drawn from.
    QString csvFile;
    /// A recording over time, drawn for the quantity picked in the plot data combo;
    /// the combo is disabled for the others (REQ-UI-RESULTS-09).
    bool trajectory = true;
};

/// What one plot of a stored test shows, ready for ResultPlotController.
struct PlotPicture
{
    QString xLabel;
    /// One per panel, from the top.
    QStringList yLabels;
    /// The Y axes of the upper panel when it has several, from the first on the
    /// left (ResultPlotController::setValueAxes()); empty for one.
    QStringList axisLabels;
    /// How the Y axes are fitted (ResultPlotController::setValueScales()); empty
    /// for fitting them to the data.
    QVector<ResultPlotController::ValueScale> valueScales;
    QString keyColumn;
    /// Follows the X numbers of the measurement read-out, e.g. " s".
    QString xSuffix;
    /// Empty when the file has no data for the plot.
    QVector<ResultPlotController::Series> series;
    /// A value over a grid of two parameters, drawn instead of `series`; empty for
    /// every other plot.
    QVector<ResultPlotController::GridMap> maps;
};

/// How a stored test of one type is shown on the results card and in compare mode:
/// its title, the results worth listing and its plots. The tables themselves read
/// params.yaml the same way for every type.
class TestResultView
{
public:
    virtual ~TestResultView() = default;

    /// Translated name of the test type, for the card title.
    virtual QString title() const = 0;
    /// The numerical results worth showing; all of them unless the type says so.
    virtual QVector<storage::ParamValue> shownNumResults(const storage::TestParams &params) const;
    /// The quantities the plot data combo offers for the recordings of the type
    /// (REQ-UI-RESULTS-08).
    virtual QVector<PlotSignal> plotSignals() const;
    /// The plots of the test in `folder`, in the order the combo lists them.
    virtual QVector<PlotKind> plotKinds(const storage::TestParams &params,
                                        const QString &folder) const = 0;
    /// `kind` drawn from `table`, its csvFile, showing `signal` when it is a
    /// trajectory.
    virtual PlotPicture picture(const PlotKind &kind, const storage::CsvTable &table,
                                const storage::TestParams &params, PlotSignal signal,
                                AngleUnit unit) const = 0;
    /// Whether `other` can be put beside `main` in compare mode, beyond being of the
    /// same type; `reason` says why not.
    virtual bool canCompare(const storage::TestEntry &main, const storage::TestEntry &other,
                            QString *reason) const;
};

/// The view of `type`; null for a type whose results cannot be viewed yet.
const TestResultView *resultViewFor(TestType type);

#endif // VBDA_UI_TEST_RESULT_VIEW_H
