import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { ProjectArchitecture } from '@/types'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { cn } from '@/lib/utils'

interface ArchGraphViewProps {
  arch: ProjectArchitecture
  compact?: boolean
  className?: string
  showTip?: boolean
}

/** Light-mode Blue & Indigo Interactive Node Graph */
export function ArchGraphView({
  arch,
  compact = false,
  className,
  showTip = true,
}: ArchGraphViewProps) {
  const [hovered, setHovered] = useState<string | null>(null)
  const reduced = usePrefersReducedMotion()
  const byId = useMemo(
    () => Object.fromEntries(arch.nodes.map((n) => [n.id, n])),
    [arch.nodes],
  )
  const tip = hovered ? byId[hovered] : null

  return (
    <div className={cn('relative', className)}>
      <svg
        viewBox="0 0 100 96"
        className={cn(
          'mx-auto block h-auto w-full',
          compact ? 'max-h-[200px] sm:max-h-[220px]' : 'max-h-[280px] sm:max-h-[320px]',
        )}
        role="img"
        aria-label={`${arch.label} architecture`}
      >
        {arch.edges.map((edge) => {
          const a = byId[edge.from]
          const b = byId[edge.to]
          if (!a || !b) return null
          const lit =
            hovered === edge.from ||
            hovered === edge.to ||
            (hovered != null &&
              arch.edges.some(
                (e) =>
                  (e.from === hovered && (e.to === edge.from || e.to === edge.to)) ||
                  (e.to === hovered && (e.from === edge.from || e.from === edge.to)),
              ))
          return (
            <g key={`${edge.from}-${edge.to}`}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={lit ? 'rgba(17,17,17,0.75)' : 'rgba(17,17,17,0.14)'}
                strokeWidth={lit ? 0.5 : 0.28}
                className="transition-[stroke,stroke-width] duration-300"
              />
              {!reduced ? (
                <circle r="0.6" fill="#111111" opacity="0.85">
                  <animateMotion
                    dur="3.2s"
                    repeatCount="indefinite"
                    path={`M${a.x},${a.y} L${b.x},${b.y}`}
                  />
                  <animate
                    attributeName="opacity"
                    values="0;0.9;0.9;0"
                    keyTimes="0;0.12;0.85;1"
                    dur="3.2s"
                    repeatCount="indefinite"
                  />
                </circle>
              ) : null}
            </g>
          )
        })}

        {arch.nodes.map((node) => {
          const hot = hovered === node.id
          const related =
            hovered != null &&
            arch.edges.some(
              (e) =>
                (e.from === hovered && e.to === node.id) ||
                (e.to === hovered && e.from === node.id),
            )
          const dim = hovered != null && !hot && !related
          return (
            <g
              key={node.id}
              transform={`translate(${node.x} ${node.y})`}
              className="cursor-pointer"
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(node.id)}
              onBlur={() => setHovered(null)}
              tabIndex={0}
              role="button"
              aria-label={`${node.label}: ${node.description}`}
            >
              <rect
                x={-9.5}
                y={-5.8}
                width={19}
                height={11.6}
                rx={1.1}
                fill={hot ? '#f3f3f3' : '#ffffff'}
                stroke={
                  hot ? '#111111' : related ? '#555555' : 'rgba(17,17,17,0.18)'
                }
                strokeWidth={hot ? 0.48 : 0.3}
                opacity={dim ? 0.35 : 1}
                style={{
                  filter: hot
                    ? 'drop-shadow(0 2px 6px rgba(0,0,0,0.18))'
                    : 'drop-shadow(0 1px 2px rgba(0,0,0,0.06))',
                }}
              />
              <text
                textAnchor="middle"
                y={1.1}
                className="fill-[#111111] text-[2.35px] font-semibold"
                style={{ fontFamily: 'Inter, sans-serif' }}
                opacity={dim ? 0.35 : 1}
              >
                {node.label}
              </text>
            </g>
          )
        })}
      </svg>

      {showTip ? (
        <AnimatePresence mode="wait">
          {tip ? (
            <motion.p
              key={tip.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={cn(
                'font-[family-name:var(--font-mono)] text-[10px] text-[#111111] sm:text-[11px]',
                compact ? 'mt-2 px-1' : 'mt-3',
              )}
            >
              <span className="font-semibold text-slate-900">{tip.label}</span>
              {' — '}
              {tip.description}
            </motion.p>
          ) : (
            <p
              className={cn(
                'font-[family-name:var(--font-mono)] text-[10px] text-slate-500 sm:text-[11px]',
                compact ? 'mt-2 px-1' : 'mt-3',
              )}
            >
              Hover a node to inspect connected data flow
            </p>
          )}
        </AnimatePresence>
      ) : null}
    </div>
  )
}
