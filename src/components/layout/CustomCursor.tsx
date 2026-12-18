import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/**
 * Clean light-mode spring cursor for fine-pointer devices.
 * Adapts into Cobalt/Indigo pills when hovering `[data-cursor]` targets.
 */
export function CustomCursor() {
  const reduced = usePrefersReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [interactive, setInteractive] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [visible, setVisible] = useState(false)

  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const mouse = useRef({ x: -100, y: -100 })
  const ring = useRef({ x: -100, y: -100 })
  const rafRef = useRef(0)

  useEffect(() => {
    if (reduced) return
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return

    setEnabled(true)
    document.body.classList.add('has-custom-cursor')

    const onMove = (e: PointerEvent) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
      setVisible(true)

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
      }

      const target = e.target as HTMLElement | null
      if (target) {
        const cursorHost = target.closest<HTMLElement>('[data-cursor]')
        const customLabel = cursorHost?.getAttribute('data-cursor') || null
        const clickable = Boolean(
          target.closest('a, button, [role="button"], input, textarea, [data-cursor]'),
        )
        setLabel(customLabel)
        setInteractive(clickable)
      }
    }

    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)
    const onLeave = () => setVisible(false)

    const loop = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.17
      ring.current.y += (mouse.current.y - ring.current.y) * 0.17
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [reduced])

  if (!enabled || !visible) return null

  const hasLabel = Boolean(label)

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 will-change-transform"
        style={{
          transition:
            'width 220ms cubic-bezier(0.22,1,0.36,1), height 220ms cubic-bezier(0.22,1,0.36,1), background-color 220ms ease, border-color 220ms ease',
        }}
      >
        <div
          className="flex items-center justify-center rounded-full border transition-all duration-200"
          style={{
            width: hasLabel ? 'auto' : interactive ? 42 : 28,
            height: hasLabel ? 30 : interactive ? 42 : 28,
            paddingInline: hasLabel ? 14 : 0,
            transform: `scale(${pressed ? 0.88 : 1})`,
            background: hasLabel
              ? 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)'
              : interactive
                ? 'rgba(37, 99, 235, 0.1)'
                : 'transparent',
            borderColor: hasLabel
              ? 'rgba(79, 70, 229, 0.9)'
              : interactive
                ? 'rgba(37, 99, 235, 0.65)'
                : 'rgba(15, 23, 42, 0.25)',
            boxShadow: hasLabel ? '0 10px 26px -6px rgba(37, 99, 235, 0.45)' : undefined,
          }}
        >
          {hasLabel ? (
            <span className="whitespace-nowrap font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.16em] text-white">
              {label}
            </span>
          ) : null}
        </div>
      </div>

      <div ref={dotRef} className="fixed left-0 top-0 will-change-transform">
        <div
          className="rounded-full bg-indigo-600 transition-transform duration-150"
          style={{
            width: hasLabel ? 0 : 5,
            height: hasLabel ? 0 : 5,
            opacity: hasLabel ? 0 : 1,
            transform: `scale(${pressed ? 1.5 : 1})`,
          }}
        />
      </div>
    </div>
  )
}
