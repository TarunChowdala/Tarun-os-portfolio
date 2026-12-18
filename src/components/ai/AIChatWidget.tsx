import { useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { ChatPanel } from '@/components/ai/ChatPanel'
import { useAIChatLauncher } from '@/components/ai/AIChatContext'

/** Minimal Monochrome AI Assistant Modal. */
export function AIChatWidget() {
  const { open, setOpen } = useAIChatLauncher()

  useEffect(() => {
    if (!open) return
    const html = document.documentElement
    const body = document.body
    const prevHtml = html.style.overflow
    const prevBody = body.style.overflow
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    html.classList.add('chat-open')
    return () => {
      html.style.overflow = prevHtml
      body.style.overflow = prevBody
      html.classList.remove('chat-open')
    }
  }, [open])

  return (
    <Dialog open={open} onOpenChange={setOpen} modal>
      <DialogContent
        data-lenis-prevent
        className="flex max-h-[min(88dvh,640px)] w-[min(94vw,35rem)] flex-col gap-0 overflow-hidden rounded-[6px] border border-black/10 bg-white p-0 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.22)]"
        onWheel={(e) => e.stopPropagation()}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Portfolio AI Assistant</DialogTitle>
          <DialogDescription>
            Ask questions about Tarun Chowdala&apos;s projects, experience, stack, or contact details.
          </DialogDescription>
        </DialogHeader>
        <ChatPanel compact />
      </DialogContent>
    </Dialog>
  )
}
