import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { NAV_ITEMS, SITE } from '@/data/site'
import { cn, scrollToId } from '@/lib/utils'

interface TopNavProps {
  activeId: string
}

function formatIndiaTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return '10:55'
  }
}

export function TopNav({ activeId }: TopNavProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [time, setTime] = useState(() => formatIndiaTime())
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatIndiaTime()), 30_000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
    }
  }, [menuOpen])

  const handleNav = (id: string) => {
    setMenuOpen(false)
    scrollToId(id)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-colors duration-200',
        scrolled
          ? 'border-b border-black/10 bg-[#f5f5f4]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="editorial-container flex h-16 items-center justify-between gap-4">
        {/* Left Wordmark */}
        <button
          type="button"
          onClick={() => scrollToId('hero')}
          className="cursor-pointer text-[15px] font-medium tracking-[-0.015em] text-[#666666] transition-colors hover:text-[#111111] sm:text-[16px]"
        >
          {SITE.name}
        </button>

        {/* Right Location / Time + Menu Pill */}
        <div className="relative flex items-center gap-6" ref={menuRef}>
          <span className="hidden text-[14px] tracking-[-0.01em] text-[#555555] sm:inline-flex sm:items-center sm:gap-2.5">
            <span>Andhra Pradesh, IN</span>
            <span className="font-[family-name:var(--font-mono)] text-[13px] tabular-nums text-[#777777]">
              {time}
            </span>
          </span>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#111111] px-5 py-2 text-[14px] font-medium text-white transition-colors hover:bg-[#262626]"
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <span className="flex flex-col gap-[3px]" aria-hidden>
              <span
                className={cn(
                  'h-[1.5px] w-3 bg-white transition-transform duration-200',
                  menuOpen && 'translate-y-[2.25px] rotate-45',
                )}
              />
              <span
                className={cn(
                  'h-[1.5px] w-3 bg-white transition-transform duration-200',
                  menuOpen && '-translate-y-[2.25px] -rotate-45',
                )}
              />
            </span>
          </button>

          <AnimatePresence>
            {menuOpen ? (
              <motion.nav
                role="menu"
                aria-label="Primary Navigation"
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 top-[calc(100%+0.65rem)] w-56 overflow-hidden rounded-[6px] border border-black/10 bg-white p-1.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.16)]"
              >
                {NAV_ITEMS.map((item) => {
                  const active = activeId === item.id
                  return (
                    <button
                      key={item.id}
                      role="menuitem"
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={cn(
                        'flex w-full cursor-pointer items-center justify-between rounded-[4px] px-3.5 py-2.5 text-left text-[13px] transition-colors',
                        active
                          ? 'bg-[#f3f3f3] font-medium text-[#111111]'
                          : 'text-[#555555] hover:bg-[#f7f7f7] hover:text-[#111111]',
                      )}
                    >
                      <span>{item.label}</span>
                      {active ? <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" /> : null}
                    </button>
                  )
                })}

                <div className="my-1.5 h-px bg-black/8" />

                <a
                  role="menuitem"
                  href={SITE.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-between rounded-[4px] px-3.5 py-2.5 text-[13px] text-[#555555] transition-colors hover:bg-[#f7f7f7] hover:text-[#111111]"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </motion.nav>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
