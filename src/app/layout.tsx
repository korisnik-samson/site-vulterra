import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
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
    return (
        <html lang="en" className={onest.variable}>
            <body>
                <AppProvider>
                    <PageLoader />
                    <a href="#main" className="skip">Skip to content</a>
                    <Header />
                    <main id="main" tabIndex={-1}>
                        {children}
                    </main>
                    <Footer />
                    <NavMenu />
                </AppProvider>
            </body>
        </html>
    )
}