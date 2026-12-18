import { motion } from 'framer-motion'
import { SITE } from '@/data/site'
import { HeroCanvas } from '@/components/hero/HeroCanvas'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const DISCIPLINES = ['FULL STACK SYSTEMS', 'REACT & FASTAPI', 'GENAI & AGENTS'] as const

export function Hero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="hero" className="relative overflow-hidden border-b border-black/10 bg-[#f5f5f4]">
      <HeroCanvas />

      <div className="editorial-container relative z-[1] flex min-h-dvh flex-col justify-between pb-7 pt-24 md:pb-8 md:pt-[18vh]">
        {/* Centered Clean Monochrome Portrait (positioned below navbar with top breathing room) */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none relative order-2 mx-auto my-4 h-[380px] w-full max-w-[540px] select-none sm:h-[460px] md:order-none md:absolute md:bottom-0 md:left-1/2 md:top-[11vh] md:my-0 md:h-auto md:w-[min(54vw,720px)] md:max-w-none md:-translate-x-1/2"
        >
          <img
            src="/me-hero.webp"
            alt={`${SITE.name} portrait`}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[50%_6%] grayscale"
          />
          {/* Subtle bottom fade only at the base so bottom discipline labels stay legible */}
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#f5f5f4] via-[#f5f5f4]/75 to-transparent"
          />
        </motion.div>

        {/* Main Row: Left Display Title + Right Bio */}
        <div className="relative z-10 order-1 flex flex-col justify-between gap-6 md:order-none md:flex-row md:items-start">
          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(4.2rem,9.2vw,8rem)] font-medium leading-[0.94] tracking-[-0.045em] text-[#111111]"
          >
            Tarun
            <br />
            Chowdala
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[330px] text-[15px] leading-[1.48] tracking-[-0.015em] text-[#222222] sm:text-[17px] md:mr-[3%] md:pt-2"
          >
            Full stack &amp; GenAI engineer based in India. Building React, FastAPI and agentic
            products for teams who care about the details.
          </motion.p>
        </div>

        {/* Bottom Row: Three Evenly Spaced Discipline Labels (CTA pills float fixed bottom-right) */}
        <div className="relative z-10 order-3 mt-auto pt-10 sm:pt-16 md:order-none md:pt-20 md:pr-64">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-6">
            {DISCIPLINES.map((label) => (
              <span
                key={label}
                className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#222222] sm:text-[13px]"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
