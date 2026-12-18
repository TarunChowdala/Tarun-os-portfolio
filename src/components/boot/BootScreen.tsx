import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { SITE } from '@/data/site'

interface BootScreenProps {
  onComplete: () => void
  skip?: boolean
}

/** Crisp 850ms editorial curtain reveal — fast, purposeful, skippable. */
export function BootScreen({ onComplete, skip }: BootScreenProps) {
  const [count, setCount] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    if (skip) {
      onComplete()
      return
    }

    const duration = 720
    const start = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(eased * 100))

      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setExiting(true)
        window.setTimeout(onComplete, 420)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete, skip])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050508] px-6 py-8 sm:px-12 sm:py-10"
      initial={{ y: 0 }}
      animate={exiting ? { y: '-100%' } : { y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[var(--color-muted)]">
        <span>{SITE.name}</span>
        <button
          type="button"
          onClick={() => {
            setExiting(true)
            window.setTimeout(onComplete, 200)
          }}
          className="cursor-pointer text-[var(--color-accent)] transition-opacity hover:opacity-80"
        >
          Skip →
        </button>
      </div>

      <div className="my-auto flex flex-col items-start">
        <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.22em] text-[var(--color-accent)]">
          Full Stack · GenAI Systems
        </p>
        <div className="mt-4 flex items-baseline gap-4">
          <span className="font-[family-name:var(--font-display)] text-[clamp(3.5rem,12vw,8rem)] font-bold leading-none tracking-tighter text-[var(--color-fg)] tabular-nums">
            {String(count).padStart(2, '0')}
          </span>
          <span className="font-[family-name:var(--font-serif)] text-2xl italic text-[var(--color-muted)] sm:text-4xl">
            %
          </span>
        </div>
      </div>

      <div className="w-full">
        <div className="h-px w-full overflow-hidden bg-white/10">
          <div
            className="h-full bg-[var(--color-accent)] transition-[width] duration-75"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>
    </motion.div>
  )
}
