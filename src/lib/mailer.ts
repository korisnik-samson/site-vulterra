import 'server-only'
import nodemailer, { type Transporter } from 'nodemailer'

type Message = { name: string; email: string; message: string }

let transport: Transporter | null = null

function getTransport() {
    if (transport) return transport

    const host = process.env.SMTP_HOST

    if (!host) return null
    const port = Number(process.env.SMTP_PORT ?? 587)

    transport = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    })

    return transport
}

/** Sends the contact form as a plain-text email. Without SMTP settings it only logs. */
export async function sendContactEmail({ name, email, message }: Message) {
    const t = getTransport()
    const safeName = name.replace(/[\r\n]+/g, ' ')

    if (!t) {
        console.info('[contact] SMTP not configured — message from %s <%s>:\n%s', safeName, email, message)
        return
    }
    
    await t.sendMail({
        from: process.env.CONTACT_FROM ?? process.env.SMTP_USER,
        to: process.env.CONTACT_TO,
        replyTo: email,
        subject: `Website enquiry from ${safeName}`,
        text: `Name: ${safeName}\nEmail: ${email}\n\n${message}`,
    })
}