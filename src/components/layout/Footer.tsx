import { SITE, SOCIALS } from '@/data/site'
import { SocialIcon } from '@/components/ui/social-icon'

export function Footer() {
  return (
    <footer className="bg-[#f5f5f4] pb-24 pt-10 sm:pb-16">
      <div className="editorial-container flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-[14px] text-[#555555]">
          © {new Date().getFullYear()} {SITE.name} · {SITE.location}
        </p>

        <ul className="flex flex-wrap items-center gap-2.5">
          {SOCIALS.map((s) => {
            const external = s.href.startsWith('http') || s.href.endsWith('.pdf')
            return (
              <li key={s.id}>
                <a
                  href={s.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  aria-label={s.label}
                  className="inline-flex items-center gap-1.5 rounded-[6px] border border-black/10 bg-white px-3 py-1.5 text-[13px] font-medium text-[#444444] transition-colors hover:border-[#111111] hover:text-[#111111]"
                >
                  <SocialIcon id={s.id} className="h-3.5 w-3.5" />
                  <span>{s.label}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </footer>
  )
}
