'use client'

import { type CSSProperties, type ElementType, type ReactNode, useEffect, useLayoutEffect, useRef, useState, } from 'react'
import { useApp } from '@/components/layout/AppProvider'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** Fires once when the element enters the viewport (and, if gated, after the intro loader). */
function useReveal<T extends Element>(gate: boolean) {
    const ref = useRef<T>(null)
    const { ready } = useApp()
    const [seen, setSeen] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el || seen) return

        const io = new IntersectionObserver(
            (entries) => {
                if (entries.some((e) => e.isIntersecting)) {
                    setSeen(true)
                    io.disconnect()
                }
            },
            { rootMargin: '0px 0px -8% 0px' },
        )
        io.observe(el)
        return () => io.disconnect()

    }, [seen])

    return { ref, shown: seen && (!gate || ready) }
}

type RevealProps = {
    as?: ElementType
    className?: string
    style?: CSSProperties
    children?: ReactNode
    y?: number
    scale?: number
    opacity?: number
    delay?: number
    duration?: number
    ease?: 'a' | 'b'
    gate?: boolean
    [key: string]: unknown
}

/** Opacity/translate/scale entrance, the CSS equivalent of the original react-spring reveals. */
export function Reveal({ as = 'div', className, style, children, y = 0, scale, opacity, delay = 0, duration, ease, gate = false, ...rest }: RevealProps) {
    const { ref, shown } = useReveal<HTMLElement>(gate)

    const vars = {
        '--y': `${y}px`,
        ...(scale !== undefined && { '--s': scale }),
        ...(opacity !== undefined && { '--o': opacity }),
        '--d': `${delay}ms`,
        ...(duration !== undefined && { '--dur': `${duration}ms` }),
        ...(ease && { '--ease': `var(--e-${ease})` }),
        ...style,
    } as CSSProperties

    const Tag = as

    return (
        <Tag ref={ref} className={['rv', shown && 'in', className].filter(Boolean).join(' ')} style={vars} {...rest}>
            {children}
        </Tag>
    )
}

type LineRevealProps = {
    as?: ElementType
    className?: string
    text: string
    lines?: string[]
    delay?: number
    stagger?: number
    gate?: boolean
}

/** Splits a heading into lines; each line slides up out of a clipping mask. */
export function LineReveal({ as = 'h2', className, text, lines: explicit, delay = 0, stagger = 0, gate = false }: LineRevealProps) {
    const { ref, shown } = useReveal<HTMLElement>(gate)
    const [lines, setLines] = useState<string[] | null>(explicit ?? null)
    const words = text.split(/\s+/)

    useIsoLayoutEffect(() => {
        if (explicit) return
        const el = ref.current
        const host = el?.parentElement
        if (!el || !host) return
        let cancelled = false
        let lastWidth = -1

        // Lay the words out in an invisible copy of the heading (same tag and classes) inside a
        // box as wide as the parent, then group words by vertical position. Measuring a copy,
        // not the live element, works no matter what is rendered and can re-run on resize.
        const measure = () => {
            const cs = getComputedStyle(host)
            const width = host.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
            if (cancelled || width <= 0 || width === lastWidth) return
            lastWidth = width
            const box = document.createElement('div')
            Object.assign(box.style, {
                position: 'absolute',
                visibility: 'hidden',
                pointerEvents: 'none',
                left: '0',
                top: '0',
                width: `${width}px`,
            })
            box.setAttribute('aria-hidden', 'true')
            const probe = document.createElement(el.tagName)
            probe.className = className ?? ''
            const all = text.split(/\s+/)
            const spans = all.map((w, i) => {
                const s = document.createElement('span')
                s.textContent = w
                probe.append(s)
                if (i < all.length - 1) probe.append(' ')
                return s
            })
            box.append(probe)
            host.append(box)
            const out: string[][] = []
            let top: number | null = null
            for (const s of spans) {
                if (top === null || Math.abs(s.offsetTop - top) > 2) {
                    out.push([])
                    top = s.offsetTop
                }
                out[out.length - 1].push(s.textContent ?? '')
            }
            box.remove()
            setLines(out.map((l) => l.join(' ')))
        }

        const ro = new ResizeObserver(measure)
        // Wait for the web font: measuring with the fallback font gives the wrong line breaks.
        document.fonts.ready.then(() => {
            if (cancelled) return
            measure()
            ro.observe(host)
        })
        return () => {
            cancelled = true
            ro.disconnect()
        }
    }, [text, className, explicit])

    const body = lines
        ? lines.map((l, i) => (
            <span className="ln" aria-hidden="true" key={i}>
          <span style={{ transitionDelay: `${delay + i * stagger}ms` }}>{l}</span>
        </span>
        ))
        : words.map((w, i) => <span key={i}>{w} </span>)

    const Tag = as

    return (
        <Tag ref={ref} aria-label={text} className={['lr', lines && 'split', shown && lines && 'in', className].filter(Boolean).join(' ')}>
            {body}
        </Tag>
    )
}

type WordRevealProps = {
    as?: ElementType
    className?: string
    segments: readonly { text: string; muted?: boolean }[]
    stagger?: number
}

/** Word-by-word rise, used for the About statement. */
export function WordReveal({ as = 'h2', className, segments, stagger = 35 }: WordRevealProps) {
    const { ref, shown } = useReveal<HTMLElement>(false)

    let i = 0
    const Tag = as

    return (
        <Tag ref={ref} className={['wr', shown && 'in', className].filter(Boolean).join(' ')}>
            {segments.map((seg, si) => {
                const words = seg.text.split(/\s+/).filter(Boolean)

                const content = words.map((w, wi) => (
                    <span key={wi}>
                        <span className="wd" style={{ transitionDelay: `${i++ * stagger}ms` }}>
                            {w}
                        </span>{' '}
                    </span>
                ))

                return seg.muted ? (
                    <span className="mut" key={si}>
                        {content}
                    </span>
                ) : (
                    <span key={si}>
                        {content}
                    </span>
                )
            })}
        </Tag>
    )
}
