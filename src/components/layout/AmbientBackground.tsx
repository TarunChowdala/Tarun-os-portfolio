import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/** Crisp airy white backdrop with subtle blue & indigo ambient washes. */
export function AmbientBackground() {
  const reduced = usePrefersReducedMotion()

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-white">
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 20% -5%, rgba(37, 99, 235, 0.08), transparent 60%),
            radial-gradient(ellipse 70% 45% at 85% 5%, rgba(79, 70, 229, 0.07), transparent 55%),
            radial-gradient(ellipse 55% 45% at 90% 90%, rgba(14, 165, 233, 0.05), transparent 55%),
            #ffffff
          `,
        }}
      />

      {!reduced ? (
        <motion.div
          className="absolute -left-1/4 top-[25%] h-[42vh] w-[48vw] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.06)_0%,transparent_70%)] blur-3xl"
          animate={{ x: [0, 45, 0], y: [0, 28, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        />
      ) : null}
    </div>
  )
}
