'use client'

import React, { useActionState } from 'react'
import { submitContact, type ContactState } from '@/app/actions/contact'
import { useApp } from '@/components/layout/AppProvider'
import { Monogram } from '@/components/ui/Logo'
import { PillButton } from '@/components/ui/PillButton'
import { contact } from '@/lib/site'
import { Turnstile } from './Turnstile'

const initial: ContactState = { status: 'idle' }

/** Contact form posting to a Server Action. Works without JavaScript too. */
export function ContactForm({ onDone, withHeading }: { onDone?: () => void; withHeading?: boolean }) {
    const [state, action, pending] = useActionState(submitContact, initial)
    const { turnstileSiteKey } = useApp()

    if (state.status === 'success') {
        return (
            <div className="success">
                <div className="success__badge">
                    <Monogram />
                </div>

                <h2>{contact.successTitle}</h2>
                <p>{contact.successText}</p>

                {onDone && (
                    <PillButton variant="dark" onClick={onDone}>
                        Close
                    </PillButton>
                )}
            </div>
        )
    }

    const err = state.fieldErrors ?? {}

    return (
        <React.Fragment>
            {withHeading && (
                <div className="modal__head">
                    <span className="modal__kick">{contact.kicker}</span>

                    <h2 className="modal__h" id="contact-title">
                        {contact.heading}
                    </h2>
                </div>
            )}
            <form className="form" action={action} noValidate>
                <label className="field">
                    <span className="field__cap">Name</span>
                    <input className="ctl" type="text" name="name" required placeholder="Your name" autoComplete="name"
                           defaultValue={state.values?.name} aria-invalid={!!err.name} />

                    {err.name && <span className="field__err">{err.name}</span>}
                </label>

                <label className="field">
                    <span className="field__cap">Email</span>
                    <input className="ctl" type="email" name="email" required placeholder="you@company.com" autoComplete="email"
                           defaultValue={state.values?.email} aria-invalid={!!err.email} />

                    {err.email && <span className="field__err">{err.email}</span>}
                </label>

                <label className="field">
                    <span className="field__cap">Message</span>

                    <textarea className="ctl" name="message" rows={4} required
                        placeholder="What do you need protected, and by when?" defaultValue={state.values?.message}
                        aria-invalid={!!err.message} />

                    {err.message && <span className="field__err">{err.message}</span>}
                </label>

                {/* Honeypot */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

                {turnstileSiteKey && <Turnstile siteKey={turnstileSiteKey} />}

                {state.status === 'error' && state.message && (
                    <p className="form__error" role="alert">
                        {state.message}
                    </p>
                )}

                <div className="form__foot">
                    <p className="form__note">{contact.note}</p>
                    
                    <PillButton type="submit" variant="dark" arrow="up-right" disabled={pending}>
                        {pending ? contact.sending : contact.submit}
                    </PillButton>
                </div>
            </form>
        </React.Fragment>
    )
}