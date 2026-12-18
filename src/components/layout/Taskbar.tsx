import { motion, AnimatePresence } from 'framer-motion'
import {
  Briefcase,
  FolderGit2,
  Home,
  LayoutGrid,
  MessageSquare,
  Terminal,
  User,
  Mail,
  type LucideIcon,
} from 'lucide-react'
import { cn, scrollToId } from '@/lib/utils'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { useAIChatLauncher } from '@/components/ai/AIChatContext'

interface TaskbarProps {
  activeId: string
  visible: boolean
}

const APPS: {
  id: string
  label: string
  icon: LucideIcon
}[] = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'projects', label: 'Projects', icon: LayoutGrid },
  { id: 'skills', label: 'Skills', icon: Terminal },
  { id: 'freelance', label: 'Freelance', icon: Briefcase },
  { id: 'github', label: 'GitHub', icon: FolderGit2 },
  { id: 'contact', label: 'Contact', icon: Mail },
]

export function Taskbar({ activeId, visible }: TaskbarProps) {
  const progress = useScrollProgress(visible)
  const { open, openChat, setOpen } = useAIChatLauncher()

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 28, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] sm:px-3 sm:pb-[max(1rem,env(safe-area-inset-bottom))]"
        >
          <nav
            aria-label="Dock"
            className="pointer-events-auto relative flex max-w-[calc(100vw-1rem)] items-center gap-0.5 overflow-x-auto rounded-full border border-white/[0.12] bg-[rgba(9,11,16,0.8)] px-2 py-1.5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.9)] backdrop-blur-2xl [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-1 sm:px-2.5 sm:py-2 [&::-webkit-scrollbar]:hidden"
          >
            <div
              className="pointer-events-none absolute inset-x-5 top-0 h-px overflow-hidden rounded-full"
              aria-hidden
            >
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-success)]"
                style={{ scaleX: progress }}
              />
            </div>

            <ul className="flex shrink-0 items-center gap-0.5 sm:gap-1">
              {APPS.map((app) => {
                const Icon = app.icon
                const active = activeId === app.id
                return (
                  <li key={app.id} className="shrink-0">
                    <button
                      type="button"
                      title={app.label}
                      onClick={() => scrollToId(app.id)}
                      className={cn(
                        'group relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-200 sm:h-10 sm:w-10',
                        active
                          ? 'bg-white/[0.12] text-[var(--color-fg)]'
                          : 'text-[var(--color-muted)] hover:bg-white/[0.06] hover:text-[var(--color-fg)]',
                      )}
                    >
                      <Icon
                        className={cn(
                          'h-4 w-4 transition-transform duration-200 group-hover:scale-110',
                          active && 'text-[var(--color-accent)]',
                        )}
                      />
                      <span className="sr-only">{app.label}</span>
                      {active ? (
                        <motion.span
                          layoutId="taskbar-dot"
                          className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-[var(--color-accent)]"
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      ) : null}
                    </button>
                  </li>
                )
              })}
            </ul>

            <span className="mx-1 h-5 w-px shrink-0 bg-white/[0.1]" aria-hidden />

            <button
              type="button"
              title="Talk with AI"
              onClick={() => (open ? setOpen(false) : openChat())}
              className={cn(
                'group relative flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] transition-all duration-200 sm:h-10 sm:px-3.5',
                open
                  ? 'bg-[var(--color-accent)] text-[#050508]'
                  : 'bg-[var(--color-accent-soft)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[#050508]',
              )}
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">AI</span>
            </button>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
