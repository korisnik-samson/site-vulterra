/*
'use client'

import { useState } from 'react'
import { useApp } from '@/components/layout/AppProvider'
import { Eyebrow, PillButton } from '@/components/ui/PillButton'
import { LineReveal, Reveal, WordReveal } from '@/components/ui/Reveal'
import { about, approach } from '@/lib/site'

export default function HomePage() {
    const { ready, setReady, lockScroll, unlockScroll, scrollToId } = useApp()
    const [locked, setLocked] = useState(false)

    const toggleLock = () => {
        if (locked) unlockScroll('demo')
        else lockScroll('demo')

        setLocked(!locked)
    }

    return (
        <div className="shell py-24">
            <Reveal gate y={14} className="rounded-card-sm bg-ink p-6 text-white">
                Gated block — appears only after the loader finishes. ready = {String(ready)}
            </Reveal>

            <div className="mt-6 flex flex-wrap gap-3">
                <PillButton onClick={setReady}>Simulate loader finished</PillButton>
                <PillButton variant="outline" onClick={toggleLock}>
                    {locked ? 'Unlock scroll' : 'Lock scroll'}
                </PillButton>
                <PillButton variant="light" arrow="right" onClick={() => scrollToId('bottom')}>
                    Scroll to bottom
                </PillButton>
            </div>

            <div className="h-[80vh]" />

            <Eyebrow>{approach.eyebrow}</Eyebrow>

            <LineReveal className="mt-4 max-w-[16ch] text-6xl font-semibold leading-none" text={approach.heading} />

            <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {approach.steps.map((s, i) => (
                    <Reveal as="li" key={s.title} y={40} delay={i * 90} className="rounded-card-sm bg-surface p-6">
                        <div className="text-3xl font-semibold">{String(i + 1).padStart(2, '0')}</div>
                        <div className="mt-3 font-medium">{s.title}</div>
                    </Reveal>
                ))}
            </ul>

            <WordReveal className="stmt__h mt-32 max-w-3xl" segments={about.statement} />

            <div className="h-[60vh]" />

            <div id="bottom" className="rounded-card bg-accent p-10 text-2xl font-semibold text-white">
                Bottom — you got here with scrollToId()
            </div>
        </div>
    )
}
*/
import React from 'react'

import { About } from '@/components/sections/About'
import { Approach } from '@/components/sections/Approach'
import { Band } from '@/components/sections/Band'
import { Hero } from '@/components/sections/Hero'
import { Services } from '@/components/sections/Services'
import { WorkSection } from "@/components/sections/WorkGrid";

export default function HomePage() {
    return (
        <React.Fragment>
            <Hero />
            <About />
            <Band />
            <WorkSection />
            <Services />
            <Approach />
        </React.Fragment>
    )
}
