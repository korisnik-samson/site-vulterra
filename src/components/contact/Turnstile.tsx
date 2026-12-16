'use client'

import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: { sitekey: string; theme?: string }) => string
      remove: (id: string) => void
    }
  }
}

/**
 * Cloudflare Turnstile widget (explicit render). The script is loaded once in the root layout.
 * It adds a hidden `cf-turnstile-response` input to the surrounding form.
 */
export function Turnstile({ siteKey }: { siteKey: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let widgetId: string | undefined
    let timer = 0
    const tryRender = () => {
      if (window.turnstile && ref.current) {
        widgetId = window.turnstile.render(ref.current, { sitekey: siteKey, theme: 'light' })
      } else {
        timer = window.setTimeout(tryRender, 200)
      }
    }
    tryRender()
    return () => {
      window.clearTimeout(timer)
      if (widgetId) window.turnstile?.remove(widgetId)
    }
  }, [siteKey])

  return <div ref={ref} className="turnstile" />
}
