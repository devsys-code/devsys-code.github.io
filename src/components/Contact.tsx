import { ArrowUpRight, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons'
import { Logo } from './Logo'
import { Section } from './ui'

export const Contact = () => {
  const { t, tr } = useI18n()

  const items = [
    { Icon: Mail, label: t.contact.email, value: profile.email, href: `mailto:${profile.email}` },
    { Icon: Phone, label: t.contact.phone, value: profile.phone, href: profile.phoneHref },
    { Icon: WhatsappIcon, label: t.contact.whatsapp, value: profile.phone, href: profile.whatsapp },
    { Icon: Globe, label: t.contact.web, value: 'devsys-code.github.io', href: profile.web },
    { Icon: GithubIcon, label: 'GitHub', value: 'github.com/devsys-code', href: profile.github },
    { Icon: LinkedinIcon, label: 'LinkedIn', value: 'linkedin.com/in/devsys-code', href: profile.linkedin },
    { Icon: MapPin, label: t.contact.location, value: tr(profile.location), span: true },
  ]

  return (
    <Section id="contact" kicker={t.contact.kicker} title={t.contact.title}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ Icon, label, value, href, span }) => {
          const isExternal = Boolean(href?.startsWith('http'))
          const body = (
            <>
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-100 dark:bg-brand-900/40 dark:text-brand-300 dark:group-hover:bg-brand-900/60">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium text-zinc-500 dark:text-zinc-400">{label}</span>
                <span className="mt-0.5 block truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">{value}</span>
              </span>
              {href && (
                <ArrowUpRight className="size-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-600 dark:text-zinc-500 dark:group-hover:text-brand-400" aria-hidden="true" />
              )}
            </>
          )
          const cls = 'group flex items-center gap-3.5 rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm transition dark:border-zinc-800 dark:bg-zinc-900/60'
          return (
            <li key={label} className={span ? 'sm:col-span-2' : undefined}>
              {href
                ? (
                  <a
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={`${cls} hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md dark:hover:border-brand-500/60`}
                  >
                    {body}
                  </a>
                )
                : <div className={cls}>{body}</div>}
            </li>
          )
        })}
      </ul>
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
