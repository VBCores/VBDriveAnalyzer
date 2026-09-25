#include "control/cycle_timing.h"

#include <QDebug>
#include <QString>

#include <pthread.h>
#include <sched.h>
#include <sys/resource.h>

#include <algorithm>
#include <atomic>
#include <cstring>
#include <thread>

namespace cycle_timing {

namespace {
/// Mid-range: above every SCHED_OTHER thread, below the kernel's watchdog and
/// migration threads at 99.
constexpr int kFifoPriority = 50;

/// 0, or the error pthread_setschedparam() returns (it leaves errno alone).
int setFifo(int priority)
{
    sched_param param{};
    param.sched_priority = priority;
    return pthread_setschedparam(pthread_self(), SCHED_FIFO, &param);
}
} // namespace

bool enterRealtime()
{
    int error = setFifo(kFifoPriority);
    if (error == 0)
        return true;

    // An unprivileged user may only go as high as RLIMIT_RTPRIO.
    rlimit limit{};
    if (getrlimit(RLIMIT_RTPRIO, &limit) == 0 && limit.rlim_cur > 0) {
        const int allowed = static_cast<int>(
                std::min<rlim_t>(limit.rlim_cur, static_cast<rlim_t>(kFifoPriority)));
        error = setFifo(allowed);
        if (error == 0)
            return true;
    }

    static std::atomic_bool warned{false};
    if (!warned.exchange(true)) {
        qWarning().noquote() << QStringLiteral(
                "1 kHz loop: SCHED_FIFO refused (%1), running at normal priority; rows may "
                "be milliseconds apart. Allow it with 'rtprio' in /etc/security/limits.conf.")
                                        .arg(QString::fromLocal8Bit(std::strerror(error)));
    }
    return false;
}

void waitForNextCycle(Clock::time_point *deadline, Clock::time_point cycleStart,
                      Clock::duration period)
{
    const auto now = Clock::now();
    if (*deadline < now)
        *deadline = std::max(now, cycleStart + period);
    if (*deadline > now)
        std::this_thread::sleep_until(*deadline);
}

} // namespace cycle_timing
