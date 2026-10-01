#ifndef VBDA_UI_COMPARE_CONTROLLER_H
#define VBDA_UI_COMPARE_CONTROLLER_H

#include "app_types.h"
#include "savefiledialog.h"
#include "storage/test_index.h"
#include "storage/test_params.h"
#include "ui/test_result_view.h"

#include <QObject>
#include <QString>
#include <QStringList>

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
/// The plot type combo offers the plots both tests have (REQ-UI-CMP-09).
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
    /// Whatever is shown has been read: the main recording, and the second one if
    /// a second test is there.
    bool isLoaded() const;

    void setAngleUnit(AngleUnit unit);
    void setDecimals(int decimals);
    /// Recolours the tests' names and columns after the plot took a new theme.
    void applyTheme();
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
        QVector<PlotKind> kinds;
    };

    /// What one side has to draw from: its file, or why there is none yet.
    struct SideData
    {
        const storage::CsvTable *table = nullptr;
        QString error;
        bool loading = false;
    };

    /// One file of All Plots: a plot of the tests with the quantity it shows.
    struct PlotJob
    {
        int kind = 0;
        PlotSignal signal = PlotSignal::Position;
    };

    /// Reads the params.yaml of side `index` and the plots it has.
    void load(int index, const storage::TestEntry &entry);
    /// Forgets side `index`, keeping its loader.
    void reset(int index);
    /// Starts reading, for each side, the file of the plot picked.
    void loadCurrentKind();
    void onLoaded();
    /// Header, tables and plot again, after either side changed.
    void refreshAll();
    void showHeader();
    void showHeader(const HeaderWidgets &labels, const Test &test);
    /// The name of test `index` in the colour of its curves and bold; plain for -1.
    void colorName(QLabel *label, int index) const;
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
    /// The values of each test in the colour of its curves.
    void colorColumns(QTableWidget *table) const;
    void fillCombos();
    /// The plot data combo with the quantities of the main test's type, keeping the
    /// one picked when it is still there.
    void fillPlotData();
    /// The plots both tests have, in the main test's order, keeping the one picked.
    void fillPlotTypes();
    void onPlotTypeChanged();
    const PlotKind *currentKind() const;
    PlotSignal selectedSignal() const;
    void refreshPlot();
    /// Puts `kind` of both tests on the plot, or says why there is nothing.
    void showPicture(const PlotKind &kind, PlotSignal signal, const SideData sides[2]);
    void showMeasurement();
    /// The test's name as the legend and the column headers show it.
    QString displayName(const Test &test) const;
    QVector<PlotJob> allPlotJobs() const;
    QString plotFileBase(const PlotKind &kind, PlotSignal signal) const;

    Widgets m_ui;
    ResultPlotController *m_plot = nullptr;
    Test m_tests[2];
    /// The view of the main test's type; the second test is of the same type.
    const TestResultView *m_view = nullptr;
    /// What the plot type combo lists.
    QVector<PlotKind> m_kinds;
    QString m_xSuffix = QStringLiteral(" s");
    ResizableColumns *m_conditionsColumns = nullptr;
    ResizableColumns *m_numResultsColumns = nullptr;

    AngleUnit m_angleUnit = AngleUnit::Radians;
    int m_decimals = 3;
};

#endif // VBDA_UI_COMPARE_CONTROLLER_H
