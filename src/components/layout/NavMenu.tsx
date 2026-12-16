'use client'

import { useEffect, useRef, useState } from 'react'
import { Close } from '@/components/ui/Icons'
import { Wordmark } from '@/components/ui/Logo'
import { nav, site } from '@/lib/site'
import { useApp } from './AppProvider'
import { useClock } from './Clock'

const FADE_MS = 520

/** Full-screen dark menu. Mounted only while open (plus its fade-out). */
export function NavMenu() {
    const { menuOpen, closeMenu, navigate, openModal } = useApp()
    const now = useClock()
    const [mounted, setMounted] = useState(false)
    const [visible, setVisible] = useState(false)
    const [prevOpen, setPrevOpen] = useState(menuOpen)
    const closeRef = useRef<HTMLButtonElement>(null)
    const returnFocus = useRef<HTMLElement | null>(null)

    // React to open/close during render (no setState inside the effect body)
    if (menuOpen !== prevOpen) {
        setPrevOpen(menuOpen)

        if (menuOpen) setMounted(true)
        else setVisible(false)
    }

    useEffect(() => {
        if (menuOpen) {
            returnFocus.current = document.activeElement as HTMLElement | null

            // two frames: let the hidden state paint, then fade in
            const id = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)))

            return () => cancelAnimationFrame(id)
        }

        if (!returnFocus.current) return // never opened yet

        returnFocus.current.focus({ preventScroll: true })
        const t = window.setTimeout(() => setMounted(false), FADE_MS)

        return () => window.clearTimeout(t)
    }, [menuOpen])

    useEffect(() => {
        if (visible) closeRef.current?.focus({ preventScroll: true })
    }, [visible])

    if (!mounted) return null

    return (
        <div id="nav-menu" className={`nav-ov show${visible ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent>
            <div className="shell nav-ov__top">
                <Wordmark className="nav-ov__logo" title={site.name} />
                <button ref={closeRef} className="nav-ov__close" onClick={closeMenu}>
                    <Close />
                    Close
                </button>
            </div>

            <nav className="shell nav-ov__nav" aria-label="Menu">
                <ul>
                    {nav.map((item, i) => (
                        <li key={item.key}>
                            <button className="nav-ov__item" style={{ transitionDelay: `${i * 45 + 80}ms` }}
                                onClick={() => navigate(item.key)}>
                                <span className="nav-ov__idx">
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                                <span className="nav-ov__lbl">
                                    {item.label}
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="shell nav-ov__bot">
                <span>
                    {site.clockLabel}
                    {now ? ` - ${now.time}` : ''}
                </span>

                <button className="nav-ov__start" onClick={() => {closeMenu(); openModal()}}>
                    Start a conversation
                </button>
            </div>
        </div>
    )
}