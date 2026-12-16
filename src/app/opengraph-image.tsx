import { ImageResponse } from 'next/og'
import { Wordmark } from '@/components/ui/Logo'
import { site } from '@/lib/site'

export const alt = site.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Social preview card generated at request time. */
export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    background: '#0a0a0a',
                    color: '#fff',
                    padding: 72,
                }}
            >
                <div style={{ display: 'flex', color: '#e4e2dd' }}>
                    <Wordmark width={226} height={72} />
                </div>

                <div style={{ display: 'flex', fontSize: 76, fontWeight: 600, lineHeight: 1.02, letterSpacing: -2, maxWidth: 900 }}>
                    Security that learns faster than attackers do.
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 24, color: 'rgba(255,255,255,.55)' }}>
                    <div style={{ width: 14, height: 14, borderRadius: 999, background: '#5e17eb' }} />
                    Machine-learning cybersecurity · {site.location}
                </div>
            </div>
        ),
        size,
    )
}