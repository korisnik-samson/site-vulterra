import type { Metadata } from 'next'
import { WorkCards } from '@/components/sections/WorkGrid'
import { Eyebrow } from '@/components/ui/PillButton'
import { LineReveal, Reveal } from '@/components/ui/Reveal'

export const metadata: Metadata = {
    title: 'Work',
    description: 'Vulterra products and research: website security monitoring, real-time intrusion detection and applied machine learning.',
}

export default function WorkPage() {
    return (
        <div className="shell page">
            <Reveal y={10}>
                <Eyebrow>Work</Eyebrow>
            </Reveal>

            <LineReveal as="h1" className="page__h1" text="Products & research" />

            <Reveal as="p" className="page__lead" y={12} delay={150}>
                What we&apos;re building, and the research it stands on.
            </Reveal>
            
            <div className="page__body">
                <WorkCards />
            </div>
        </div>
    )
}