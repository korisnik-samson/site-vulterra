'use client'

import { HeroCard } from '@/components/hero/HeroCard'
import { LiquidReveal } from '@/components/hero/LiquidReveal'
import { useApp } from '@/components/layout/AppProvider'
import { CircleDot } from '@/components/ui/Icons'
import { Eyebrow, PillButton } from '@/components/ui/PillButton'
import { LineReveal, Reveal } from '@/components/ui/Reveal'
import { hero } from '@/lib/site'

export function Hero() {
    const { openModal, navigate } = useApp()

    return (
        <section id="home" className="hero">
            <LiquidReveal baseSrc={hero.images.surface} revealSrc={hero.images.reveal} />

            <div className="hero__vig" aria-hidden="true"/>

            <Reveal className="hero__wm" aria-hidden="true" y={20} opacity={0.4} duration={1200} delay={300} gate>
                {hero.watermark}
            </Reveal>

            <div className="shell hero__grid">
                <div className="hero__left">
                    <Reveal y={10} delay={200} gate>
                        <Eyebrow>{hero.eyebrow}</Eyebrow>
                    </Reveal>

                    <LineReveal as="h1" className="hero__h1" text={hero.headingLines.join(' ')} lines={hero.headingLines}
                        delay={250} stagger={120} gate />

                    <Reveal className="proof" y={10} delay={650} gate>
                        <CircleDot className="proof__icon" />
                        <span>{hero.proof}</span>
                    </Reveal>

                    <Reveal className="ctas" y={10} delay={750} gate>
                        <PillButton variant="dark" arrow="right" onClick={openModal}>
                            {hero.primaryCta}
                        </PillButton>

                        <PillButton variant="outline" onClick={() => navigate('work')}>
                            {hero.secondaryCta}
                        </PillButton>
                    </Reveal>
                </div>

                <div className="hero__right">
                    <HeroCard items={hero.card}/>

                    <Reveal className="sectors" y={14} delay={550} gate>
                        <p className="sectors__lbl">
                            {hero.sectorsLabel}
                        </p>

                        <ul>
                            {hero.sectors.map((s) => (
                                <li key={s}>
                                    <span className="sector">
                                        <CircleDot/>
                                        {s}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </div>

            <Reveal className="shell hstatus" delay={900} gate>
                <span>{hero.status[0]}</span>
                <span className="hstatus__mid">{hero.status[1]}</span>
                <span className="hstatus__right">
                    {hero.status[2]}
                    <span aria-hidden="true">↓</span>
                </span>
            </Reveal>
        </section>
    )
}