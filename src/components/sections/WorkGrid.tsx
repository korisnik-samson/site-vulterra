import Link from 'next/link'
import { ArrowUpRight } from '@/components/ui/Icons'
import { Monogram } from '@/components/ui/Logo'
import { Eyebrow } from '@/components/ui/PillButton'
import { LineReveal, Reveal } from '@/components/ui/Reveal'
import { work } from '@/lib/work'

/** Black portfolio cards linking to each MDX entry. */
export function WorkCards() {
    return (
        <ul className="cards">
            {work.map((w, i) => (
                <Reveal as="li" key={w.slug} y={48} delay={i * 90}>
                    <Link href={`/work/${w.slug}`} className="work">
                        <article className="work__card">
                            <div className="work__meta">
                                <span>
                                    {w.category} — {w.status}
                                </span>
                                <span className="work__badge">
                                    <ArrowUpRight />
                                </span>
                            </div>

                            <div className="work__mark" aria-hidden="true">
                                <Monogram className="mono" />
                            </div>

                            <div className="work__body">
                                <h3>{w.title}</h3>
                                <p>{w.summary}</p>

                                <div className="work__tags">
                                    {w.tags.map((t) => (
                                        <span className="tag" key={t}>
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    </Link>
                </Reveal>
            ))}
        </ul>
    )
}

/** Home-page section wrapper around the cards. */
export function WorkSection() {
    return (
        <section id="work" className="works">
            <div className="shell works__in">
                <Reveal className="works__head">
                    <Eyebrow boxed>Work</Eyebrow>
                </Reveal>

                <LineReveal className="works__h2" text="Products & research" delay={120} />

                <WorkCards />
            </div>
        </section>
    )
}
