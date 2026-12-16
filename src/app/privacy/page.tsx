import type { Metadata } from 'next'
import { Eyebrow } from '@/components/ui/PillButton'
import { site } from '@/lib/site'

export const metadata: Metadata = {
    title: 'Privacy',
    description: `How ${site.name} handles your data on this website.`,
}

export default function PrivacyPage() {
    return (
        <div className="shell page">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="page__h1">Privacy</h1>

            <div className="page__body prose">
                <p>
                    This notice explains what data {site.name} collects through this website and why. We keep it short because we collect
                    very little.
                </p>

                <h2>What we collect</h2>

                <ul>
                    <li>
                        <strong>Contact form.</strong> When you send us a message we receive your name, email address and message. We use them
                        only to reply to you and keep them no longer than needed for that conversation.
                    </li>

                    <li>
                        <strong>Analytics.</strong> If enabled, we use self-hosted, cookieless analytics that record page views without
                        identifying you. No data is shared with advertising networks.
                    </li>

                    <li>
                        <strong>Server logs.</strong> Our servers keep standard technical logs (such as IP address and request time) for
                        security and troubleshooting, and rotate them regularly.
                    </li>
                </ul>
                <h2>Cookies</h2>
                <p>This website does not set tracking or advertising cookies.</p>
                <h2>Your rights</h2>

                <p>
                    You can ask us what data we hold about you, or ask us to delete it, by writing to us through the{' '}
                    <a href="/contact">contact form</a>.
                </p>

                <p>Last updated: December 2026.</p>
            </div>
        </div>
    )
}