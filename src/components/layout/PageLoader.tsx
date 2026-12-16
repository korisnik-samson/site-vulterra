'use client'

import { useEffect, useRef, useState } from 'react'
import { Wordmark } from '@/components/ui/Logo'
import { spring } from '@/lib/spring'
import { loader, site } from '@/lib/site'
import { useApp } from './AppProvider'

const FILL_MS = 1300
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/** Full-screen intro: counts 000 → 100, then slides up and releases the page. */
export function PageLoader() {
    const { setReady, lockScroll, unlockScroll } = useApp()
    const root = useRef<HTMLDivElement>(null)
    const [progress, setProgress] = useState<number>(0)
    const [leaving, setLeaving] = useState<boolean>(false)
    const [gone, setGone] = useState<boolean>(false)

    useEffect(() => {
        lockScroll('loader')

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const t0 = performance.now()

        let raf = 0
        let stopSpring: (() => void) | undefined

        const finish = () => {
            setGone(true)
            unlockScroll('loader')
            setReady()
        }

        const tick = (now: number) => {
            const t = Math.min((now - t0) / FILL_MS, 1)
            setProgress(Math.round(easeInOutCubic(t) * 100))
            if (t < 1) {
                raf = requestAnimationFrame(tick)
                return
            }

            setLeaving(true)
            if (reduce) return finish()

            stopSpring = spring({
                tension: 220,
                friction: 30,
                onUpdate: (p) => {
                    if (root.current) root.current.style.transform = `translate3d(0, ${-100 * p}%, 0)`
                },
                onRest: finish,
            })
        }

        raf = requestAnimationFrame(tick)

        return () => {
            cancelAnimationFrame(raf)
            stopSpring?.()
        }
        // run once on first load
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    if (gone) return null

    return (
        <div ref={root} className={`loader${leaving ? ' leaving' : ''}`} role="status" aria-label="Loading">
            <div className="loader__c">
                <Wordmark className="loader__logo" title={site.name} />
                <p className="loader__tag">{loader.tagline}</p>
            </div>

            <div className="loader__prog">
                <div className="loader__track">
                    <div className="loader__fill" style={{ width: `${progress}%` }} />
                </div>

                <div className="loader__row">
                    <span>Loading</span>
                    <span className="loader__num">
                        {String(progress).padStart(3, '0')}
                    </span>
                </div>
            </div>
        </div>
    )
}