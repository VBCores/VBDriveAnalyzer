#ifndef STORAGE_TEST_PARAMS_H
#define STORAGE_TEST_PARAMS_H

#include <QString>
#include <QVector>

#include <optional>

namespace storage {

/// One leaf of params.yaml. Nested maps are flattened into a dotted path, so
/// num_results.square.plus.overshoot becomes "square.plus.overshoot".
struct ParamValue
{
    QString path;
    /// The scalar as written in the file; empty for null.
    QString text;
    /// Set when the scalar reads as a number.
    std::optional<double> number;
    bool isNull = false;
};

/// params.yaml of any test type, read without knowing the type: what the results
/// card shows is the file itself, so one reader serves every test.
struct TestParams
{
    /// 0 when the file has no schema_version, as in the prototype's examples.
    int schemaVersion = 0;
    QString testType;
    bool interrupted = false;

    QString testName;
    QString comment;
    QString date;
    QString time;
    QString deviceModel;

    /// Every field of the section, in file order, header fields included.
    QVector<ParamValue> conditions;
    QVector<ParamValue> numResults;

    const ParamValue *condition(const QString &path) const;
    std::optional<double> conditionNumber(const QString &path) const;
};

/// Reads `path`. False with `error` set when the file cannot be read or is not a
/// YAML map; a missing section or field simply stays empty.
bool readTestParams(const QString &path, TestParams *out, QString *error);

} // namespace storage

#endif // STORAGE_TEST_PARAMS_H
