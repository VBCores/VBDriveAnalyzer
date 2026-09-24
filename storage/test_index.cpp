#include "storage/test_index.h"

#include "storage/test_params.h"
#include "storage/test_storage.h"

#include <QCoreApplication>
#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QRegularExpression>
#include <QSaveFile>
#include <QtDebug>

#include <cmath>

namespace storage {

namespace {

const QString kParamsFile = QStringLiteral("params.yaml");

QString tr(const char *text)
{
    return QCoreApplication::translate("storage", text);
}

/// The date and time part of a folder name, `2026-09-24_150012` and an optional
/// `_2` collision suffix; the prototype's examples carry the date alone.
QString timestampSuffix(const QString &folderName)
{
    static const QRegularExpression pattern(
            QStringLiteral("_(\\d{4}-\\d{2}-\\d{2}(?:_\\d{6})?(?:_\\d+)?)$"));
    const QRegularExpressionMatch match = pattern.match(folderName);
    return match.hasMatch() ? match.captured(1) : QString();
}

/// A YAML double-quoted scalar. The name validator already keeps quotes and
/// backslashes out, so this is belt and braces.
QString quoted(const QString &text)
{
    QString escaped = text;
    escaped.replace(QLatin1Char('\\'), QStringLiteral("\\\\"));
    escaped.replace(QLatin1Char('"'), QStringLiteral("\\\""));
    return QLatin1Char('"') + escaped + QLatin1Char('"');
}

/// params.yaml with conditions.test_name replaced. The file is edited as text, line
/// by line, so its layout, quoting and comments stay exactly as they were.
QByteArray withTestName(const QByteArray &original, const QString &name)
{
    QStringList lines = QString::fromUtf8(original).split(QLatin1Char('\n'));
    static const QRegularExpression sectionStart(QStringLiteral("^conditions\\s*:"));
    static const QRegularExpression nameLine(QStringLiteral("^(\\s+)test_name\\s*:"));
    const QString value = quoted(name);

    int section = -1;
    for (int i = 0; i < lines.size(); ++i) {
        if (sectionStart.match(lines.at(i)).hasMatch()) {
            section = i;
            break;
        }
    }
    if (section < 0) {
        if (!lines.isEmpty() && lines.last().isEmpty())
            lines.removeLast();
        lines << QStringLiteral("conditions:") << QStringLiteral("  test_name: ") + value
              << QString();
        return lines.join(QLatin1Char('\n')).toUtf8();
    }

    for (int i = section + 1; i < lines.size(); ++i) {
        const QString &line = lines.at(i);
        // The section ends at the next key that is not indented.
        if (!line.isEmpty() && !line.at(0).isSpace() && !line.startsWith(QLatin1Char('#')))
            break;
        const QRegularExpressionMatch match = nameLine.match(line);
        if (match.hasMatch()) {
            lines[i] = match.captured(1) + QStringLiteral("test_name: ") + value;
            return lines.join(QLatin1Char('\n')).toUtf8();
        }
    }
    lines.insert(section + 1, QStringLiteral("  test_name: ") + value);
    return lines.join(QLatin1Char('\n')).toUtf8();
}

bool writeFile(const QString &path, const QByteArray &bytes, QString *error)
{
    QSaveFile file(path);
    if (!file.open(QIODevice::WriteOnly) || file.write(bytes) != bytes.size() || !file.commit()) {
        if (error)
            *error = writeError(path, file.errorString());
        return false;
    }
    return true;
}

} // namespace

std::optional<TestEntry> readTestEntry(const QString &folder, TestType type, QString *error)
{
    TestParams params;
    if (!readTestParams(QDir(folder).filePath(kParamsFile), &params, error))
        return std::nullopt;

    TestEntry entry;
    entry.type = type;
    entry.folder = QDir(folder).absolutePath();
    entry.testName = params.testName.isEmpty() ? QFileInfo(folder).fileName() : params.testName;
    entry.date = params.date;
    entry.time = params.time;
    entry.interrupted = params.interrupted;
    entry.schemaVersion = params.schemaVersion;
    if (type == TestType::TrajResp) {
        const std::optional<double> form = params.conditionNumber(QStringLiteral("traj_form"));
        if (form && *form >= static_cast<int>(TrajForm::Square)
            && *form <= static_cast<int>(TrajForm::Triangle) && *form == std::floor(*form)) {
            entry.trajForm = static_cast<TrajForm>(static_cast<int>(*form));
        }
    }

    const QDate date = QDate::fromString(params.date, QStringLiteral("yyyy-MM-dd"));
    QTime time = QTime::fromString(params.time, QStringLiteral("HH:mm:ss"));
    if (!time.isValid())
        time = QTime(0, 0);
    entry.started = date.isValid() ? QDateTime(date, time) : QFileInfo(folder).lastModified();
    return entry;
}

QVector<TestEntry> scanRecentTests(const QString &root)
{
    QVector<TestEntry> entries;
    for (int i = 0; i < kTestTypeCount; ++i) {
        const auto type = static_cast<TestType>(i);
        const QDir typeDir(QDir(root).filePath(testTypeFolder(type)));
        if (!typeDir.exists())
            continue;
        const QStringList folders = typeDir.entryList(QDir::Dirs | QDir::NoDotAndDotDot);
        for (const QString &name : folders) {
            QString error;
            if (const auto entry = readTestEntry(typeDir.filePath(name), type, &error))
                entries.push_back(*entry);
            else
                qWarning().noquote() << "recent_tests: skipped" << typeDir.filePath(name) << '-'
                                     << error;
        }
    }
    return entries;
}

std::optional<TestEntry> renameTest(const TestEntry &entry, const QString &newName,
                                    QString *error)
{
    const QString name = newName.trimmed();
    if (!isValidTestName(name)) {
        if (error)
            *error = tr("\"%1\" cannot be used as a test name.").arg(name);
        return std::nullopt;
    }

    const QFileInfo oldInfo(entry.folder);
    QString suffix = timestampSuffix(oldInfo.fileName());
    if (suffix.isEmpty())
        suffix = entry.started.toString(QStringLiteral("yyyy-MM-dd_HHmmss"));
    const QString newFolderName = name + QLatin1Char('_') + suffix;
    QDir parent = oldInfo.dir();
    const QString newFolder = parent.filePath(newFolderName);
    const bool sameFolder = newFolderName == oldInfo.fileName();

    if (!sameFolder && parent.exists(newFolderName)) {
        if (error)
            *error = tr("A test folder named %1 already exists.").arg(newFolderName);
        return std::nullopt;
    }

    const QString oldParams = QDir(entry.folder).filePath(kParamsFile);
    QFile file(oldParams);
    if (!file.open(QIODevice::ReadOnly)) {
        if (error)
            *error = tr("Could not read %1: %2").arg(oldParams, file.errorString());
        return std::nullopt;
    }
    const QByteArray original = file.readAll();
    file.close();

    if (!sameFolder && !parent.rename(oldInfo.fileName(), newFolderName)) {
        if (error)
            *error = tr("Could not rename the folder %1.").arg(entry.folder);
        return std::nullopt;
    }

    // params.yaml is rewritten in the folder's new place; if that fails, the folder
    // goes back, so the name on disk and the one in the file never disagree.
    const QString newParams = QDir(newFolder).filePath(kParamsFile);
    const auto rollBack = [&] {
        writeFile(newParams, original, nullptr);
        if (!sameFolder)
            parent.rename(newFolderName, oldInfo.fileName());
    };
    if (!writeFile(newParams, withTestName(original, name), error)) {
        rollBack();
        return std::nullopt;
    }
    TestParams check;
    if (!readTestParams(newParams, &check, error) || check.testName != name) {
        if (error && error->isEmpty())
            *error = tr("Could not update test_name in %1.").arg(newParams);
        rollBack();
        return std::nullopt;
    }

    TestEntry renamed = entry;
    renamed.folder = QDir(newFolder).absolutePath();
    renamed.testName = name;
    return renamed;
}

bool deleteTest(const TestEntry &entry, QString *error)
{
    QDir dir(entry.folder);
    if (!dir.exists())
        return true;
    if (!dir.removeRecursively()) {
        if (error)
            *error = tr("Could not delete %1 completely.").arg(entry.folder);
        return false;
    }
    return true;
}

} // namespace storage
