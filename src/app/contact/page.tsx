import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact/ContactForm'
import { Eyebrow } from '@/components/ui/PillButton'
import { LineReveal } from '@/components/ui/Reveal'
import { contact } from '@/lib/site'

export const metadata: Metadata = {
    title: 'Contact',
    description: 'Talk to Vulterra about intrusion detection, website security monitoring or a security assessment.',
}

export default function ContactPage() {
    return (
        <div className="shell page">
            <Eyebrow>{contact.kicker}</Eyebrow>
            <LineReveal as="h1" className="page__h1" text={contact.heading} />

            <div className="contact-card">
                <ContactForm />
            </div>
        </div>
    )
}