import createMDX from '@next/mdx'
import type { NextConfig } from 'next'

/**
 * Static security headers for every response.
 * The Content-Security-Policy is per-request (it carries a nonce) and is set in src/proxy.ts.
 */
const securityHeaders = [
    // No includeSubDomains/preload: other apps live on subdomains of this domain.
    { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
    { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
]

const nextConfig: NextConfig = {
    output: 'standalone',
    poweredByHeader: false,
    reactStrictMode: true,
    pageExtensions: ['ts', 'tsx'],
    images: {
        formats: ['image/avif', 'image/webp'],
    },
    turbopack: {
        rules: {
            '*.css': {
                loaders: ['@tailwindcss/turbopack'],
                as: '*.css',
            },
        },
    },
    async headers() {
        return [{ source: '/:path*', headers: securityHeaders }]
    },
}

export default createMDX({})(nextConfig)