import { Eyebrow } from '@/components/ui/PillButton'
import { LineReveal, Reveal } from '@/components/ui/Reveal'
import { approach } from '@/lib/site'

/** Black panel with the four-step method (replaces the template's invented stats). */
export function Approach() {
  return (
    <section className="stats" aria-label={approach.eyebrow}>
      <div className="shell stats__in">
        <Reveal className="stats__panel" y={40} scale={0.99}>
          <Eyebrow tone="light">{approach.eyebrow}</Eyebrow>
          <LineReveal className="stats__h2" text={approach.heading} delay={120} />
          <ol className="stats__grid">
            {approach.steps.map((s, i) => (
              <Reveal as="li" key={s.title} y={20} delay={i * 90}>
                <div className="stat__num">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="stat__title">{s.title}</h3>
                <p className="stat__lbl">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
