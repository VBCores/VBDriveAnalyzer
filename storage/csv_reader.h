#ifndef STORAGE_CSV_READER_H
#define STORAGE_CSV_READER_H

#include <QString>
#include <QStringList>
#include <QVector>

namespace storage {

/// A numeric CSV held column by column, which is how the plots take their data.
struct CsvTable
{
    QStringList header;
    QVector<QVector<double>> columns;

    /// Index of the column named `name`, or -1.
    int indexOf(const QString &name) const { return header.indexOf(name); }
    /// The column named `name`; empty when there is none.
    QVector<double> column(const QString &name) const;
    int rowCount() const { return columns.isEmpty() ? 0 : columns.first().size(); }
};

/// Reads a CSV the way the test files are written (header line, comma separated,
/// dot decimal separator), independent of the locale. Header names are trimmed, so
/// the prototype's ", " separators still name their columns. An empty or unreadable
/// cell, and a cell missing at the end of a short row, is NaN.
bool readCsv(const QString &path, CsvTable *out, QString *error);

} // namespace storage

#endif // STORAGE_CSV_READER_H
