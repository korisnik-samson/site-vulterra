'use client'

import Lenis from 'lenis'
import { usePathname, useRouter } from 'next/navigation'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { NavKey } from '@/lib/site'

type AppState = {
    /** True once the intro loader has left; gates above-the-fold reveals. */
    ready: boolean
    setReady: () => void
    lockScroll: (key: string) => void
    unlockScroll: (key: string) => void
    scrollToId: (id: string) => void
    navigate: (key: NavKey) => void
    menuOpen: boolean
    openMenu: () => void
    closeMenu: () => void
    modalOpen: boolean
    openModal: () => void
    closeModal: () => void
    turnstileSiteKey?: string
}

const AppContext = createContext<AppState | null>(null)

export function useApp() {
    const ctx = useContext(AppContext)

    if (!ctx) throw new Error('useApp must be used inside <AppProvider>')

    return ctx
}

/** Section ids on the home page for each nav item. */
const SECTION: Partial<Record<NavKey, string>> = { home: 'home', services: 'services', about: 'about' }

export function AppProvider({ children, turnstileSiteKey }: { children: ReactNode; turnstileSiteKey?: string }) {
    const router = useRouter()
    const pathname = usePathname()
    const lenisRef = useRef<Lenis | null>(null)
    const locks = useRef(new Set<string>())
    const [ready, setReadyState] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const [modalOpen, setModalOpen] = useState(false)

    // Smooth scrolling
    useEffect(() => {
        const lenis = new Lenis({ smoothWheel: true })
        lenisRef.current = lenis

        if (locks.current.size) lenis.stop()
        let id = 0

        const raf = (t: number) => {
            lenis.raf(t)
            id = requestAnimationFrame(raf)
        }

        id = requestAnimationFrame(raf)

        return () => {
            cancelAnimationFrame(id)
            lenis.destroy()
            lenisRef.current = null
        }
    }, [])

    const lockScroll = useCallback((key: string) => {
        locks.current.add(key)
        lenisRef.current?.stop()

        const s = document.documentElement.style
        s.position = 'relative'
        s.overflow = 'hidden'
        s.height = '100%'

    }, [])

    const unlockScroll = useCallback((key: string) => {
        locks.current.delete(key)

        if (locks.current.size) return
        lenisRef.current?.start()

        const s = document.documentElement.style
        s.removeProperty('position')
        s.removeProperty('overflow')
        s.removeProperty('height')
    }, [])

    const scrollToId = useCallback((id: string) => {
        const el = document.getElementById(id)

        if (!el) return

        window.setTimeout(() => {
            const top = el.getBoundingClientRect().top + window.scrollY

            if (lenisRef.current) lenisRef.current.scrollTo(top, { duration: 1.2 })
            else window.scrollTo({ top, behavior: 'smooth' })
        }, 50)

    }, [])

    const openModal = useCallback(() => setModalOpen(true), [])
    const closeModal = useCallback(() => setModalOpen(false), [])
    const openMenu = useCallback(() => setMenuOpen(true), [])
    const closeMenu = useCallback(() => setMenuOpen(false), [])

    const navigate = useCallback(
        (key: NavKey) => {
            setMenuOpen(false)

            if (key === 'contact') return setModalOpen(true)
            if (key === 'work') return router.push('/work')

            const id = SECTION[key]!

            if (pathname === '/') scrollToId(id)
            else router.push(key === 'home' ? '/' : `/#${id}`)
        },
        [pathname, router, scrollToId],
    )

    // Lock scroll while menu or modal is open
    useEffect(() => {
        if (menuOpen) lockScroll('menu')
        else unlockScroll('menu')
    }, [menuOpen, lockScroll, unlockScroll])

    useEffect(() => {
        if (modalOpen) lockScroll('modal')
        else unlockScroll('modal')
    }, [modalOpen, lockScroll, unlockScroll])

    // Escape closes the topmost overlay
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return

            if (modalOpen) setModalOpen(false)
            else if (menuOpen) setMenuOpen(false)
        }
        window.addEventListener('keydown', onKey)

        return () => window.removeEventListener('keydown', onKey)
    }, [menuOpen, modalOpen])

    const setReady = useCallback(() => {
        setReadyState(true)
        // Honour a hash in the URL once the loader has gone (e.g. /#services)
        const hash = window.location.hash.slice(1)

        if (hash) scrollToId(hash)

    }, [scrollToId])

    const value = useMemo<AppState>(
        () => ({
            ready,
            setReady,
            lockScroll,
            unlockScroll,
            scrollToId,
            navigate,
            menuOpen,
            openMenu,
            closeMenu,
            modalOpen,
            openModal,
            closeModal,
            turnstileSiteKey,
        }),
        [ready, setReady, lockScroll, unlockScroll, scrollToId, navigate, menuOpen, openMenu, closeMenu, modalOpen, openModal, closeModal, turnstileSiteKey],
    )

    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}