'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

const BRUSH = 143 // CSS px
const DECAY = 0.016 // per frame
const FADE_FRAMES = 120
const MAX_POINTS = 60

/**
 * Full-bleed image with a "liquid" cursor reveal: moving the pointer paints a soft,
 * decaying brush trail of `revealSrc` over `baseSrc`.
 */
export function LiquidReveal({ baseSrc, revealSrc }: { baseSrc: string; revealSrc: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let radius = BRUSH * dpr
    let diam = 0
    let cover: HTMLCanvasElement | null = null
    let brush: HTMLCanvasElement | null = null
    let bctx: CanvasRenderingContext2D | null = null
    let grad: CanvasGradient | null = null
    let ok = false
    const points: { x: number; y: number }[] = []
    let last: { x: number; y: number } | null = null
    let idle = 0
    let running = false
    let raf = 0

    const img = new window.Image()
    img.decoding = 'async'
    img.src = revealSrc

    const build = () => {
      const r = wrap.getBoundingClientRect()
      w = Math.max(1, Math.round(r.width * dpr))
      h = Math.max(1, Math.round(r.height * dpr))
      canvas.width = w
      canvas.height = h
      radius = BRUSH * dpr
      diam = Math.ceil(radius * 2)
      brush = document.createElement('canvas')
      brush.width = brush.height = diam
      bctx = brush.getContext('2d')
      const c = diam / 2
      grad = bctx!.createRadialGradient(c, c, 0, c, c, c)
      grad.addColorStop(0, 'rgba(255,255,255,1)')
      grad.addColorStop(0.55, 'rgba(255,255,255,0.82)')
      grad.addColorStop(1, 'rgba(255,255,255,0)')
      ok = false
      if (img.complete && img.naturalWidth) {
        cover = document.createElement('canvas')
        cover.width = w
        cover.height = h
        // object-fit: cover
        const s = Math.max(w / img.naturalWidth, h / img.naturalHeight)
        const dw = img.naturalWidth * s
        const dh = img.naturalHeight * s
        cover.getContext('2d')!.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh)
        ok = true
      }
    }
    img.addEventListener('load', build)
    const ro = new ResizeObserver(build)
    ro.observe(wrap)

    const stamp = (x: number, y: number) => {
      if (!bctx || !brush || !cover || !grad) return
      const c = diam / 2
      bctx.globalCompositeOperation = 'source-over'
      bctx.clearRect(0, 0, diam, diam)
      bctx.fillStyle = grad
      bctx.fillRect(0, 0, diam, diam)
      bctx.globalCompositeOperation = 'source-in'
      bctx.drawImage(cover, x - c, y - c, diam, diam, 0, 0, diam, diam)
      ctx.globalCompositeOperation = 'source-over'
      ctx.drawImage(brush, x - c, y - c)
    }

    const tick = () => {
      const drawing = points.length > 0
      if (drawing) idle = 0
      else if (++idle > FADE_FRAMES) {
        running = false
        return
      }
      const fade = drawing ? DECAY : Math.min(DECAY + idle * 0.004, 0.5)
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = `rgba(0,0,0,${fade})`
      ctx.fillRect(0, 0, w, h)
      if (drawing) {
        for (const p of points) stamp(p.x, p.y)
        points.length = 0
      }
      if (idle === FADE_FRAMES) {
        ctx.globalCompositeOperation = 'source-over'
        ctx.clearRect(0, 0, w, h)
      }
      raf = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      if (!ok) return
      const r = wrap.getBoundingClientRect()
      const x = (e.clientX - r.left) * dpr
      const y = (e.clientY - r.top) * dpr
      if (x < -radius || y < -radius || x > w + radius || y > h + radius) {
        last = null
        return
      }
      if (last) {
        const dx = x - last.x
        const dy = y - last.y
        const step = Math.max(radius * 0.3, 1)
        const n = Math.min(Math.ceil(Math.hypot(dx, dy) / step), MAX_POINTS)
        for (let i = 1; i <= n; i++) points.push({ x: last.x + (dx * i) / n, y: last.y + (dy * i) / n })
      } else {
        points.push({ x, y })
      }
      last = { x, y }
      if (!running) {
        running = true
        idle = 0
        raf = requestAnimationFrame(tick)
      }
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onMove)
      img.removeEventListener('load', build)
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [revealSrc])

  return (
    <div ref={wrapRef} className="hero__bg">
      <Image src={baseSrc} alt="" fill priority sizes="100vw" className="hero__img" />
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  )
}
