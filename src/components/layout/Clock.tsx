'use client'

import { useEffect, useState } from 'react'
import { site } from '@/lib/site'

function format(d: Date) {
    const parts = Object.fromEntries(
        new Intl.DateTimeFormat('en-GB', {
            timeZone: site.timeZone,
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }).formatToParts(d).map((p) => [p.type, p.value]),
    )

    return {
        time: `${parts.hour}:${parts.minute}${String(parts.dayPeriod).toLowerCase()}`,
        date: `${parts.day} ${parts.month}, ${parts.year}`,
    }
}

/** Live clock in the studio's time zone. Renders fallbacks on the server to avoid hydration mismatch. */
export function useClock() {
    const [now, setNow] = useState<{ time: string; date: string } | null>(null)

    useEffect(() => {
        const tick = () => setNow(format(new Date()))

        tick()
        const id = window.setInterval(tick, 1000)

        return () => window.clearInterval(id)
    }, [])

    return now
}

export function ClockChip() {
    const now = useClock()

    return (
        <div className="clock glass">
            <span className="clock__lbl">{site.clockLabel}</span>
            <span className="clock__time">{now?.time ?? '9:41am'}</span>
            <span className="clock__sep" aria-hidden="true">•</span>
            <span className="clock__date">{now?.date ?? '12 March, 2025'}</span>
        </div>
    )
}