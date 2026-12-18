import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const BACK_ITEMS = [
  'FULL STACK ENGINEER',
  'REACT & FASTAPI',
  'GENAI & RAG SYSTEMS',
  'VOICE & DESKTOP AGENTS',
  'PRODUCTION SAAS',
] as const

const FRONT_ITEMS = [
  'AVAILABLE FOR FREELANCE',
  'OPEN TO OPPORTUNITIES',
  'BUILDING JARVIS OS',
  'SHIPPING FAST & CLEAN',
  'LET’S BUILD TOGETHER',
] as const

function BannerRow({
  items,
  dark = false,
}: {
  items: readonly string[]
  dark?: boolean
}) {
  const repeated = [...items, ...items, ...items, ...items]
  return (
    <div className="flex w-max items-center gap-6 px-4">
      {repeated.map((label, idx) => (
        <span key={`${label}-${idx}`} className="inline-flex items-center gap-6">
          <span
            className={
              dark
                ? 'text-[13px] font-medium uppercase tracking-[0.12em] text-white sm:text-[15px]'
                : 'text-[13px] font-medium uppercase tracking-[0.12em] text-[#111111] sm:text-[15px]'
            }
          >
            {label}
          </span>
          <span
            aria-hidden
            className={
              dark
                ? 'h-1.5 w-1.5 rounded-full bg-emerald-400'
                : 'h-1.5 w-1.5 rounded-full bg-black/35'
            }
          />
        </span>
      ))}
    </div>
  )
}

export function CrossBanner() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  })

  const leftDrift = useTransform(smoothProgress, [0, 1], ['0%', '-18%'])
  const rightDrift = useTransform(smoothProgress, [0, 1], ['-18%', '0%'])

  return (
    <section
      ref={containerRef}
      aria-label="Availability and focus areas"
      className="relative overflow-hidden border-b border-black/10 bg-[#f5f5f4] py-16 sm:py-22"
    >
      <div className="relative flex h-28 items-center justify-center sm:h-32">
        {/* Back Crossed Strip (+2.4deg, light surface) */}
        <div className="absolute -left-[8%] w-[116%] rotate-[2.4deg] border-y border-black/12 bg-[#e6e6e5] py-3.5 sm:py-4">
          <motion.div style={reduced ? undefined : { x: leftDrift }}>
            <BannerRow items={BACK_ITEMS} />
          </motion.div>
        </div>

        {/* Front Crossed Strip (-2.4deg, high-contrast black) */}
        <div className="absolute -left-[8%] w-[116%] -rotate-[2.4deg] border-y border-black/20 bg-[#111111] py-3.5 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.28)] sm:py-4">
          <motion.div style={reduced ? undefined : { x: rightDrift }}>
            <BannerRow items={FRONT_ITEMS} dark />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

