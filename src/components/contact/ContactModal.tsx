'use client'

import { useEffect, useRef, useState } from 'react'
import { useApp } from '@/components/layout/AppProvider'
import { Close } from '@/components/ui/Icons'
import { ContactForm } from './ContactForm'

const ANIM_MS = 520

/** Request modal opened by every "Contact / Talk to us" CTA. */
export function ContactModal() {
    const { modalOpen, closeModal } = useApp()
    const [mounted, setMounted] = useState<boolean>(false)
    const [phase, setPhase] = useState<'enter' | 'open' | 'closing'>('enter')
    const [formKey, setFormKey] = useState<number>(0)
    const [prevOpen, setPrevOpen] = useState<boolean>(modalOpen)

    const closeRef = useRef<HTMLButtonElement>(null)
    const returnFocus = useRef<HTMLElement | null>(null)

    // React to open/close during render (no setState inside the effect body)
    if (modalOpen !== prevOpen) {
        setPrevOpen(modalOpen)

        if (modalOpen) {
            setMounted(true)
            setPhase('enter')

        } else if (mounted) {
            setPhase('closing')
        }
    }

    useEffect(() => {
        if (modalOpen) {
            returnFocus.current = document.activeElement as HTMLElement | null
            const id = requestAnimationFrame(() =>
                requestAnimationFrame(() => {
                    setPhase('open')
                    closeRef.current?.focus({ preventScroll: true })
                }),
            )

            return () => cancelAnimationFrame(id)
        }

        if (!returnFocus.current) return // never opened yet
        returnFocus.current.focus({ preventScroll: true })

        const t = window.setTimeout(() => {
            setMounted(false)
            setFormKey((k) => k + 1) // fresh form next time
        }, ANIM_MS + 300)

        return () => window.clearTimeout(t)
    }, [modalOpen])

    if (!mounted) return null

    const cls = ['modal', 'show', phase === 'open' && 'open', phase === 'closing' && 'closing'].filter(Boolean).join(' ')

    return (
        <div className={cls} role="dialog" aria-modal="true" aria-label="Contact Vulterra" onClick={closeModal} data-lenis-prevent>
            <div className="modal__panel" onClick={(e) => e.stopPropagation()}>
                <button ref={closeRef} className="modal__x" onClick={closeModal} aria-label="Close">
                    <Close />
                </button>

                <ContactForm key={formKey} onDone={closeModal} withHeading/>
            </div>
        </div>
    )
}
