#include "storage/csv_reader.h"

#include <QCoreApplication>
#include <QFile>

#include <charconv>
#include <limits>

namespace storage {

namespace {

constexpr double kNaN = std::numeric_limits<double>::quiet_NaN();

bool isBlank(char c)
{
    return c == ' ' || c == '\t' || c == '\r';
}

/// One cell of `line` between `first` and `last`, trimmed and parsed; NaN when it
/// holds no number.
double parseCell(const char *first, const char *last)
{
    while (first < last && isBlank(*first))
        ++first;
    while (last > first && isBlank(*(last - 1)))
        --last;
    if (first < last && *first == '+')
        ++first;
    double value = kNaN;
    if (first == last)
        return kNaN;
    const std::from_chars_result result = std::from_chars(first, last, value);
    return result.ec == std::errc() && result.ptr == last ? value : kNaN;
}

} // namespace

QVector<double> CsvTable::column(const QString &name) const
{
    const int index = indexOf(name);
    return index >= 0 ? columns.at(index) : QVector<double>();
}

bool readCsv(const QString &path, CsvTable *out, QString *error)
{
    QFile file(path);
    if (!file.open(QIODevice::ReadOnly)) {
        if (error) {
            *error = QCoreApplication::translate("storage", "Could not read %1: %2")
                             .arg(path, file.errorString());
        }
        return false;
    }
    const QByteArray bytes = file.readAll();

    CsvTable table;
    qsizetype pos = 0;
    const qsizetype size = bytes.size();
    const char *data = bytes.constData();

    // Header.
    qsizetype end = bytes.indexOf('\n', pos);
    if (end < 0)
        end = size;
    for (const QByteArray &name : bytes.mid(pos, end - pos).split(','))
        table.header << QString::fromUtf8(name).trimmed();
    if (!table.header.isEmpty() && table.header.first().startsWith(QChar(0xFEFF)))
        table.header.first().remove(0, 1);
    pos = end + 1;

    const int width = static_cast<int>(table.header.size());
    table.columns.resize(width);
    // About 16 bytes a cell; saves most of the reallocations on a long recording.
    const qsizetype expectedRows = width > 0 ? size / (16 * width) : 0;
    for (QVector<double> &column : table.columns)
        column.reserve(expectedRows);

    while (pos < size) {
        end = bytes.indexOf('\n', pos);
        if (end < 0)
            end = size;
        const char *first = data + pos;
        const char *last = data + end;
        pos = end + 1;
        // Blank lines carry no row.
        const char *probe = first;
        while (probe < last && isBlank(*probe))
            ++probe;
        if (probe == last)
            continue;

        int column = 0;
        const char *cell = first;
        for (const char *p = first; column < width; ++p) {
            if (p == last || *p == ',') {
                table.columns[column].push_back(parseCell(cell, p));
                ++column;
                if (p == last)
                    break;
                cell = p + 1;
            }
        }
        for (; column < width; ++column)
            table.columns[column].push_back(kNaN);
    }

    *out = std::move(table);
    return true;
}

} // namespace storage
