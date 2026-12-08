import { useEffect, useState } from 'react'
import { Check, Copy, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons'
import { Logo } from './Logo'
import { Section } from './ui'

export const Contact = () => {
  const { t, tr } = useI18n()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(id)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch { /* sin acceso al portapapeles */ }
  }

  const items = [
    { Icon: Mail, label: t.contact.email, value: profile.email, href: `mailto:${profile.email}` },
    { Icon: Phone, label: t.contact.phone, value: profile.phone, href: profile.phoneHref },
    { Icon: WhatsappIcon, label: t.contact.whatsapp, value: profile.phone, href: profile.whatsapp },
    { Icon: MapPin, label: t.contact.location, value: tr(profile.location) },
    { Icon: Globe, label: t.contact.web, value: 'devsys-code.github.io', href: profile.web },
    { Icon: GithubIcon, label: 'GitHub', value: 'github.com/devsys-code', href: profile.github },
    { Icon: LinkedinIcon, label: 'LinkedIn', value: 'linkedin.com/in/devsys-code', href: profile.linkedin },
  ]
  return (
    <Section id="contact" kicker={t.contact.kicker} title={t.contact.title}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">{t.contact.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"><Mail className="size-4" aria-hidden="true" />{t.contact.send}</a>
            <button
              type="button"
              onClick={copyEmail}
              aria-live="polite"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:border-brand-400 hover:text-brand-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-brand-500 dark:hover:text-brand-300"
            >
              {copied ? <Check className="size-4 text-brand-600 dark:text-brand-400" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
              {copied ? t.contact.emailCopied : t.contact.copyEmail}
            </button>
            <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:border-brand-400 hover:text-brand-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-brand-500 dark:hover:text-brand-300">
              <WhatsappIcon className="size-4 text-emerald-600 dark:text-emerald-400" />
              {t.contact.chat}
            </a>
          </div>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map(({ Icon, label, value, href }) => {
            const body = (
              <>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"><Icon className="size-5" aria-hidden="true" /></span>
                <span className="min-w-0">
                  <span className="block text-xs text-zinc-500 dark:text-zinc-400">{label}</span>
                  <span className="block truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">{value}</span>
                </span>
              </>
            )
            const cls = 'flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 transition dark:border-zinc-800 dark:bg-zinc-900/60'
            return (
              <li key={label}>
                {href
                  ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className={`${cls} hover:border-brand-400`}>{body}</a>
                  : <div className={cls}>{body}</div>}
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}

const YEAR = new Date().getFullYear()

export const Footer = () => {
  const { t } = useI18n()
  return (
    <footer className="no-print border-t border-zinc-200 py-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
      <a href="#top" className="inline-flex justify-center" aria-label="DevSys Code">
        <Logo size="sm" wordmarkClassName="font-semibold text-zinc-800 dark:text-zinc-200" />
      </a>
      <p className="mt-3">© {YEAR} {profile.brand} · {profile.shortName}. {t.footer.rights}</p>
      <p className="mt-1">{t.footer.built}</p>
    </footer>
  )
}
