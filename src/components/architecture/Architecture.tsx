import { ExternalLink, GitBranch } from 'lucide-react'
import { PROJECT_ARCHITECTURES } from '@/data/site'
import { SectionHeading } from '@/components/ui/section-heading'
import { SectionReveal } from '@/components/ui/section-reveal'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { ArchGraphView } from '@/components/architecture/ArchGraphView'

/** Light Blue & Indigo Interactive System Blueprint Lab */
export function Architecture() {
  const defaultId = PROJECT_ARCHITECTURES[0]?.id ?? 'smartchat'

  return (
    <SectionReveal id="architecture" className="section-pad border-t border-slate-200/80 bg-white">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Architecture"
          title="How the public systems are wired."
          description="Interactive data-flow blueprints across SmartChat AI, Scoutn, Madvira, and this portfolio. Hover any node to trace dependencies."
        />

        <div className="glass rounded-[var(--radius-xl)] bg-white p-5 sm:p-7">
          <Tabs defaultValue={defaultId}>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <TabsList className="h-auto w-full flex-wrap justify-start sm:w-auto">
                {PROJECT_ARCHITECTURES.map((arch) => (
                  <TabsTrigger
                    key={arch.id}
                    value={arch.id}
                    className="cursor-pointer font-[family-name:var(--font-mono)] text-xs"
                  >
                    {arch.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <span className="hidden font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400 sm:inline">
                Interactive Blueprint · Live Flow
              </span>
            </div>

            {PROJECT_ARCHITECTURES.map((arch) => (
              <TabsContent key={arch.id} value={arch.id} className="mt-5">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="max-w-2xl text-sm text-slate-600">{arch.summary}</p>
                  <div className="flex flex-wrap gap-2">
                    {arch.demoUrl ? (
                      <Button
                        size="sm"
                        className="h-8 rounded-full"
                        onClick={() => window.open(arch.demoUrl, '_blank')}
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </Button>
                    ) : null}
                    {arch.githubUrl ? (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 rounded-full"
                        onClick={() => window.open(arch.githubUrl, '_blank')}
                      >
                        <GitBranch className="h-3.5 w-3.5" />
                        Source Repo
                      </Button>
                    ) : null}
                  </div>
                </div>
                <div
                  className="overflow-hidden rounded-xl border border-slate-200 bg-[#f8faff] p-3 sm:p-5"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 1px 1px, rgba(37,99,235,0.12) 1px, transparent 0)',
                    backgroundSize: '22px 22px',
                  }}
                >
                  <ArchGraphView arch={arch} />
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </SectionReveal>
  )
}
