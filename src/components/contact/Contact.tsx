import { useState } from 'react'
import { Check, Copy, Mail, Phone } from 'lucide-react'
import { SITE, SOCIALS } from '@/data/site'
import { SocialIcon } from '@/components/ui/social-icon'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${SITE.email}`
    }
  }

  return (
    <section id="contact" className="border-b border-black/10 bg-[#f5f5f4] py-18 sm:py-24">
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#666666] sm:text-[13px]">
              Contact
            </p>
            <h2 className="mt-3 max-w-3xl text-[clamp(2.5rem,5.2vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em] text-[#111111]">
              Let&apos;s build something together.
            </h2>
            <p className="mt-4 max-w-lg text-[16px] leading-[1.55] text-[#555555] sm:text-[17px]">
              Based in {SITE.location}. {SITE.availability} and {SITE.freelancing.toLowerCase()}.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-[14px] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-[#262626]"
              >
                <Mail className="h-4 w-4" />
                {SITE.email}
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#e6e6e6] px-5 py-3 text-[14px] font-medium text-[#111111] transition-colors hover:bg-[#dadada]"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-[14px] text-[#555555] lg:items-end lg:text-right">
            <span className="font-[family-name:var(--font-mono)] text-[12px] uppercase tracking-[0.1em] text-[#777777]">
              Direct &amp; Socials
            </span>
            <a
              href={`tel:${SITE.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-1.5 text-[16px] font-medium text-[#111111] hover:underline"
            >
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
            <span className="text-[14px] text-[#666666]">{SITE.location}</span>
            <div className="mt-2 flex flex-wrap gap-2 lg:justify-end">
              {SOCIALS.filter((s) => s.id === 'github' || s.id === 'linkedin' || s.id === 'resume').map(
                (s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="inline-flex items-center gap-1.5 rounded-[6px] border border-black/10 bg-white px-3 py-1.5 text-[13px] font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                  >
                    <SocialIcon id={s.id} className="h-3.5 w-3.5" />
                    <span>{s.label}</span>
                  </a>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
