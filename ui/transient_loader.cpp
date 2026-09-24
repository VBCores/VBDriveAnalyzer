#include "ui/transient_loader.h"

#include "storage/traj_resp_files.h"

#include <QDir>
#include <QFileInfo>
#include <QtConcurrent/QtConcurrentRun>

TransientLoader::TransientLoader(QObject *parent)
    : QObject(parent)
{
    m_watcher = new QFutureWatcher<Result>(this);
    connect(m_watcher, &QFutureWatcher<Result>::finished, this, &TransientLoader::onFinished);
}

void TransientLoader::load(const QString &folder)
{
    const int generation = ++m_generation;
    m_loading = true;
    m_loaded = false;
    m_error.clear();
    m_table = storage::CsvTable{};

    const QString csvPath =
            QDir(folder).filePath(QString::fromLatin1(storage::kTrajRespTransientFile));
    m_watcher->setFuture(QtConcurrent::run([csvPath, generation] {
        Result result;
        result.generation = generation;
        const QString file = QFileInfo(csvPath).fileName();
        // Said briefly: the text goes in the middle of the plot.
        if (!QFileInfo::exists(csvPath)) {
            result.error = tr("This test has no %1.").arg(file);
        } else {
            result.ok = storage::readCsv(csvPath, &result.table, &result.error);
            if (!result.ok)
                result.error = tr("%1 could not be read.").arg(file);
        }
        return result;
    }));
}

void TransientLoader::cancel()
{
    ++m_generation;
    m_loading = false;
    m_loaded = false;
    m_error.clear();
    m_table = storage::CsvTable{};
}

void TransientLoader::onFinished()
{
    Result result = m_watcher->result();
    // Another test was asked for, or the loader cancelled, while this one was read.
    if (result.generation != m_generation)
        return;
    m_loading = false;
    if (result.ok)
        m_table = std::move(result.table);
    else
        m_error = result.error;
    m_loaded = result.ok;
    emit finished();
}
