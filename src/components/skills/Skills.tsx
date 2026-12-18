import { useMemo, useState, type ComponentType, type CSSProperties } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Atom,
  Bot,
  Box,
  Braces,
  Cloud,
  Code2,
  Database,
  FileCode2,
  Layers,
  Network,
  Server,
  Sparkles,
  Zap,
} from 'lucide-react'
import { SKILLS } from '@/data/site'
import { SectionHeading } from '@/components/ui/section-heading'
import { SectionReveal } from '@/components/ui/section-reveal'
import { cn } from '@/lib/utils'
import type { SkillNode } from '@/types'

const LAYERS = [
  { id: 'frontend', label: 'Frontend', x: 8 },
  { id: 'python', label: 'Python', x: 28 },
  { id: 'node', label: 'Node', x: 46 },
  { id: 'data', label: 'Data', x: 64 },
  { id: 'ai', label: 'GenAI', x: 80 },
  { id: 'cloud', label: 'Cloud', x: 94 },
] as const

const CATEGORY_COLOR: Record<SkillNode['category'], string> = {
  language: '#2563eb',
  framework: '#4f46e5',
  ai: '#0284c7',
  infra: '#4338ca',
  tool: '#0f766e',
}

const CATEGORY_LABEL: Record<SkillNode['category'], string> = {
  language: 'Languages',
  framework: 'Frameworks',
  ai: 'AI & Vectors',
  infra: 'Data & Infra',
  tool: 'Tooling',
}

const SKILL_ICON: Record<string, ComponentType<{ className?: string; style?: CSSProperties }>> = {
  js: FileCode2,
  ts: Braces,
  python: Code2,
  react: Atom,
  fastapi: Zap,
  node: Server,
  langchain: Bot,
  postgres: Database,
  redis: Layers,
  vector: Network,
  gcp: Cloud,
  docker: Box,
  zustand: Sparkles,
  mongo: Database,
}

/** Light Blue & Indigo Interactive Systems Topology */
export function Skills() {
  const [active, setActive] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>('react')
  const [filter, setFilter] = useState<SkillNode['category'] | 'all'>('all')

  const edges = useMemo(() => {
    const pairs: { key: string; x1: number; y1: number; x2: number; y2: number; lit: boolean }[] =
      []
    const byId = Object.fromEntries(SKILLS.map((s) => [s.id, s]))
    const seen = new Set<string>()
    const focusId = active ?? expanded

    for (const node of SKILLS) {
      for (const rel of node.related) {
        const other = byId[rel]
        if (!other) continue
        const key = [node.id, rel].sort().join('-')
        if (seen.has(key)) continue
        seen.add(key)
        const lit = focusId === node.id || focusId === rel
        pairs.push({
          key,
          x1: node.x,
          y1: node.y,
          x2: other.x,
          y2: other.y,
          lit,
        })
      }
    }
    return pairs
  }, [active, expanded])

  const selected = SKILLS.find((s) => s.id === (active ?? expanded)) ?? SKILLS[0]
  const SelectedIcon = selected ? SKILL_ICON[selected.id] ?? Code2 : null
  const relatedNodes = useMemo(
    () => (selected ? SKILLS.filter((s) => selected.related.includes(s.id)) : []),
    [selected],
  )

  return (
    <SectionReveal id="skills" className="section-pad border-t border-slate-200/80 bg-white">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Capabilities"
            title="Full-stack systems topology."
            description="Hover or select any technology node to trace how frontend, APIs, vector stores, and cloud infrastructure connect."
            className="mb-0"
          />

          <div className="flex flex-wrap gap-1.5 pb-1">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={cn(
                'cursor-pointer rounded-full border px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.12em] transition-colors',
                filter === 'all'
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700',
              )}
            >
              All
            </button>
            {(Object.keys(CATEGORY_COLOR) as SkillNode['category'][]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter((prev) => (prev === cat ? 'all' : cat))}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.12em] transition-colors',
                  filter === cat
                    ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700',
                )}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: CATEGORY_COLOR[cat] }}
                />
                {CATEGORY_LABEL[cat]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.55fr_0.85fr]">
          {/* Interactive Topology Canvas */}
          <div
            className="relative h-[350px] overflow-hidden rounded-[var(--radius-xl)] border border-slate-200 bg-[#f8faff] shadow-xs sm:h-[400px]"
            onMouseLeave={() => setActive(null)}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, rgba(37, 99, 235, 0.14) 1px, transparent 0)',
                backgroundSize: '26px 26px',
              }}
            />

            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-3.5 z-[1] hidden sm:block">
              {LAYERS.map((layer) => (
                <span
                  key={layer.id}
                  className="absolute -translate-x-1/2 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400"
                  style={{ left: `${layer.x}%` }}
                >
                  {layer.label}
                </span>
              ))}
            </div>

            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden
            >
              {edges.map((e) => (
                <line
                  key={e.key}
                  x1={e.x1}
                  y1={e.y1}
                  x2={e.x2}
                  y2={e.y2}
                  stroke={e.lit ? 'rgba(37,99,235,0.75)' : 'rgba(15,23,42,0.1)'}
                  strokeWidth={e.lit ? 0.42 : 0.18}
                  strokeLinecap="round"
                  className="transition-[stroke,stroke-width] duration-300"
                />
              ))}
            </svg>

            {SKILLS.map((node) => {
              const Icon = SKILL_ICON[node.id] ?? Code2
              const color = CATEGORY_COLOR[node.category]
              const focusId = active ?? expanded
              const isHot = focusId === node.id
              const relatedHot =
                focusId !== null &&
                (SKILLS.find((s) => s.id === focusId)?.related.includes(node.id) ?? false)
              const filterDimmed = filter !== 'all' && node.category !== filter
              const focusDimmed = active !== null && !isHot && !relatedHot

              return (
                <button
                  key={node.id}
                  type="button"
                  data-cursor="NODE"
                  className={cn(
                    'group absolute z-[1] flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center gap-1.5 outline-none transition-all duration-300',
                    (filterDimmed || focusDimmed) && 'opacity-25',
                    isHot && 'z-[3] scale-110',
                  )}
                  style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  onMouseEnter={() => setActive(node.id)}
                  onFocus={() => setActive(node.id)}
                  onClick={() => setExpanded(node.id)}
                  aria-pressed={expanded === node.id}
                  aria-label={`${node.label}, ${node.category}`}
                >
                  <span
                    className={cn(
                      'relative flex h-9 w-9 items-center justify-center rounded-xl border bg-white shadow-sm transition-all duration-300 sm:h-11 sm:w-11',
                      isHot
                        ? 'border-blue-500 ring-4 ring-blue-500/15'
                        : relatedHot
                          ? 'border-indigo-300'
                          : 'border-slate-200 group-hover:border-blue-300',
                    )}
                    style={
                      {
                        boxShadow: isHot
                          ? `0 12px 26px -6px ${color}45`
                          : undefined,
                      } as CSSProperties
                    }
                  >
                    <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" style={{ color }} />
                  </span>
                  <span
                    className={cn(
                      'rounded-full bg-white/90 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[9px] font-medium leading-none tracking-wide shadow-2xs',
                      isHot ? 'text-blue-700' : 'text-slate-600',
                    )}
                  >
                    {node.label}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Live Skill Inspector */}
          <div className="glass flex flex-col justify-between rounded-[var(--radius-xl)] bg-white p-6 sm:p-7">
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="flex h-full flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {SelectedIcon ? (
                          <span
                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50"
                            style={{ color: CATEGORY_COLOR[selected.category] }}
                          >
                            <SelectedIcon className="h-5 w-5" />
                          </span>
                        ) : null}
                        <div>
                          <p className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.16em] text-indigo-600">
                            {CATEGORY_LABEL[selected.category]}
                          </p>
                          <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-slate-950">
                            {selected.label}
                          </h3>
                        </div>
                      </div>
                      <span className="font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums text-blue-600">
                        {selected.level}%
                      </span>
                    </div>

                    <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${selected.level}%` }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600"
                      />
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-slate-600">
                      {selected.description}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 pt-5">
                    <p className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
                      Connected in production
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {relatedNodes.map((rel) => (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => setExpanded(rel.id)}
                          className="cursor-pointer rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium text-blue-700 transition-colors hover:bg-blue-600 hover:text-white"
                        >
                          {rel.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </SectionReveal>
  )
}
