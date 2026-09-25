#ifndef VBDA_UI_FREQ_RESP_VIEW_H
#define VBDA_UI_FREQ_RESP_VIEW_H

#include "app_types.h"
#include "storage/csv_reader.h"

#include <QString>

class TestResultView;
struct PlotPicture;

/// How a stored Frequency Response test is shown: a Bode plot of its response, then
/// the recording of every frequency swept (REQ-UI-RESULTS-06/07).
namespace freq_resp_view {

/// The results view of Frequency Response tests.
const TestResultView &resultView();

/// A Bode plot of the frequency response in `table`: the amplitude ratio in the
/// column `amplitudeColumn` over the -3 dB level, and the phase in radians in
/// `phaseColumn` below it, in `unit`. Shared with Bandwidth, whose files name the
/// columns differently.
PlotPicture bodePicture(const storage::CsvTable &table, AngleUnit unit,
                        const QString &amplitudeColumn, const QString &phaseColumn);

} // namespace freq_resp_view

#endif // VBDA_UI_FREQ_RESP_VIEW_H
