#ifndef VBDA_UI_TRANSIENT_LOADER_H
#define VBDA_UI_TRANSIENT_LOADER_H

#include "storage/csv_reader.h"

#include <QFutureWatcher>
#include <QObject>
#include <QString>

/// Reads a CSV file of a stored test in the background, e.g. transient_response.csv
/// or one step of a frequency sweep: a long run is a million rows, and reading it
/// must not freeze the window.
///
/// A load that is overtaken by another one, or cancelled, is dropped when it
/// finishes, so only the test asked for last ever arrives.
class TransientLoader : public QObject
{
    Q_OBJECT

public:
    explicit TransientLoader(QObject *parent = nullptr);

    /// Starts reading the file at `filePath`; finished() follows.
    void load(const QString &filePath);
    /// Forgets the recording, and any load still running.
    void cancel();

    bool isLoading() const { return m_loading; }
    bool isLoaded() const { return m_loaded; }
    /// Why the recording could not be read, said briefly for the middle of a plot.
    const QString &error() const { return m_error; }
    const storage::CsvTable &table() const { return m_table; }
    /// The file loaded or being loaded; empty after cancel().
    const QString &path() const { return m_path; }

signals:
    /// The recording was read, or error() says why not.
    void finished();

private:
    struct Result
    {
        int generation = 0;
        storage::CsvTable table;
        QString error;
        bool ok = false;
    };

    void onFinished();

    QFutureWatcher<Result> *m_watcher = nullptr;
    /// Tells the current load apart from one that was overtaken.
    int m_generation = 0;
    bool m_loading = false;
    bool m_loaded = false;
    QString m_path;
    QString m_error;
    storage::CsvTable m_table;
};

#endif // VBDA_UI_TRANSIENT_LOADER_H
