#ifndef VBDA_UI_TRAJ_RESP_VIEW_H
#define VBDA_UI_TRAJ_RESP_VIEW_H

#include "app_types.h"
#include "savefiledialog.h"
#include "storage/csv_reader.h"
#include "storage/test_index.h"
#include "storage/test_params.h"
#include "ui/result_plot_controller.h"

#include <QString>
#include <QVector>

#include <optional>

QT_BEGIN_NAMESPACE
class QTableWidget;
QT_END_NAMESPACE

class TestResultView;

/// How a stored Trajectory Response test is shown: the values of its tables, the
/// curves of its plot and the names its plots are saved under. Shared by the
/// results card and compare mode, so one test reads the same in both.
///
/// The helpers for tables, values, quantities and file names serve the other test
/// types too: every card reads params.yaml and draws recordings the same way.
namespace traj_resp_view {

/// The results view of Trajectory Response tests.
const TestResultView &resultView();

/// The quantities of a transient recording, in the order the plot data combos list
/// them (REQ-UI-RESULTS-08).
const QVector<PlotSignal> &plotSignals();
/// Translated name of a quantity, as the plot data combos show it.
QString signalName(PlotSignal signal);
/// Untranslated name of a quantity for file names, which are data rather than
/// interface.
QString fileTag(PlotSignal signal);
/// The one plot type of a Trajectory Response test, translated.
QString plotTypeName();
/// The same, for file names.
QString plotTypeTag();

/// Characters a file name cannot hold, and blanks, become underscores (REQ-SAVE-06).
QString safeFileName(const QString &text);
QString extensionFor(SaveFileDialog::Format format);
/// Folder for All Plots: the path given, or the folder of a file path.
QString allPlotsFolder(const QString &path);

/// Reads the params.yaml of `entry`. When it cannot be read, `out` still carries
/// the name, date and time from the list. `warning` is set when the user should be
/// told: the file is unreadable, or of a schema version this program does not know
/// (REQ-FS-11), in which case what could be read is shown anyway.
void readParams(const storage::TestEntry &entry, storage::TestParams *out, QString *warning);

/// Reference Value of the test; Position when the file does not say.
RefValue refValue(const storage::TestParams &params);
std::optional<TrajForm> trajForm(const storage::TestParams &params);
/// The numerical results worth showing: only the section of the waveform that was
/// run counts (REQ-TR-09); older files carry all three, with the others zeroed.
QVector<storage::ParamValue> shownNumResults(const storage::TestParams &params);

/// A number with `decimals` places and no trailing zeros; a value too small for
/// them keeps a few significant digits instead of reading as zero.
QString formatNumber(double value, int decimals);
/// A value of params.yaml as a table shows it: enumerations by name, numbers in the
/// display unit with the unit after them, and a dash for nothing.
QString formatValue(const storage::ParamValue &value, RefValue ref, AngleUnit unit,
                    int decimals);
/// What a table shows for a missing value.
QString noValue();

/// Widens `table` to show its columns in full, so the metric names are not elided;
/// the page layout gives the table the room it asks for, up to `maxWidth`.
void fitTableWidth(QTableWidget *table, int maxWidth);

/// The rows of `keys` with a finite key, in ascending key order: a curve takes its
/// points sorted, and measured points, e.g. one per current step, need not be.
QVector<int> sortedRows(const QVector<double> &keys);
/// The values of `column` at `rows`; NaN for a row the column does not have.
QVector<double> pickRows(const QVector<double> &column, const QVector<int> &rows);

/// One quantity of a recording, ready for ResultPlotController.
struct SignalPlot
{
    QString xLabel;
    QString yLabel;
    QString keyColumn;
    /// Measured, then its reference when the test drove one, then the DYN-200
    /// torque; empty when the recording has no data of the quantity.
    QVector<ResultPlotController::Series> series;
};

SignalPlot signalPlot(const storage::CsvTable &table, const storage::TestParams &params,
                      PlotSignal signal, AngleUnit unit);

} // namespace traj_resp_view

#endif // VBDA_UI_TRAJ_RESP_VIEW_H
