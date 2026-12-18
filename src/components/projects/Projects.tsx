import { useState } from 'react'
import { ArrowUpRight, ExternalLink, GitBranch } from 'lucide-react'
import { PROJECT_ARCHITECTURES, PROJECTS } from '@/data/site'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArchGraphView } from '@/components/architecture/ArchGraphView'
import { cn } from '@/lib/utils'
import type { Project } from '@/types'

type ProjectFilter = 'all' | 'ai' | 'web'

const FILTER_TABS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & Agents' },
  { id: 'web', label: 'Web & Commerce' },
]

const PROJECT_META: Record<string, { category: string; group: Exclude<ProjectFilter, 'all'> }> = {
  contactswing: { category: 'AI SaaS · Voice, SMS & WhatsApp', group: 'ai' },
  scout: { category: 'AI Agent · LangGraph', group: 'ai' },
  smartchat: { category: 'GenAI · Document RAG', group: 'ai' },
  madivra: { category: 'E-Commerce · Clothing', group: 'web' },
  nexskale: { category: 'Agency · Web & AI', group: 'web' },
  pvnmart: { category: 'E-Commerce · Grocery & Artisanal', group: 'web' },
}

const SHOWCASE_PROJECTS = PROJECTS.filter((p) => p.id in PROJECT_META)

function MinimalCardVisual({ project }: { project: Project }) {
  if (project.coverImage) {
    return (
      <img
        src={project.coverImage}
        alt={project.title}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
      />
    )
  }

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-8 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
      style={{ background: project.coverGradient }}
    >
      <div className="relative w-full max-w-[300px] rounded-[6px] border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
        <div className="flex items-center justify-between font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-white/60">
          <span>Production Platform</span>
          <span>Live</span>
        </div>
        <div className="mt-4 space-y-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <div
              key={tech}
              className="flex items-center justify-between border-b border-white/10 pb-1.5 text-xs text-white/85 last:border-b-0 last:pb-0"
            >
              <span>{tech}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectDetail({
  project,
  defaultTab = 'overview',
}: {
  project: Project
  defaultTab?: string
}) {
  const arch = PROJECT_ARCHITECTURES.find((a) => a.id === project.id)

  return (
    <>
      <DialogHeader>
        <DialogTitle>{project.title}</DialogTitle>
        <DialogDescription>{project.tagline}</DialogDescription>
      </DialogHeader>

      <div className="overflow-hidden rounded-[6px] border border-black/10 bg-[#f7f7f7] p-2 sm:p-3">
        {arch ? (
          <ArchGraphView arch={arch} compact showTip />
        ) : project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.title}
            className="h-44 w-full rounded-[4px] object-cover object-center"
          />
        ) : (
          <div
            className="flex h-28 items-end rounded-[4px] px-5 pb-4 text-white"
            style={{ background: project.coverGradient }}
          >
            <div>
              <p className="text-lg font-medium tracking-tight">{project.title}</p>
              <p className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-white/70">
                Production platform · Private repository
              </p>
            </div>
          </div>
        )}
      </div>

      <Tabs defaultValue={defaultTab}>
        <TabsList className="flex w-full flex-wrap justify-start gap-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="architecture">Architecture</TabsTrigger>
          <TabsTrigger value="stack">Tech Stack</TabsTrigger>
          <TabsTrigger value="challenges">Challenges</TabsTrigger>
          <TabsTrigger value="links">Links</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <p className="text-sm leading-relaxed text-[#444444]">{project.overview}</p>
        </TabsContent>
        <TabsContent value="architecture">
          <p className="text-sm leading-relaxed text-[#444444]">
            {arch?.summary ?? project.architecture}
          </p>
        </TabsContent>
        <TabsContent value="stack">
          <ul className="flex flex-wrap gap-2">
            {project.techStack.map((t) => (
              <li
                key={t}
                className="rounded-[6px] border border-black/10 bg-[#f3f3f3] px-3 py-1 text-xs font-medium text-[#111111]"
              >
                {t}
              </li>
            ))}
          </ul>
        </TabsContent>
        <TabsContent value="challenges">
          <ul className="space-y-2">
            {project.challenges.map((c) => (
              <li key={c} className="flex gap-2.5 text-sm text-[#444444]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]" />
                {c}
              </li>
            ))}
          </ul>
        </TabsContent>
        <TabsContent value="links">
          <div className="flex flex-wrap gap-3">
            {project.demoUrl ? (
              <Button onClick={() => window.open(project.demoUrl, '_blank')}>
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </Button>
            ) : null}
            {project.githubUrl ? (
              <Button variant="outline" onClick={() => window.open(project.githubUrl, '_blank')}>
                <GitBranch className="h-4 w-4" />
                GitHub Repo
              </Button>
            ) : null}
          </div>
        </TabsContent>
      </Tabs>
    </>
  )
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [filter, setFilter] = useState<ProjectFilter>('all')

  const visibleProjects =
    filter === 'all'
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter((p) => PROJECT_META[p.id]?.group === filter)

  return (
    <section id="projects" className="border-b border-black/10 bg-[#f5f5f4] py-12 sm:py-16">
      <div className="editorial-container">
        {/* Section Header: Selected Works + Minimal Filter Pills */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 md:flex-row md:items-end">
          <h2 className="text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium leading-none tracking-[-0.04em] text-[#111111]">
            Selected Works
            <sup className="ml-1.5 text-[13px] font-normal tracking-normal text-[#666666] sm:text-[14px]">
              (23–26)
            </sup>
          </h2>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap items-center gap-1.5 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    'cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors sm:text-[14px]',
                    active
                      ? 'bg-[#111111] text-white'
                      : 'bg-[#e6e6e5] text-[#444444] hover:bg-[#dadad9] hover:text-[#111111]',
                  )}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* 2-Column Visual Work Grid with Details Inside Each Card */}
        <div className="grid gap-2.5 sm:gap-3 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const meta = PROJECT_META[project.id]
            return (
              <article
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelected(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelected(project)
                  }
                }}
                className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-[6px] border border-black/8 bg-[#141414] focus-visible:ring-2 focus-visible:ring-[#111111]"
              >
                <MinimalCardVisual project={project} />

                {/* Subtle bottom gradient for crisp white text */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                />

                {/* Top-Right Circular Arrow Affordance */}
                <span
                  aria-hidden
                  className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:bg-white group-hover:text-[#111111]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>

                {/* Bottom-Left Details + Bottom-Right Live Link Inside Card */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div className="min-w-0">
                    <h3 className="text-[20px] font-medium tracking-[-0.025em] text-white sm:text-[24px]">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] text-white/80 sm:text-[14px]">
                      {meta?.category ?? 'Engineering'}
                    </p>
                  </div>

                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-[12px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#111111] sm:text-[13px]"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>
      </div>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
      >
        <DialogContent>
          {selected ? <ProjectDetail key={selected.id} project={selected} /> : null}
        </DialogContent>
      </Dialog>
    </section>
  )
}
