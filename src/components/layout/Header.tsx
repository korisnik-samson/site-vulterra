'use client'

import { usePathname } from 'next/navigation'
import { MenuIcon } from '@/components/ui/Icons'
import { Wordmark } from '@/components/ui/Logo'
import { Reveal } from '@/components/ui/Reveal'
import { nav, site } from '@/lib/site'
import { useApp } from './AppProvider'
import { ClockChip } from './Clock'

export function Header() {
    const { navigate, openMenu, menuOpen } = useApp()
    const pathname = usePathname()
    const current = pathname.startsWith('/work') ? 'work' : pathname === '/' ? 'home' : null

    return (
        <Reveal as="header" className="hdr" y={-14} delay={150} duration={700} ease="a" gate>
            <div className="shell hdr__in">
                <button className="brand" onClick={() => navigate('home')} aria-label={`${site.name} — home`}>
                    <span className="hs">
                        <Wordmark className="brand__logo"/>
                    </span>
                </button>

                <nav className="pnav" aria-label="Primary">
                    <ul>
                        {nav.map((item) => (
                            <li key={item.key}>
                                <button onClick={() => navigate(item.key)} aria-current={current === item.key ? 'page' : undefined}>
                                    <span className="hs">{item.label}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="hdr__right">
                    <ClockChip/>

                    <button className="menu-btn glass" onClick={openMenu} aria-haspopup="dialog"
                        aria-expanded={menuOpen} aria-controls="nav-menu" aria-label="Open menu">
                        <span className="hs">
                            <MenuIcon/>
                            <span className="menu-btn__lbl">Menu</span>
                        </span>
                    </button>
                </div>
            </div>
        </Reveal>
    )
}