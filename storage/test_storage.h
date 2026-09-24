#ifndef STORAGE_TEST_STORAGE_H
#define STORAGE_TEST_STORAGE_H

#include "app_types.h"

#include <QByteArray>
#include <QDateTime>
#include <QSaveFile>
#include <QString>
#include <QStringList>

#include <memory>

QT_BEGIN_NAMESPACE
class QObject;
class QValidator;
QT_END_NAMESPACE

/// The on-disk layout of recent_tests shared by every test type: folder names, test
/// names and the CSV format (REQ-FS-01...16).
namespace storage {

/// Version of the params.yaml layout written by this program.
inline constexpr int kSchemaVersion = 1;
/// Longest test name accepted, which keeps folder names well inside NAME_MAX.
inline constexpr int kMaxTestNameLength = 64;

/// Subfolder of recent_tests for a test type; also the test_type key in params.yaml.
/// Part of the file format, never translated.
QString testTypeFolder(TestType type);

/// The name a test gets when its name field is left empty.
QString defaultTestName();

/// A test name as it is stored: trimmed, and the default when that leaves nothing.
QString effectiveTestName(const QString &typed);

/// Keeps a test name field to characters a Linux file name can hold: no / \ : * ? "
/// < > |, no control characters, no leading dot, at most kMaxTestNameLength
/// characters. Invalid characters simply cannot be typed.
QValidator *createTestNameValidator(QObject *parent);

/// The same rule for a name that did not come through a validated field, e.g. from
/// a rename dialog. An empty name is not valid here.
bool isValidTestName(const QString &name);

/// Creates recent_tests/<type>/<name>_<yyyy-MM-dd_HHmmss>, adding _2, _3... when that
/// folder already exists, and returns its path. Empty on failure, with `error` set.
QString createTestFolder(const QString &root, TestType type, const QString &testName,
                         const QDateTime &started, QString *error);

/// "Could not write <path>: <reason>", for any file of a test.
QString writeError(const QString &path, const QString &reason);

/// Writes a CSV the way every test file is written: UTF-8, a header line, comma
/// separators without spaces, a dot as the decimal separator, no blank line at the
/// end. A non-finite value becomes an empty cell: it was not measured.
class CsvWriter
{
public:
    explicit CsvWriter(const QString &path);
    ~CsvWriter();

    bool open(const QStringList &header, QString *error);
    /// `decimals` < 0 writes nine significant digits, anything else fixed-point.
    void addValue(double value, int decimals = -1);
    void endRow();
    /// Commits the file; nothing is left on disk if any step failed.
    bool commit(QString *error);

private:
    void flushIfLarge();

    std::unique_ptr<QSaveFile> m_file;
    QByteArray m_buffer;
    bool m_rowStarted = false;
};

} // namespace storage

#endif // STORAGE_TEST_STORAGE_H
