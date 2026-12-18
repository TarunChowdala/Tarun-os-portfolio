import { useMemo } from 'react'
import { About } from '@/components/about/About'
import { Contact } from '@/components/contact/Contact'
import { Hero } from '@/components/hero/Hero'
import { CurrentBuild } from '@/components/jarvis/CurrentBuild'
import { CrossBanner } from '@/components/layout/CrossBanner'
import { Footer } from '@/components/layout/Footer'
import { TopNav } from '@/components/layout/TopNav'
import { Projects } from '@/components/projects/Projects'
import { SECTION_IDS, SITE } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { scrollToId } from '@/lib/utils'

export default function App() {
  const reducedMotion = usePrefersReducedMotion()
  useSmoothScroll(!reducedMotion)

  const sectionIds = useMemo(() => [...SECTION_IDS], [])
  const activeId = useActiveSection(sectionIds, true)

  return (
    <>
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#111111] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <TopNav activeId={activeId} />
      <main>
        <Hero />
        <Projects />
        <CurrentBuild />
        <CrossBanner />
        <About />
        <Contact />
      </main>
      <Footer />

      {/* Floating Bottom-Right Action Pills */}
      <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5 sm:bottom-6 sm:right-8">
        <a
          href={SITE.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full border border-black/8 bg-[#e6e6e5]/95 px-6 py-3 text-[14px] font-medium tracking-[-0.01em] text-[#111111] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.12)] backdrop-blur-md transition-colors hover:bg-[#dadad9]"
        >
          Resume
        </a>
        <button
          type="button"
          onClick={() => scrollToId(activeId === 'contact' ? 'hero' : 'contact')}
          className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#111111] px-6 py-3 text-[14px] font-medium tracking-[-0.01em] text-white shadow-[0_10px_28px_-8px_rgba(0,0,0,0.28)] transition-colors hover:bg-[#262626]"
        >
          {activeId === 'contact' ? 'Top ↑' : 'Contact'}
        </button>
      </div>
    </>
  )
}
