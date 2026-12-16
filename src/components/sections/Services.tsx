'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { useApp } from '@/components/layout/AppProvider'
import { ArrowUpRight } from '@/components/ui/Icons'
import { Eyebrow } from '@/components/ui/PillButton'
import { LineReveal, Reveal } from '@/components/ui/Reveal'
import { services } from '@/lib/site'

export function Services() {
  const { openModal } = useApp()

  return (
    <section id="services" className="svc">
      <div className="shell svc__in">
        <Reveal>
          <Eyebrow>{services.eyebrow}</Eyebrow>
        </Reveal>
        <LineReveal className="svc__h2" text={services.heading} delay={120} />
        <ul className="svc__list">
          {services.items.map((s, i) => {
            const row: ReactNode = (
              <div className="svc__row">
                <span className="svc__idx">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="svc__arrow">
                  <ArrowUpRight />
                </span>
              </div>
            )
            return (
              <Reveal as="li" key={s.title} y={24} delay={i * 80}>
                {s.href === 'contact' ? (
                  <button type="button" className="svc__link" onClick={openModal}>
                    {row}
                  </button>
                ) : (
                  <Link href={s.href} className="svc__link">
                    {row}
                  </Link>
                )}
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
