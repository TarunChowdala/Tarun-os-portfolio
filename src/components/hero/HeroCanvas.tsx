import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

interface GridDot {
  ox: number
  oy: number
  x: number
  y: number
  vx: number
  vy: number
}

interface Shockwave {
  x: number
  y: number
  r: number
  maxR: number
  alpha: number
}

/**
 * Minimal Monochrome Interactive Dot-Grid Canvas:
 * - Architectural evenly spaced dot matrix on #f5f5f4
 * - Smooth pointer proximity repulsion + size/contrast boost
 * - Subtle click shockwave ripple
 */
export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let raf = 0
    let dots: GridDot[] = []
    const waves: Shockwave[] = []

    const pointer = {
      x: -9999,
      y: -9999,
      lx: -9999,
      ly: -9999,
      active: false,
    }

    const GAP = 26
    const INTERACT_RADIUS = 155
    const BASE_RADIUS = 1.15

    const buildGrid = () => {
      dots = []
      const cols = Math.floor(width / GAP)
      const rows = Math.floor(height / GAP)
      const offsetX = (width - cols * GAP) / 2
      const offsetY = (height - rows * GAP) / 2

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = offsetX + c * GAP
          const y = offsetY + r * GAP
          dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 })
        }
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildGrid()
    }

    resize()
    window.addEventListener('resize', resize)

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const nx = e.clientX - rect.left
      const ny = e.clientY - rect.top
      if (nx >= 0 && nx <= rect.width && ny >= 0 && ny <= rect.height) {
        pointer.x = nx
        pointer.y = ny
        if (!pointer.active) {
          pointer.lx = nx
          pointer.ly = ny
          pointer.active = true
        }
      } else {
        pointer.active = false
      }
    }

    const onLeave = () => {
      pointer.active = false
    }

    const onClick = (e: MouseEvent) => {
      if (reduced) return
      const rect = canvas.getBoundingClientRect()
      const cx = e.clientX - rect.left
      const cy = e.clientY - rect.top
      if (cx < 0 || cx > rect.width || cy < 0 || cy > rect.height) return
      waves.push({
        x: cx,
        y: cy,
        r: 12,
        maxR: 280,
        alpha: 0.35,
      })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointercancel', onLeave, { passive: true })
    window.addEventListener('click', onClick, { passive: true })

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      if (pointer.active) {
        pointer.lx += (pointer.x - pointer.lx) * 0.2
        pointer.ly += (pointer.y - pointer.ly) * 0.2
      }

      for (let i = waves.length - 1; i >= 0; i--) {
        waves[i].r += 8
        waves[i].alpha *= 0.94
        if (waves[i].alpha < 0.02 || waves[i].r > waves[i].maxR) {
          waves.splice(i, 1)
        }
      }

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]
        let intensity = 0

        if (!reduced) {
          if (pointer.active) {
            const dx = d.ox - pointer.lx
            const dy = d.oy - pointer.ly
            const dist = Math.hypot(dx, dy)
            if (dist < INTERACT_RADIUS && dist > 0.01) {
              const norm = 1 - dist / INTERACT_RADIUS
              intensity = norm
              const push = norm * norm * 14
              const tx = d.ox + (dx / dist) * push
              const ty = d.oy + (dy / dist) * push
              d.vx += (tx - d.x) * 0.16
              d.vy += (ty - d.y) * 0.16
            } else {
              d.vx += (d.ox - d.x) * 0.09
              d.vy += (d.oy - d.y) * 0.09
            }
          } else {
            d.vx += (d.ox - d.x) * 0.09
            d.vy += (d.oy - d.y) * 0.09
          }

          for (let w = 0; w < waves.length; w++) {
            const wave = waves[w]
            const wdx = d.ox - wave.x
            const wdy = d.oy - wave.y
            const wDist = Math.hypot(wdx, wdy)
            const band = Math.abs(wDist - wave.r)
            if (band < 32 && wDist > 0.01) {
              const waveBoost = (1 - band / 32) * wave.alpha
              intensity = Math.max(intensity, waveBoost * 1.6)
              d.vx += (wdx / wDist) * waveBoost * 4.5
              d.vy += (wdy / wDist) * waveBoost * 4.5
            }
          }

          d.vx *= 0.76
          d.vy *= 0.76
          d.x += d.vx
          d.y += d.vy
        }

        const radius = BASE_RADIUS + intensity * 1.35
        const alpha = 0.16 + intensity * 0.48
        ctx.fillStyle = `rgba(17, 17, 17, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reduced) {
        raf = requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointercancel', onLeave)
      window.removeEventListener('click', onClick)
    }
  }, [reduced])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  )
}
