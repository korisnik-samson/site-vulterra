import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from '@/components/ui/Icons'
import { Eyebrow } from '@/components/ui/PillButton'
import { LineReveal, Reveal } from '@/components/ui/Reveal'
import { getWork, work } from '@/lib/work'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
    return work.map((w) => ({ slug: w.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const entry = getWork((await params).slug)
    if (!entry) return {}

    return {
        title: entry.title,
        description: entry.summary,
        openGraph: { title: entry.title, description: entry.summary, type: 'article' },
    }
}

export default async function WorkEntryPage({ params }: Props) {
    const entry = getWork((await params).slug)
    if (!entry) notFound()

    const { Body } = entry

    return (
        <article className="shell page">
            <Link href="/work" className="back">
                <ArrowRight /> All work
            </Link>

            <div className="mt-8">
                <Eyebrow>
                    {entry.category} · {entry.year}
                </Eyebrow>
            </div>

            <LineReveal as="h1" className="page__h1" text={entry.title} />

            <Reveal as="p" className="page__lead" y={12} delay={150}>
                {entry.summary}
            </Reveal>

            <Reveal className="meta-row" y={12} delay={250}>
                <span className="chip">{entry.status}</span>

                {entry.tags.map((t) => (
                    <span className="chip" key={t}>
                        {t}
                    </span>
                ))}
            </Reveal>

            <div className="page__body prose">
                <Body />
            </div>
        </article>
    )
}