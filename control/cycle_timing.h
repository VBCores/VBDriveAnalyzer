#ifndef CONTROL_CYCLE_TIMING_H
#define CONTROL_CYCLE_TIMING_H

#include <chrono>

/// Timing shared by the 1 kHz MIT loops (TrajectoryWorker, TrajRespWorker,
/// FreqRespWorker).
namespace cycle_timing {

using Clock = std::chrono::steady_clock;

/// Puts the calling thread under SCHED_FIFO so it wakes on time.
///
/// QThread::TimeCriticalPriority does nothing on Linux: the thread stays SCHED_OTHER,
/// and under load the kernel woke the loop 2-5 ms late, which left gaps of that size
/// between the rows of a recording. The loop sleeps every cycle, so a real-time
/// priority does not starve the rest of the system.
///
/// Needs RLIMIT_RTPRIO (`rtprio` in /etc/security/limits.conf) or CAP_SYS_NICE. When
/// neither allows it, the thread keeps its normal priority, a warning is logged once,
/// and false is returned.
bool enterRealtime();

/// Ends a cycle that began at `cycleStart` and was due to be followed at `deadline`:
/// sleeps until then, or moves `deadline` when it has passed.
///
/// A missed slot is dropped rather than caught up. After a late wake-up the next
/// cycle comes a full `period` after this one instead of straight away, which would
/// record two rows microseconds apart; when the cycle itself overran, the next one
/// starts at once.
void waitForNextCycle(Clock::time_point *deadline, Clock::time_point cycleStart,
                      Clock::duration period);

} // namespace cycle_timing

#endif // CONTROL_CYCLE_TIMING_H
