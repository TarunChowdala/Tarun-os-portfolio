import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { CURRENT_BUILD, JARVIS_ARCHITECTURE } from '@/data/site'
import { ArchGraphView } from '@/components/architecture/ArchGraphView'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function CurrentBuild() {
  const [open, setOpen] = useState(false)
  const reduced = usePrefersReducedMotion()

  return (
    <section id="building" className="border-b border-black/10 bg-[#f5f5f4] py-14 sm:py-20">
      <div className="editorial-container">
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.1em] text-[#555555] sm:text-[13px]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span>{CURRENT_BUILD.status}</span>
            </div>

            <h2 className="mt-2.5 text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium leading-none tracking-[-0.04em] text-[#111111]">
              {CURRENT_BUILD.title}
              <sup className="ml-2 text-[13px] font-normal tracking-normal text-[#666666] sm:text-[14px]">
                ({CURRENT_BUILD.version})
              </sup>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full bg-[#111111] px-5 py-2.5 text-[14px] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-[#262626] sm:self-auto"
          >
            <span>Architecture &amp; Details</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* 2-Column Editorial Spotlight */}
        <div className="grid gap-8 lg:grid-cols-[1.22fr_0.78fr] lg:items-start lg:gap-12">
          {/* Left: Interactive Studio Showcase Frame */}
          <article
            role="button"
            tabIndex={0}
            onClick={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setOpen(true)
              }
            }}
            className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-[6px] bg-[#03060a] focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            {reduced ? (
              <img
                src={CURRENT_BUILD.coverImage}
                alt={`${CURRENT_BUILD.title} ${CURRENT_BUILD.version} voice and desktop AI interface`}
                className="h-full w-full object-contain object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
              />
            ) : (
              <video
                src={CURRENT_BUILD.coverVideo}
                poster={CURRENT_BUILD.coverImage}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label={`${CURRENT_BUILD.title} ${CURRENT_BUILD.version} live interface demo`}
                className="h-full w-full object-contain object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
              />
            )}

            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
            />

            <span
              aria-hidden
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:bg-white group-hover:text-[#111111]"
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>

            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-2 p-5 sm:p-7">
              <div>
                <h3 className="text-[20px] font-medium tracking-[-0.025em] text-white sm:text-[24px]">
                  {CURRENT_BUILD.tagline}
                </h3>
                <p className="mt-0.5 text-[13px] text-white/75 sm:text-[14px]">
                  {CURRENT_BUILD.platform}
                </p>
              </div>
              <span className="rounded-[6px] border border-white/15 bg-black/45 px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-white/85 backdrop-blur-md">
                Active Lab
              </span>
            </div>
          </article>

          {/* Right: Concise Technical Summary & Execution Pillars */}
          <div className="flex flex-col justify-between">
            <p className="text-[15px] leading-[1.65] text-[#333333] sm:text-[16px]">
              {CURRENT_BUILD.shortDescription}
            </p>

            <div className="mt-6 divide-y divide-black/10 border-b border-t border-black/10">
              {CURRENT_BUILD.pillars.map((pillar) => (
                <div key={pillar.label} className="py-4">
                  <h4 className="text-[15px] font-medium tracking-[-0.015em] text-[#111111]">
                    {pillar.label}
                  </h4>
                  <p className="mt-1 text-[14px] leading-[1.55] text-[#555555]">{pillar.detail}</p>
                </div>
              ))}
            </div>

            <ul className="mt-6 flex flex-wrap gap-1.5">
              {CURRENT_BUILD.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-[6px] border border-black/10 bg-white px-2.5 py-1 text-[12px] font-medium text-[#111111]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Deep Architecture & Breakdown Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {CURRENT_BUILD.title} — {CURRENT_BUILD.tagline}
            </DialogTitle>
            <DialogDescription>
              {CURRENT_BUILD.status} · {CURRENT_BUILD.version} · {CURRENT_BUILD.platform}
            </DialogDescription>
          </DialogHeader>

          <div className="overflow-hidden rounded-[6px] border border-black/10 bg-[#f7f7f7] p-2 sm:p-3">
            <ArchGraphView arch={JARVIS_ARCHITECTURE} compact showTip />
          </div>

          <Tabs defaultValue="architecture">
            <TabsList className="flex w-full flex-wrap justify-start gap-1">
              <TabsTrigger value="architecture">Architecture</TabsTrigger>
              <TabsTrigger value="demo">Live Demo</TabsTrigger>
              <TabsTrigger value="highlights">Key Engineering</TabsTrigger>
              <TabsTrigger value="stack">Tech Stack</TabsTrigger>
            </TabsList>

            <TabsContent value="architecture">
              <p className="text-sm leading-relaxed text-[#444444]">
                {JARVIS_ARCHITECTURE.summary}
              </p>
            </TabsContent>

            <TabsContent value="demo">
              <div className="overflow-hidden rounded-[6px] border border-black/10 bg-[#03060a]">
                <video
                  src={CURRENT_BUILD.coverVideo}
                  poster={CURRENT_BUILD.coverImage}
                  controls
                  autoPlay={!reduced}
                  loop
                  muted
                  playsInline
                  className="aspect-[16/9] w-full object-contain"
                />
              </div>
            </TabsContent>

            <TabsContent value="highlights">
              <ul className="space-y-3">
                {CURRENT_BUILD.pillars.map((pillar) => (
                  <li key={pillar.label} className="text-sm leading-relaxed text-[#444444]">
                    <strong className="font-medium text-[#111111]">{pillar.label}: </strong>
                    {pillar.detail}
                  </li>
                ))}
              </ul>
            </TabsContent>

            <TabsContent value="stack">
              <ul className="flex flex-wrap gap-2">
                {CURRENT_BUILD.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-[6px] border border-black/10 bg-[#f3f3f3] px-3 py-1 text-xs font-medium text-[#111111]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </section>
  )
}

