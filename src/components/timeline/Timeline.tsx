import { useState } from 'react'
import { motion } from 'framer-motion'
import { TIMELINE } from '@/data/site'
import { SectionHeading } from '@/components/ui/section-heading'
import { SectionReveal } from '@/components/ui/section-reveal'
import { cn } from '@/lib/utils'

/** Clean White + Blue/Indigo Career Trajectory */
export function Timeline() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <SectionReveal
      id="timeline"
      className="section-pad border-t border-slate-200/80 bg-[#f8faff]/70"
    >
      <div className="container-wide">
        <SectionHeading
          eyebrow="Experience"
          title="Career trajectory."
          description="From Computer Science foundations to full-stack ownership on production AI SaaS and GenAI systems."
        />

        <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-slate-200 bg-white shadow-xs">
          {TIMELINE.map((event, idx) => {
            const open = hovered === event.id
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.48, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHovered(event.id)}
                onMouseLeave={() => setHovered(null)}
                className={cn(
                  'group relative grid gap-4 border-b border-slate-100 px-5 py-7 transition-colors duration-300 last:border-b-0 sm:grid-cols-[180px_1fr_auto] sm:items-start sm:gap-8 sm:px-8 sm:py-8',
                  open && 'bg-blue-50/45',
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      'h-2.5 w-2.5 rounded-full transition-all duration-300',
                      open
                        ? 'scale-125 bg-indigo-600 shadow-[0_0_12px_rgba(79,70,229,0.55)]'
                        : 'bg-blue-200',
                    )}
                  />
                  <span className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
                    {String(idx + 1).padStart(2, '0')} · {event.year}
                  </span>
                </div>

                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-slate-950 transition-colors group-hover:text-blue-700 sm:text-2xl">
                    {event.title}
                  </h3>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-[0.12em] text-indigo-600">
                    {event.org}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                    {event.description}
                  </p>
                </div>

                {event.tags ? (
                  <ul className="flex flex-wrap gap-1.5 sm:max-w-[220px] sm:justify-end">
                    {event.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-medium text-blue-700"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionReveal>
  )
}
