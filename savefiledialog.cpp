#include "savefiledialog.h"
#include "ui_savefiledialog.h"

#include "ui/plot_export.h"

#include <QDir>
#include <QFileDialog>
#include <QFileInfo>
#include <QPushButton>
#include <QStandardItemModel>
#include <QStandardPaths>

namespace {

/// Combo order in savefiledialog.ui, which is also the on-screen order.
constexpr int kFormatPng = 0;
constexpr int kFormatJpg = 1;
constexpr int kFormatSvg = 2;
constexpr int kFormatCsv = 3;

QString extensionFor(SaveFileDialog::Format format)
{
    switch (format) {
    case SaveFileDialog::Format::Png:
        return QStringLiteral("png");
    case SaveFileDialog::Format::Jpg:
        return QStringLiteral("jpg");
    case SaveFileDialog::Format::Svg:
        return QStringLiteral("svg");
    case SaveFileDialog::Format::Csv:
        return QStringLiteral("csv");
    }
    return QStringLiteral("png");
}

} // namespace

SaveFileDialog::SaveFileDialog(QWidget *parent)
    : QDialog(parent)
    , ui(new Ui::SaveFileDialog)
{
    ui->setupUi(this);

    connect(ui->pushButton, &QPushButton::clicked, this, &SaveFileDialog::browse);
    connect(ui->comboBox_2, &QComboBox::currentIndexChanged, this,
            &SaveFileDialog::updateEnabledState);
    connect(ui->comboBox, &QComboBox::currentIndexChanged, this,
            &SaveFileDialog::updateEnabledState);

    // Offered only when this build can write it, rather than failing after the
    // user has picked a path.
    if (!plot_export::svgSupported()) {
        if (auto *model = qobject_cast<QStandardItemModel *>(ui->comboBox_2->model())) {
            QStandardItem *item = model->item(kFormatSvg);
            item->setEnabled(false);
            item->setToolTip(tr("This build was compiled without the Qt SVG module."));
        }
    }

    updateEnabledState();
}

SaveFileDialog::~SaveFileDialog()
{
    delete ui;
}

void SaveFileDialog::setDefaults(const UiSettings &settings, const QString &currentTheme)
{
    const int formatIndex = ui->comboBox_2->findText(settings.save_format.toUpper());
    if (formatIndex >= 0 && (formatIndex != kFormatSvg || plot_export::svgSupported()))
        ui->comboBox_2->setCurrentIndex(formatIndex);

    const int dpiIndex = ui->comboBox_4->findText(QString::number(settings.save_dpi));
    if (dpiIndex >= 0)
        ui->comboBox_4->setCurrentIndex(dpiIndex);

    // Default to the theme the user is looking at; they can still export the other.
    const int themeIndex = currentTheme.compare(QLatin1String("dark"), Qt::CaseInsensitive) == 0
            ? 1
            : 0;
    ui->comboBox_3->setCurrentIndex(themeIndex);

    updateEnabledState();
}

void SaveFileDialog::setSuggestedName(const QString &name)
{
    m_suggestedName = name;
    if (!ui->addressLineEdit->text().isEmpty())
        return;

    const QString dir =
            QStandardPaths::writableLocation(QStandardPaths::DocumentsLocation);
    ui->addressLineEdit->setText(
            QDir(dir).filePath(name + QLatin1Char('.') + extensionFor(selectedFormat())));
}

SaveFileDialog::Format SaveFileDialog::selectedFormat() const
{
    switch (ui->comboBox_2->currentIndex()) {
    case kFormatJpg:
        return Format::Jpg;
    case kFormatSvg:
        return Format::Svg;
    case kFormatCsv:
        return Format::Csv;
    case kFormatPng:
    default:
        return Format::Png;
    }
}

void SaveFileDialog::updateEnabledState()
{
    const Format format = selectedFormat();
    const bool allPlots = ui->comboBox->currentIndex() == 1;

    // A vector image has no raster resolution, and a CSV is data rather than a
    // picture, so neither takes a DPI; a CSV has no theme either.
    const bool rasterImage = (format == Format::Png || format == Format::Jpg);
    const bool image = (rasterImage || format == Format::Svg);

    ui->comboBox_4->setEnabled(rasterImage);
    ui->label_5->setEnabled(rasterImage);
    ui->comboBox_3->setEnabled(image);
    ui->label_4->setEnabled(image);

    // With All Plots the path names a folder, so the extension is decided per file.
    ui->label->setText(allPlots ? tr("Folder") : tr("Address"));
}

void SaveFileDialog::browse()
{
    const bool allPlots = ui->comboBox->currentIndex() == 1;
    const QString current = ui->addressLineEdit->text();

    if (allPlots) {
        const QString start = current.isEmpty()
                ? QStandardPaths::writableLocation(QStandardPaths::DocumentsLocation)
                : QFileInfo(current).absolutePath();
        const QString dir = QFileDialog::getExistingDirectory(this, tr("Select Folder"), start);
        if (!dir.isEmpty())
            ui->addressLineEdit->setText(dir);
        return;
    }

    const QString extension = extensionFor(selectedFormat());
    const QString start = current.isEmpty()
            ? QDir(QStandardPaths::writableLocation(QStandardPaths::DocumentsLocation))
                      .filePath(m_suggestedName + QLatin1Char('.') + extension)
            : current;
    // Overwriting is confirmed once, by the caller, whether the path was browsed for
    // or typed.
    const QString path = QFileDialog::getSaveFileName(
            this, tr("Save Plot"), start,
            tr("%1 files (*.%2)").arg(extension.toUpper(), extension), nullptr,
            QFileDialog::DontConfirmOverwrite);
    if (!path.isEmpty())
        ui->addressLineEdit->setText(path);
}

SaveFileDialog::Options SaveFileDialog::options() const
{
    Options options;
    options.path = ui->addressLineEdit->text().trimmed();
    options.scope = ui->comboBox->currentIndex() == 1 ? Scope::AllPlots : Scope::CurrentPlot;
    options.format = selectedFormat();
    options.theme = ui->comboBox_3->currentIndex() == 1 ? QStringLiteral("dark")
                                                        : QStringLiteral("light");
    options.dpi = ui->comboBox_4->currentText().toInt();
    if (options.dpi <= 0)
        options.dpi = 150;
    return options;
}

void SaveFileDialog::changeEvent(QEvent *event)
{
    QDialog::changeEvent(event);
    if (event->type() == QEvent::LanguageChange) {
        ui->retranslateUi(this);
        // retranslateUi() puts the .ui text back, so the runtime choice is re-applied.
        updateEnabledState();
    }
}
