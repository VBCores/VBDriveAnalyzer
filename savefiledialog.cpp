#include "savefiledialog.h"
#include "ui_savefiledialog.h"

SaveFileDialog::SaveFileDialog(QWidget *parent)
    : QDialog(parent)
    , ui(new Ui::SaveFileDialog)
{
    ui->setupUi(this);
}

SaveFileDialog::~SaveFileDialog()
{
    delete ui;
}
