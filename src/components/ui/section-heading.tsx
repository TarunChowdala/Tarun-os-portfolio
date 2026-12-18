import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  className?: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-12 max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            'mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.18em] text-blue-700',
            align === 'center' && 'justify-center',
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
          <span>{eyebrow}</span>
        </div>
      ) : null}
      <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,4.4vw,3.4rem)] font-bold leading-[1.05] tracking-[-0.03em] text-slate-900">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  )
}
