'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { ArrowRight } from '@/components/ui/Icons'
import { Monogram } from '@/components/ui/Logo'
import { Reveal } from '@/components/ui/Reveal'

type Item = { caption: string; title: string }

/** Small carousel card in the hero. Click the card or Next to advance; Prev goes back. */
export function HeroCard({ items }: { items: Item[] }) {
  const [index, setIndex] = useState(0)
  const refs = useRef<(HTMLDivElement | null)[]>([])

  const go = (step: number) => {
    const n = items.length
    const next = (index + step + n) % n
    const dir = step >= 0 ? 1 : -1
    const out = refs.current[index]
    const inn = refs.current[next]
    if (out) {
      out.style.opacity = '0'
      out.style.transform = `translateY(${-dir * 14}px)`
    }
    if (inn) {
      // jump to the start position without animating, then animate in
      inn.style.transition = 'none'
      inn.style.opacity = '0'
      inn.style.transform = `translateY(${dir * 14}px)`
      void inn.offsetHeight
      inn.style.transition = ''
      inn.style.opacity = '1'
      inn.style.transform = 'translateY(0)'
    }
    setIndex(next)
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      go(1)
    }
  }

  return (
    <Reveal className="hcard" y={16} scale={0.96} delay={400} gate>
      <div
        className="hcard__row"
        role="button"
        tabIndex={0}
        aria-label="Next highlight"
        onClick={() => go(1)}
        onKeyDown={onKey}
      >
        <div className="hcard__tile">
          <Monogram className="mono" />
        </div>
        <div className="hcard__panel">
          <div className="hcard__slot" aria-live="polite">
            {items.map((item, i) => (
              <div
                key={item.title}
                ref={(el) => {
                  refs.current[i] = el
                }}
                className="hcard__item"
                aria-hidden={i !== index}
                style={i === 0 ? undefined : { opacity: 0, transform: 'translateY(14px)' }}
              >
                <div className="hcard__cap">{item.caption}</div>
                <div className="hcard__title">{item.title}</div>
              </div>
            ))}
          </div>
          <div className="hcard__foot">
            <div className="dots" aria-hidden="true">
              {items.map((_, i) => (
                <span key={i} className={`dot${i === index ? ' on' : ''}`} />
              ))}
            </div>
            <div className="hcard__nav">
              <button
                className="rbtn rbtn--prev"
                aria-label="Previous"
                onClick={(e) => {
                  e.stopPropagation()
                  go(-1)
                }}
              >
                <ArrowRight />
              </button>
              <button
                className="rbtn"
                aria-label="Next"
                onClick={(e) => {
                  e.stopPropagation()
                  go(1)
                }}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}
