'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { Wordmark } from '@/components/ui/Logo'
import { PillButton } from '@/components/ui/PillButton'
import { LineReveal } from '@/components/ui/Reveal'
import { footer, services, site } from '@/lib/site'
import { useApp } from './AppProvider'

function ALink({ href, children, legal }: { href: string; children: ReactNode; legal?: boolean }) {
    return (
        <Link href={href} className={`alink${legal ? ' alink--legal' : ''}`}>
            <span className="hs">{children}</span>
        </Link>
    )
}

export function Footer() {
    const { openModal } = useApp()

    return (
        <footer className="ftr">
            <div className="shell ftr__in">
                <div className="ftr__cta">
                    <LineReveal className="ftr__h2" text={footer.heading} stagger={100} />

                    <PillButton variant="light" arrow="up-right" onClick={openModal}>
                        {footer.cta}
                    </PillButton>
                </div>

                <div className="ftr__cols">
                    <div>
                        <Wordmark className="ftr__logo" title={site.name}/>
                        <p className="ftr__tag">{footer.tagline}</p>
                    </div>

                    <div>
                        <p className="ftr__title">Company</p>
                        <ul className="ftr__links">
                            <li><ALink href="/#about">About</ALink></li>
                            <li><ALink href="/work">Work</ALink></li>
                            <li><ALink href="/contact">Contact</ALink></li>
                        </ul>
                    </div>

                    <div>
                        <p className="ftr__title">Services</p>
                        <ul className="ftr__links">
                            {services.items.map((s) => (
                                <li key={s.title}>
                                    <ALink href={s.href === 'contact' ? '/contact' : s.href}>{s.title}</ALink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {site.social.length > 0 && (
                        <div>
                            <p className="ftr__title">Social</p>
                            <ul className="ftr__links">
                                {site.social.map((s) => (
                                    <li key={s.href}>
                                        <a className="alink" href={s.href} target="_blank" rel="noopener noreferrer">
                                            <span className="hs">{s.label}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                <div className="legal">
                    <p>
                        © {site.year} {site.name}. All rights reserved.
                    </p>

                    <div className="legal__links">
                        <ALink href="/privacy" legal>
                            Privacy
                        </ALink>
                    </div>
                </div>
            </div>

            <div className="ftr__wm" aria-hidden="true">
                {site.name.toUpperCase()}
            </div>
        </footer>
    )
}
