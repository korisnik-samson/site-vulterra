import { type NextRequest, NextResponse } from 'next/server'

const TURNSTILE_ORIGIN = 'https://challenges.cloudflare.com'

function originOf(url: string | undefined) {
    if (!url) return ''

    try { return new URL(url).origin }
    catch { return '' }
}

/**
 * Per-request nonce-based Content-Security-Policy.
 * Next.js reads the nonce from the request's CSP header and applies it to its own scripts.
 */
export function proxy(request: NextRequest) {
    const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
    const isDev = process.env.NODE_ENV === 'development'

    // Only ask browsers to upgrade sub-requests when the site is actually served over HTTPS
    const https = request.headers.get('x-forwarded-proto') === 'https' || request.nextUrl.protocol === 'https:'

    const turnstile = Boolean(process.env.TURNSTILE_SITE_KEY)
    const analytics = originOf(process.env.UMAMI_SCRIPT_URL)

    const connect = ["'self'", turnstile && TURNSTILE_ORIGIN, analytics].filter(Boolean).join(' ')
    const frames = turnstile ? TURNSTILE_ORIGIN : "'none'"

    const csp = `
        default-src 'self';
        script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ''};
        style-src 'self' 'unsafe-inline';
        img-src 'self' blob: data:;
        font-src 'self';
        connect-src ${connect}${isDev ? ' ws:' : ''};
        frame-src ${frames};
        object-src 'none';
        base-uri 'self';
        form-action 'self';
        frame-ancestors 'none';
        ${https ? 'upgrade-insecure-requests;' : ''}
      `.replace(/\s{2,}/g, ' ').trim()

    const requestHeaders = new Headers(request.headers)

    requestHeaders.set('x-nonce', nonce)
    requestHeaders.set('Content-Security-Policy', csp)

    const response = NextResponse.next({ request: { headers: requestHeaders } })
    response.headers.set('Content-Security-Policy', csp)

    return response
}

export const config = {
    matcher: [
        {
            source: '/((?!api|_next/static|_next/image|favicon.ico|icon.svg|hero/).*)',
            missing: [
                { type: 'header', key: 'next-router-prefetch' },
                { type: 'header', key: 'purpose', value: 'prefetch' },
            ],
        },
    ],
}