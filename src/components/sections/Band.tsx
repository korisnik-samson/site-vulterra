import { ArrowRight } from '@/components/ui/Icons'
import { Reveal } from '@/components/ui/Reveal'
import { band } from '@/lib/site'

/** "We / Detect / → / First" pill band. */
export function Band() {
  return (
    <section className="band-sec" aria-label={band.map((b) => b.text).join(' ')}>
      <ul className="shell band">
        {band.map((b, i) => (
          <Reveal as="li" key={i} y={28} delay={i * 120}>
            <div className={`tile tile--${b.variant}`} aria-hidden="true">
              {b.variant === 'dark' ? <ArrowRight /> : b.text}
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
