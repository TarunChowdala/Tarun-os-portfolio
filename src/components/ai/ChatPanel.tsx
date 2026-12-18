import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, Bot } from 'lucide-react'
import Markdown from 'react-markdown'
import { useAIChatLauncher } from '@/components/ai/AIChatContext'
import { cn } from '@/lib/utils'
import type { ChatMessage } from '@/types'

const SUGGESTIONS = [
  { cmd: 'projects', label: 'What projects should I look at?' },
  { cmd: 'architecture', label: 'Describe your architecture' },
  { cmd: 'stack', label: 'What is your stack?' },
  { cmd: 'contact', label: 'How can I contact you?' },
] as const

function AssistantMarkdown({ content }: { content: string }) {
  return (
    <Markdown
      components={{
        p: ({ children }) => <p className="mb-2 text-[#333333] last:mb-0">{children}</p>,
        strong: ({ children }) => <strong className="font-semibold text-[#111111]">{children}</strong>,
        em: ({ children }) => <em className="italic text-[#444444]">{children}</em>,
        ul: ({ children }) => (
          <ul className="mb-2 space-y-1.5 last:mb-0 [&>li]:relative [&>li]:pl-4 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:text-[#111111] [&>li]:before:content-['•'] [&>li>p]:mb-0">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="mb-2 list-decimal space-y-1.5 pl-5 last:mb-0 marker:text-[#111111] [&>li>p]:mb-0">
            {children}
          </ol>
        ),
        li: ({ children }) => <li className="text-[#333333]">{children}</li>,
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-[#111111] underline decoration-black/30 underline-offset-2 transition-colors hover:decoration-black"
          >
            {children}
          </a>
        ),
        code: ({ children }) => (
          <code className="rounded bg-[#eaeaea] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[11px] text-[#111111]">
            {children}
          </code>
        ),
      }}
    >
      {content}
    </Markdown>
  )
}

function MessageBubble({ msg }: { msg: ChatMessage }) {
  const isUser = msg.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn('flex', isUser ? 'justify-end' : 'justify-start')}
    >
      {isUser ? (
        <div className="max-w-[82%] rounded-[6px] bg-[#111111] px-4 py-2.5 text-sm text-white">
          {msg.content}
        </div>
      ) : (
        <div className="flex max-w-[88%] items-start gap-2.5">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-black/10 bg-[#f3f3f3] text-[#111111]">
            <Bot className="h-3.5 w-3.5" />
          </span>
          <div className="rounded-[6px] border border-black/8 bg-[#f7f7f7] px-4 py-3 text-sm leading-relaxed">
            <AssistantMarkdown content={msg.content} />
          </div>
        </div>
      )}
    </motion.div>
  )
}

/** Minimal Monochrome AI Assistant Surface. */
export function ChatPanel({ compact = false }: { compact?: boolean }) {
  const { messages, isTyping, send, live } = useAIChatLauncher()
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = compact ? 'ai-modal-input' : 'ai-input'

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [messages, isTyping])

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    void send(input)
    setInput('')
  }

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-white">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-black/10 bg-[#f7f7f7] px-5 py-3.5 pr-12">
        <div>
          <p className="text-sm font-medium tracking-[-0.01em] text-[#111111]">
            Tarun&apos;s AI Assistant
          </p>
          <p className="text-[11px] text-[#666666]">
            Ask about projects, architecture, or availability
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium uppercase tracking-wider text-[#111111]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
          {live ? 'Live' : 'Ready'}
        </span>
      </div>

      {/* Messages */}
      <div
        data-lenis-prevent
        className={cn(
          'flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto overscroll-contain bg-white px-5 py-4',
          compact ? 'max-h-[min(48dvh,400px)]' : 'max-h-[420px] min-h-[280px]',
        )}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        onClick={() => inputRef.current?.focus()}
      >
        {messages.map((msg) => (
          <MessageBubble key={msg.id} msg={msg} />
        ))}

        <AnimatePresence>
          {isTyping ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 text-xs text-[#666666]"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#111111]" />
              Thinking…
            </motion.div>
          ) : null}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      {/* Quick Prompts */}
      <div className="shrink-0 border-t border-black/8 bg-[#f7f7f7] px-4 pt-3">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {SUGGESTIONS.map((s) => (
            <button
              key={s.cmd}
              type="button"
              onClick={() => void send(s.label, { preset: s.cmd })}
              className="cursor-pointer rounded-[6px] border border-black/10 bg-white px-3 py-1 text-xs font-medium text-[#444444] transition-colors hover:border-[#111111] hover:text-[#111111]"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <form onSubmit={onSubmit} className="shrink-0 border-t border-black/10 bg-white px-4 py-3">
        <label htmlFor={inputId} className="sr-only">
          Ask a question
        </label>
        <div className="flex items-center gap-2 rounded-[6px] border border-black/12 bg-[#f7f7f7] p-1.5 pl-4 transition-colors focus-within:border-[#111111] focus-within:bg-white">
          <input
            ref={inputRef}
            id={inputId}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about projects, stack, contact…"
            className="min-w-0 flex-1 bg-transparent text-sm text-[#111111] outline-none placeholder:text-[#888888]"
            autoComplete="off"
            autoFocus
          />
          <button
            type="submit"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[4px] bg-[#111111] text-white transition-colors hover:bg-[#262626]"
            aria-label="Send message"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  )
}
