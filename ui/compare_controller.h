#ifndef VBDA_UI_COMPARE_CONTROLLER_H
#define VBDA_UI_COMPARE_CONTROLLER_H

#include "app_types.h"
#include "savefiledialog.h"
#include "storage/test_index.h"
#include "storage/test_params.h"

#include <QObject>
#include <QString>
#include <QStringList>

#include <optional>

QT_BEGIN_NAMESPACE
class QComboBox;
class QLabel;
class QTableWidget;
QT_END_NAMESPACE

class ResizableColumns;
class ResultPlotController;
class TransientLoader;

/// Compare mode, page3_compare: two stored tests of one type side by side, in the
/// header, in the two tables and on one plot (REQ-UI-CMP-01...10).
///
/// The main test is the one whose card Compare was pressed on; the second is picked
/// in the list afterwards and can be replaced or taken away while the page is open.
/// Only Trajectory Response can be compared so far.
class CompareController : public QObject
{
    Q_OBJECT

public:
    /// The header labels of one test.
    struct HeaderWidgets
    {
        QLabel *name = nullptr;
        QLabel *date = nullptr;
        QLabel *time = nullptr;
        QLabel *comment = nullptr;
    };

    /// The widgets of page3_compare the controller fills; they belong to the main
    /// window.
    struct Widgets
    {
        QLabel *title = nullptr;
        HeaderWidgets test1;
        HeaderWidgets test2;
        QTableWidget *conditions = nullptr;
        QTableWidget *numResults = nullptr;
        QComboBox *plotType = nullptr;
        QComboBox *plotData = nullptr;
        QLabel *pointX = nullptr;
        QLabel *pointY = nullptr;
        QLabel *distanceX = nullptr;
        QLabel *distanceY = nullptr;
    };

    CompareController(const Widgets &widgets, ResultPlotController *plot,
                      QObject *parent = nullptr);

    /// Starts a comparison with `entry` as the main test and no second one yet.
    void open(const storage::TestEntry &entry);
    /// Puts `entry` beside the main test, in place of any second test before it.
    void setSecond(const storage::TestEntry &entry);
    void clearSecond();
    void close();
    /// The test in `oldFolder` was renamed to `renamed`; either side follows it.
    void updateEntry(const QString &oldFolder, const storage::TestEntry &renamed);

    bool isOpen() const { return m_tests[0].present; }
    bool hasSecond() const { return m_tests[1].present; }
    const storage::TestEntry &mainEntry() const { return m_tests[0].entry; }
    const storage::TestEntry &secondEntry() const { return m_tests[1].entry; }
    /// Waveform of the main test, which the second one must share; empty when its
    /// params.yaml does not say.
    std::optional<TrajForm> trajForm() const;
    /// Whatever is shown has been read: the main recording, and the second one if
    /// a second test is there.
    bool isLoaded() const;

    void setAngleUnit(AngleUnit unit);
    void setDecimals(int decimals);
    /// Everything retranslateUi() resets or QEvent::LanguageChange does not reach.
    void retranslate();

    /// Base name offered in the save dialog.
    QString suggestedFileName() const;
    /// The files save() would write, so the caller can ask before overwriting.
    QStringList plannedFiles(const SaveFileDialog::Options &options) const;
    bool save(const SaveFileDialog::Options &options, QString *error);

signals:
    void warning(const QString &text);
    /// A test was put in or taken out, a recording arrived, or the page was closed.
    void stateChanged();

private:
    /// One side of the comparison.
    struct Test
    {
        storage::TestEntry entry;
        storage::TestParams params;
        TransientLoader *loader = nullptr;
        bool present = false;
    };

    /// Reads the params.yaml of side `index` and starts reading its recording.
    void load(int index, const storage::TestEntry &entry);
    void onLoaded();
    /// Header, tables and plot again, after either side changed.
    void refreshAll();
    void showHeader();
    void showHeader(const HeaderWidgets &labels, const Test &test);
    void fillTables();
    void fillTable(QTableWidget *table, const QVector<storage::ParamValue> &first,
                   const QVector<storage::ParamValue> &second, const QStringList &skip);
    /// Test 2 - Test 1 in the unit both are shown in, with the change in percent of
    /// Test 1; empty when the values cannot be subtracted.
    QString difference(const QString &path, const storage::ParamValue *first,
                       const storage::ParamValue *second) const;
    /// Whether a row shows two different values and is set in bold.
    bool differs(const QString &path, const storage::ParamValue *first,
                 const storage::ParamValue *second) const;
    void fillCombos();
    PlotSignal selectedSignal() const;
    void refreshPlot();
    /// Puts `signal` of both recordings on the plot, or says why there is nothing.
    void showSignal(PlotSignal signal);
    /// The test's name as the legend and the column headers show it.
    QString displayName(const Test &test) const;

    Widgets m_ui;
    ResultPlotController *m_plot = nullptr;
    Test m_tests[2];
    ResizableColumns *m_conditionsColumns = nullptr;
    ResizableColumns *m_numResultsColumns = nullptr;

    AngleUnit m_angleUnit = AngleUnit::Radians;
    int m_decimals = 3;
};

#endif // VBDA_UI_COMPARE_CONTROLLER_H
