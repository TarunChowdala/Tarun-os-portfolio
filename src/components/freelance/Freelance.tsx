import { ExternalLink, Briefcase, ArrowUpRight, Sparkles } from 'lucide-react'
import { PROJECTS, SITE } from '@/data/site'
import { SectionReveal } from '@/components/ui/section-reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { useAIChatLauncher } from '@/components/ai/AIChatContext'

const SERVICES = [
  {
    num: '01',
    title: 'Full-Stack Web Applications',
    detail: 'Responsive React + TypeScript frontends backed by FastAPI or Node.js APIs.',
  },
  {
    num: '02',
    title: 'E-Commerce & Payment Pipelines',
    detail: 'Storefronts with OTP auth, Razorpay checkout, webhook safety, and Shiprocket.',
  },
  {
    num: '03',
    title: 'GenAI, RAG & Agentic Workflows',
    detail: 'Document Q&A with FAISS vectors, tool-calling LangGraph agents, and Gemini.',
  },
  {
    num: '04',
    title: 'Dockerized Cloud Deployments',
    detail: 'Production VPS / GCP setup, Redis queues, SSL, and end-to-end observability.',
  },
] as const

const madvira = PROJECTS.find((p) => p.id === 'madivra')

/** Crisp Blue/White/Indigo Freelance Showcase */
export function Freelance() {
  const { askPrompt } = useAIChatLauncher()

  return (
    <SectionReveal
      id="freelance"
      className="section-pad border-t border-slate-200/80 bg-[#f8faff]/70"
    >
      <div className="container-wide">
        <SectionHeading
          eyebrow="Freelance"
          title="Available for freelance builds."
          description={`${SITE.freelancing}. End-to-end product execution — from polished storefront UIs to payment webhooks and GenAI features.`}
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-stretch">
          <div className="flex flex-col justify-between rounded-[var(--radius-xl)] border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div>
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.16em] text-indigo-600">
                <Briefcase className="h-3.5 w-3.5" />
                Scope of delivery
              </p>

              <ul className="mt-6 divide-y divide-slate-100">
                {SERVICES.map((item) => (
                  <li key={item.num} className="group py-4 transition-colors first:pt-0 last:pb-0">
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 font-[family-name:var(--font-mono)] text-xs font-semibold text-blue-600">
                        {item.num}
                      </span>
                      <div>
                        <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-slate-900 transition-colors group-hover:text-blue-600 sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-100 pt-6">
              <a
                href={`mailto:${SITE.email}?subject=Freelance%20inquiry`}
                data-cursor="EMAIL"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 font-[family-name:var(--font-display)] text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.45)] transition-all hover:brightness-110"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                data-cursor="ASK"
                onClick={() =>
                  askPrompt('What freelance work and e-commerce builds has Tarun shipped?', {
                    preset: 'projects',
                  })
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 font-[family-name:var(--font-display)] text-sm font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700"
              >
                <Sparkles className="h-4 w-4 text-indigo-600" />
                Ask AI About Freelance
              </button>
            </div>
          </div>

          {madvira ? (
            <article className="glass group relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] bg-white p-6 sm:p-8">
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">
                    Featured Client Ship
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Production · Live
                  </span>
                </div>

                {/* Clean Light Browser Showcase */}
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-md">
                  <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3.5 py-2">
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-slate-200" />
                      <span className="h-2 w-2 rounded-full bg-slate-200" />
                      <span className="h-2 w-2 rounded-full bg-slate-200" />
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-[10px] text-slate-500">
                      madvira.com
                    </span>
                    <ExternalLink className="h-3 w-3 text-slate-400" />
                  </div>
                  <div className="relative aspect-[16/9] overflow-hidden">
                    {madvira.coverImage ? (
                      <img
                        src={madvira.coverImage}
                        alt={madvira.title}
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="h-full w-full bg-blue-50" />
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  {madvira.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-blue-600">{madvira.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{madvira.overview}</p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                  <ul className="flex flex-wrap gap-1.5">
                    {madvira.techStack.slice(0, 5).map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-blue-100 bg-blue-50/70 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-medium text-blue-700"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  {madvira.demoUrl ? (
                    <a
                      href={madvira.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="LIVE ↗"
                      className="inline-flex items-center gap-2 font-[family-name:var(--font-display)] text-sm font-semibold text-indigo-600 transition-colors hover:text-blue-700"
                    >
                      Visit Storefront
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ) : null}
        </div>
      </div>
    </SectionReveal>
  )
}
