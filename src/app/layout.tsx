import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import type { ReactNode } from 'react'
import { ContactModal } from '@/components/contact/ContactModal'
import { AppProvider } from '@/components/layout/AppProvider'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { NavMenu } from '@/components/layout/NavMenu'
import { PageLoader } from '@/components/layout/PageLoader'
import { onest } from '@/lib/fonts'
import { site } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
    title: site.title,
    description: site.description,
}

export const viewport: Viewport = {
    themeColor: '#0a0a0a',
}

export default function RootLayout({ children }: { children: ReactNode }) {
    const turnstileSiteKey = process.env.TURNSTILE_SITE_KEY

    return (
        <html lang="en" className={onest.variable}>
            <body>
                <AppProvider turnstileSiteKey={turnstileSiteKey}>
                    <PageLoader />
                    <a href="#main" className="skip">
                        Skip to content
                    </a>
                    <Header />
                    <main id="main" tabIndex={-1}>
                        {children}
                    </main>
                    <Footer />
                    <NavMenu />
                    <ContactModal />
                </AppProvider>

                {turnstileSiteKey && (
                    <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" />
                )}
            </body>
        </html>
    )
}