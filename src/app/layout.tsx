import type { Metadata } from 'next'
import { onest } from '@/lib/fonts'
import { site } from '@/lib/site'
import './globals.css'
import { AppProvider } from "@/components/layout/AppProvider";

export const metadata: Metadata = {
    title: site.title,
    description: site.description,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className={onest.variable}>
            <body>
                <AppProvider>{children}</AppProvider>
            </body>
        </html>
    );
}
