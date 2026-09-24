#ifndef STORAGE_TEST_INDEX_H
#define STORAGE_TEST_INDEX_H

#include "app_types.h"

#include <QDateTime>
#include <QString>
#include <QVector>

#include <optional>

/// The stored tests as a list: finding them under recent_tests, renaming and
/// deleting them (REQ-FS-19...23). Only params.yaml is read here; the CSV files are
/// left for the results card.
namespace storage {

struct TestEntry
{
    TestType type = TestType::TrajResp;
    QString folder; ///< absolute path of the test's folder
    QString testName;
    QString date; ///< as params.yaml has it, yyyy-MM-dd
    QString time; ///< as params.yaml has it, HH:mm:ss
    /// Start of the test; the list is sorted on it. Taken from date and time, or
    /// from the folder when they cannot be read.
    QDateTime started;
    bool interrupted = false;
    int schemaVersion = 0;
    /// Waveform of a Trajectory Response test; only tests of one waveform are
    /// compared. Empty for other types and when the file does not say.
    std::optional<TrajForm> trajForm;
};

/// Every readable test under `root`, of every type. A folder without a readable
/// params.yaml is left out and reported in the log (REQ-FS-20).
QVector<TestEntry> scanRecentTests(const QString &root);

/// The entry of one test folder, e.g. a test that has just been saved.
std::optional<TestEntry> readTestEntry(const QString &folder, TestType type, QString *error);

/// Renames a test: the folder keeps its date and time suffix and only the name part
/// changes, and conditions.test_name in params.yaml follows. Nothing changes when
/// the new folder already exists or params.yaml cannot be rewritten. Returns the
/// renamed entry.
std::optional<TestEntry> renameTest(const TestEntry &entry, const QString &newName,
                                    QString *error);

/// Deletes the test's folder for good; nothing goes to the trash.
bool deleteTest(const TestEntry &entry, QString *error);

} // namespace storage

#endif // STORAGE_TEST_INDEX_H
