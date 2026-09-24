#ifndef VBDA_UI_RESULTS_CARD_CONTROLLER_H
#define VBDA_UI_RESULTS_CARD_CONTROLLER_H

#include "app_types.h"
#include "savefiledialog.h"
#include "storage/test_index.h"
#include "storage/test_params.h"

#include <QObject>
#include <QString>
#include <QStringList>

QT_BEGIN_NAMESPACE
class QComboBox;
class QLabel;
class QTableWidget;
QT_END_NAMESPACE

class ResultPlotController;
class TransientLoader;

/// The results card, page2_results: the header, the two tables and the plot of one
/// stored test (REQ-UI-RESULTS-01...10).
///
/// Only Trajectory Response has a card so far. params.yaml is read on opening, the
/// recording in the background, with "Loading..." on the plot meanwhile.
class ResultsCardController : public QObject
{
    Q_OBJECT

public:
    /// The widgets of page2_results the card fills; they belong to the main window.
    struct Widgets
    {
        QLabel *title = nullptr;
        QLabel *model = nullptr;
        QLabel *testName = nullptr;
        QLabel *date = nullptr;
        QLabel *time = nullptr;
        QLabel *comment = nullptr;
        QTableWidget *conditions = nullptr;
        QTableWidget *numResults = nullptr;
        QComboBox *plotType = nullptr;
        QComboBox *plotData = nullptr;
        QLabel *pointX = nullptr;
        QLabel *pointY = nullptr;
        QLabel *distanceX = nullptr;
        QLabel *distanceY = nullptr;
    };

    ResultsCardController(const Widgets &widgets, ResultPlotController *plot,
                          QObject *parent = nullptr);

    /// Shows `entry`. Problems with its params.yaml are reported through warning().
    void open(const storage::TestEntry &entry);
    void close();
    /// The open test was renamed; the card follows it to its new folder.
    void updateEntry(const storage::TestEntry &entry);

    bool hasTest() const { return m_hasTest; }
    /// The recording has been read and is on the plot.
    bool isLoaded() const;
    const storage::TestEntry &entry() const { return m_entry; }
    const storage::TestParams &params() const { return m_params; }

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
    /// The card was opened, loaded or closed.
    void stateChanged();

private:
    void onLoaded();
    void showHeader();
    void fillTables();
    void fillTable(QTableWidget *table, const QVector<storage::ParamValue> &values,
                   const QStringList &skip);
    void fillCombos();
    PlotSignal selectedSignal() const;
    /// The plot as the card's state has it: loading, an error or the selected quantity.
    void refreshPlot();
    /// Puts `signal` of the recording on the plot, or says why there is nothing.
    void showSignal(PlotSignal signal);

    Widgets m_ui;
    ResultPlotController *m_plot = nullptr;
    TransientLoader *m_loader = nullptr;

    storage::TestEntry m_entry;
    storage::TestParams m_params;
    bool m_hasTest = false;

    AngleUnit m_angleUnit = AngleUnit::Radians;
    int m_decimals = 3;
};

#endif // VBDA_UI_RESULTS_CARD_CONTROLLER_H
