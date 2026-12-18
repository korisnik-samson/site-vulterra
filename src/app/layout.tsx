import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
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
    metadataBase: new URL(site.url),
    title: { default: site.title, template: `%s - ${site.name}` },
    description: site.description,
    openGraph: { type: 'website', siteName: site.name, title: site.title, description: site.description, url: '/' },
    twitter: { card: 'summary_large_image', title: site.title, description: site.description },
    robots: { index: true, follow: true },
}

export const viewport: Viewport = {
    themeColor: '#0a0a0a',
}

export default async function RootLayout({ children }: { children: ReactNode }) {
    const nonce = (await headers()).get('x-nonce') ?? undefined

    const turnstileSiteKey = process.env.TURNSTILE_SITE_KEY
    const umamiSrc = process.env.UMAMI_SCRIPT_URL
    const umamiId = process.env.UMAMI_WEBSITE_ID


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
                    <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                        strategy="afterInteractive" nonce={nonce} />
                )}

                {turnstileSiteKey && (
                    <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" nonce={nonce} />
                )}
            </body>
        </html>
    )
}