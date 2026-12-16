import React from 'react'

import { CircleDot, Globe } from '@/components/ui/Icons'
import { Eyebrow, PillButton } from '@/components/ui/PillButton'
import { Reveal, WordReveal } from '@/components/ui/Reveal'
import { about, site } from '@/lib/site'

export function About() {
    return (
        <section id="about" className="about">
            <div className="shell about__in">
                <div className="globe">
                    <Globe className="globe__bg"/>
                    <Eyebrow>{about.eyebrow}</Eyebrow>

                    <Reveal className="globe__note" y={12}>
                        <Globe />
                        <span>{about.note}</span>
                    </Reveal>
                </div>

                <div className="stmt">
                    <WordReveal className="stmt__h" segments={about.statement} />
                    <Reveal className="stmt__foot" y={12} delay={200}>
                        <div>
                            {site.social.length > 0 ? (
                                <React.Fragment>
                                    <p className="find">Find us online</p>
                                    <div className="socials">
                                        {site.social.map((s) => (
                                            <a key={s.href} href={s.href} className="soc" aria-label={s.label} target="_blank" rel="noopener noreferrer">
                                                <CircleDot />
                                            </a>
                                        ))}
                                    </div>
                                </React.Fragment>
                            ) : (
                                <React.Fragment>
                                    <p className="find">{about.footLabel}</p>
                                    <p className="find__text">{about.footText}</p>
                                </React.Fragment>
                            )}
                        </div>

                        <PillButton variant="outline" arrow="right" href="/work">
                            {about.cta}
                        </PillButton>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
