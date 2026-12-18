import { SITE, TIMELINE } from '@/data/site'
import { scrollToId } from '@/lib/utils'

const CORE_CAPABILITIES = [
  {
    group: 'Frontend',
    items: 'React, TypeScript, Tailwind CSS, Zustand',
  },
  {
    group: 'Backend',
    items: 'FastAPI, Node.js, Express, PostgreSQL, Redis',
  },
  {
    group: 'GenAI & Agents',
    items: 'LangChain, LangGraph, FAISS, Gemini, RAG',
  },
  {
    group: 'Infrastructure',
    items: 'Docker, Google Cloud, WebSockets, CI/CD',
  },
] as const

export function About() {
  return (
    <section id="about" className="border-b border-black/10 bg-[#f5f5f4] py-18 sm:py-24">
      <div className="editorial-container">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          {/* Left: Editorial Overview & Core Stack */}
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#666666] sm:text-[13px]">
              About
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.8vw,3rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#111111]">
              Full-stack engineering with an eye for minimal interfaces.
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.65] text-[#444444] sm:text-[17px]">
              Over 2+ years shipping production web applications, AI SaaS modules, and end-to-end
              freelance storefronts. At Swara Tech, I worked on ContactSwing — building 15+
              screens, 50+ reusable React components, FastAPI/Node APIs, Redis queues, and
              Dockerized GCP deploys.
            </p>

            {/* Clean Stack List */}
            <div className="mt-10 border-t border-black/10 pt-6">
              <div className="grid gap-5 sm:grid-cols-2">
                {CORE_CAPABILITIES.map((cap) => (
                  <div key={cap.group}>
                    <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#666666]">
                      {cap.group}
                    </p>
                    <p className="mt-1.5 text-[15px] text-[#111111]">{cap.items}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <a
                href={SITE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#e6e6e6] px-5 py-2.5 text-[14px] font-medium text-[#111111] transition-colors hover:bg-[#dadada]"
              >
                View Resume
              </a>
              <button
                type="button"
                onClick={() => scrollToId('contact')}
                className="cursor-pointer rounded-full bg-[#111111] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#262626]"
              >
                Get in touch
              </button>
            </div>
          </div>

          {/* Right: Clean Hairline Experience & Education List */}
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#666666] sm:text-[13px]">
              Experience &amp; Education
            </p>
            <div className="mt-4 divide-y divide-black/10 border-b border-t border-black/10">
              {[...TIMELINE].reverse().map((item) => (
                <div key={item.id} className="py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[17px] font-medium tracking-[-0.015em] text-[#111111] sm:text-[18px]">
                      {item.title}
                    </h3>
                    <span className="font-[family-name:var(--font-mono)] text-[13px] text-[#666666]">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] font-medium text-[#555555]">{item.org}</p>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#555555]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
