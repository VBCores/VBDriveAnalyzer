#include "storage/test_params.h"

#include <QCoreApplication>
#include <QFile>

#include <yaml-cpp/yaml.h>

#include <charconv>
#include <string>

namespace storage {

namespace {

/// A YAML scalar as a number, the way the files are written: a dot as the decimal
/// separator whatever the locale. yaml-cpp's own conversion goes through a stream
/// that takes the global locale into account.
std::optional<double> toNumber(const std::string &text)
{
    if (text.empty())
        return std::nullopt;
    double value = 0.0;
    const char *first = text.data();
    const char *last = text.data() + text.size();
    if (*first == '+')
        ++first;
    const std::from_chars_result result = std::from_chars(first, last, value);
    if (result.ec != std::errc() || result.ptr != last)
        return std::nullopt;
    return value;
}

void flatten(const YAML::Node &node, const QString &prefix, QVector<ParamValue> *out)
{
    if (node.IsMap()) {
        for (const auto &pair : node) {
            const QString key = QString::fromStdString(pair.first.as<std::string>());
            flatten(pair.second, prefix.isEmpty() ? key : prefix + QLatin1Char('.') + key, out);
        }
        return;
    }

    ParamValue value;
    value.path = prefix;
    if (node.IsNull() || !node.IsDefined()) {
        value.isNull = true;
    } else if (node.IsScalar()) {
        const std::string text = node.Scalar();
        value.text = QString::fromStdString(text);
        // A quoted scalar is a string even when it looks like a number.
        if (node.Tag() != "!")
            value.number = toNumber(text);
    } else if (node.IsSequence()) {
        QStringList items;
        for (const auto &item : node)
            items << (item.IsScalar() ? QString::fromStdString(item.Scalar()) : QStringLiteral("…"));
        value.text = items.join(QStringLiteral(", "));
    }
    out->push_back(value);
}

QString scalarText(const YAML::Node &map, const char *key)
{
    const YAML::Node node = map[key];
    return node && node.IsScalar() ? QString::fromStdString(node.Scalar()) : QString();
}

} // namespace

const ParamValue *TestParams::condition(const QString &path) const
{
    for (const ParamValue &value : conditions) {
        if (value.path == path)
            return &value;
    }
    return nullptr;
}

std::optional<double> TestParams::conditionNumber(const QString &path) const
{
    const ParamValue *value = condition(path);
    return value ? value->number : std::nullopt;
}

bool readTestParams(const QString &path, TestParams *out, QString *error)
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

    YAML::Node root;
    try {
        root = YAML::Load(bytes.toStdString());
    } catch (const YAML::Exception &e) {
        if (error) {
            *error = QCoreApplication::translate("storage", "%1 is not valid YAML: %2")
                             .arg(path, QString::fromStdString(e.what()));
        }
        return false;
    }
    if (!root.IsMap()) {
        if (error)
            *error = QCoreApplication::translate("storage", "%1 holds no test parameters.").arg(path);
        return false;
    }

    TestParams params;
    try {
        if (const auto version = toNumber(scalarText(root, "schema_version").toStdString()))
            params.schemaVersion = static_cast<int>(*version);
        params.testType = scalarText(root, "test_type");
        params.interrupted = scalarText(root, "interrupted") == QLatin1String("true");

        const YAML::Node conditions = root["conditions"];
        if (conditions && conditions.IsMap()) {
            flatten(conditions, QString(), &params.conditions);
            params.testName = scalarText(conditions, "test_name");
            params.comment = scalarText(conditions, "comment");
            params.date = scalarText(conditions, "date");
            params.time = scalarText(conditions, "time");
            params.deviceModel = scalarText(conditions, "device_model");
        }
        const YAML::Node results = root["num_results"];
        if (results && results.IsMap())
            flatten(results, QString(), &params.numResults);
    } catch (const YAML::Exception &e) {
        if (error) {
            *error = QCoreApplication::translate("storage", "%1 is not valid YAML: %2")
                             .arg(path, QString::fromStdString(e.what()));
        }
        return false;
    }

    *out = params;
    return true;
}

} // namespace storage
