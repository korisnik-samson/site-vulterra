'use server'

import { headers } from 'next/headers'
import { z } from 'zod'
import { sendContactEmail } from '@/lib/mailer'
import { rateLimit } from '@/lib/rate-limit'

export type ContactState = {
    status: 'idle' | 'success' | 'error'
    message?: string
    fieldErrors?: Partial<Record<'name' | 'email' | 'message', string>>
    /** Echoed back so the form keeps what the visitor typed (React resets forms after an action). */
    values?: { name: string; email: string; message: string }
}

const schema = z.object({
    name: z.string().trim().min(1, 'Please tell us your name.').max(120),
    email: z.string().trim().max(200).pipe(z.email('Please enter a valid email address.')),
    message: z.string().trim().min(10, 'A few more words, please.').max(5000),
})

async function verifyTurnstile(token: string | null, ip: string) {
    const secret = process.env.TURNSTILE_SECRET_KEY
    if (!secret) return true // not configured: skip
    if (!token) return false

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    })

    const data = (await res.json()) as { success: boolean }

    return data.success
}

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
    // Honeypot: real people never fill this hidden field.
    if (formData.get('website')) return { status: 'success' }

    const values = {
        name: String(formData.get('name') ?? ''),
        email: String(formData.get('email') ?? ''),
        message: String(formData.get('message') ?? ''),
    }

    const h = await headers()
    const ip = h.get('cf-connecting-ip') ?? h.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'

    if (!rateLimit(`contact:${ip}`, 5, 10 * 60_000)) {
        return {
            status: 'error',
            message: 'Too many messages. Please try again in a few minutes.',
            values
        }
    }

    const parsed = schema.safeParse(values)

    if (!parsed.success) {
        const fieldErrors: ContactState['fieldErrors'] = {}

        for (const issue of parsed.error.issues) {
            const key = issue.path[0] as keyof NonNullable<ContactState['fieldErrors']>
            fieldErrors[key] ??= issue.message
        }

        return {
            status: 'error',
            message: 'Please check the highlighted fields.',
            fieldErrors,
            values
        }
    }

    const human = await verifyTurnstile(formData.get('cf-turnstile-response') as string | null, ip)
    if (!human) return { status: 'error', message: 'Verification failed. Please try again.', values }

    try {
        await sendContactEmail(parsed.data)

    } catch (err) {
        console.error('[contact] failed to send', err)

        return {
            status: 'error',
            message: 'Something went wrong on our side. Please try again later.',
            values
        }
    }
    return { status: 'success' }
}