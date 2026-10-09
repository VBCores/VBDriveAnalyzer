#include "storage/test_storage.h"

#include <QCoreApplication>
#include <QDir>
#include <QRegularExpression>
#include <QRegularExpressionValidator>

#include <charconv>
#include <cmath>

namespace storage {

namespace {
/// Buffered output is handed to the file in chunks of about this size.
constexpr int kFlushBytes = 1 << 20;

QRegularExpression testNamePattern()
{
    return QRegularExpression(QStringLiteral("^(?!\\.)[^/\\\\:*?\"<>|\\x00-\\x1F\\x7F]{0,%1}$")
                                      .arg(kMaxTestNameLength));
}

QString folderError(const QString &path)
{
    return QCoreApplication::translate("storage", "Could not create the folder %1.").arg(path);
}
} // namespace

QString writeError(const QString &path, const QString &reason)
{
    return QCoreApplication::translate("storage", "Could not write %1: %2").arg(path, reason);
}

QString testTypeFolder(TestType type)
{
    switch (type) {
    case TestType::GetKt:
        return QStringLiteral("get_kt");
    case TestType::TorqueDeviation:
        return QStringLiteral("torque_deviation");
    case TestType::Performance:
        return QStringLiteral("performance");
    case TestType::Bandwidth:
        return QStringLiteral("bandwidth");
    case TestType::FreqResp:
        return QStringLiteral("freq_resp");
    case TestType::TrajResp:
        return QStringLiteral("traj_resp");
    }
    return QString();
}

QString defaultTestName()
{
    return QStringLiteral("test");
}

QString effectiveTestName(const QString &typed)
{
    const QString name = typed.trimmed();
    return name.isEmpty() ? defaultTestName() : name;
}

QValidator *createTestNameValidator(QObject *parent)
{
    return new QRegularExpressionValidator(testNamePattern(), parent);
}

bool isValidTestName(const QString &name)
{
    return !name.trimmed().isEmpty() && testNamePattern().match(name).hasMatch();
}

QString createTestFolder(const QString &root, TestType type, const QString &testName,
                         const QDateTime &started, QString *error)
{
    QDir typeDir(QDir(root).filePath(testTypeFolder(type)));
    if (!typeDir.exists() && !QDir().mkpath(typeDir.path())) {
        if (error)
            *error = folderError(typeDir.path());
        return QString();
    }

    const QString base = effectiveTestName(testName) + QLatin1Char('_')
            + started.toString(QStringLiteral("yyyy-MM-dd_HHmmss"));
    QString name = base;
    for (int suffix = 2; typeDir.exists(name); ++suffix)
        name = base + QLatin1Char('_') + QString::number(suffix);

    // mkdir() rather than mkpath(): it fails if the folder appeared meanwhile, so two
    // runs can never end up writing into one folder.
    if (!typeDir.mkdir(name)) {
        if (error)
            *error = folderError(typeDir.filePath(name));
        return QString();
    }
    return typeDir.filePath(name);
}

// --- CsvWriter -------------------------------------------------------------------------

CsvWriter::CsvWriter(const QString &path)
    : m_file(std::make_unique<QSaveFile>(path))
{
}

CsvWriter::~CsvWriter() = default;

bool CsvWriter::open(const QStringList &header, QString *error)
{
    if (!m_file->open(QIODevice::WriteOnly)) {
        if (error)
            *error = writeError(m_file->fileName(), m_file->errorString());
        return false;
    }
    m_buffer = header.join(QLatin1Char(',')).toUtf8();
    return true;
}

void CsvWriter::addValue(double value, int decimals)
{
    // The header is the only line not preceded by a line break, so the file never
    // ends with an empty line.
    m_buffer += m_rowStarted ? ',' : '\n';
    m_rowStarted = true;
    if (!std::isfinite(value))
        return;
    // to_chars ignores the process locale, which Qt sets from the environment: a
    // Russian desktop would otherwise put a comma in every number.
    char text[64];
    const std::to_chars_result result = decimals < 0
            ? std::to_chars(text, text + sizeof text, value, std::chars_format::general, 9)
            : std::to_chars(text, text + sizeof text, value, std::chars_format::fixed, decimals);
    if (result.ec == std::errc())
        m_buffer.append(text, static_cast<int>(result.ptr - text));
}

void CsvWriter::endRow()
{
    m_rowStarted = false;
    flushIfLarge();
}

void CsvWriter::flushIfLarge()
{
    if (m_buffer.size() < kFlushBytes)
        return;
    m_file->write(m_buffer);
    m_buffer.clear();
}

bool CsvWriter::commit(QString *error)
{
    if (!m_buffer.isEmpty())
        m_file->write(m_buffer);
    m_buffer.clear();
    if (!m_file->commit()) {
        if (error)
            *error = writeError(m_file->fileName(), m_file->errorString());
        return false;
    }
    return true;
}

} // namespace storage
