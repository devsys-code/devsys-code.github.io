import { ArrowRight, Download, MapPin, Mail } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons'
import { Logo } from './Logo'
import { printCv } from './ui'

export const Hero = () => {
  const { t, tr } = useI18n()
  return (
    <section id="top" className="no-print relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand-300/30 blur-3xl dark:bg-brand-700/20" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(0_0_0/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] dark:bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-800 dark:border-brand-800 dark:bg-brand-900/30 dark:text-brand-200">
            <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-500 opacity-60" /><span className="relative inline-flex size-2 rounded-full bg-brand-500" /></span>
            {t.hero.available}
          </span>
          <Logo size="sm" className="mt-6" wordmarkClassName="font-semibold tracking-tight text-brand-800 dark:text-brand-300" />
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">{t.hero.hello}</p>
          <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
            Derlys Daniel <span className="text-brand-700 dark:text-brand-400">Alvarado Mendoza</span>
          </h1>
          <p className="mt-4 text-xl font-medium text-zinc-800 sm:text-2xl dark:text-zinc-200">{t.hero.role}</p>
          <p className="mt-5 max-w-xl leading-relaxed text-zinc-600 dark:text-zinc-400">{t.hero.summary}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400"><MapPin className="size-4" aria-hidden="true" />{tr(profile.location)}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
              {t.hero.ctaProjects}<ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <button type="button" onClick={() => printCv('CV-Derlys-Alvarado-Mendoza')} className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800">
              <Download className="size-4" aria-hidden="true" />{t.hero.ctaCv}
            </button>
          </div>

          <div className="mt-8 flex items-center gap-2">
            {[
              { href: profile.github, label: 'GitHub', Icon: GithubIcon },
              { href: profile.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
              { href: profile.whatsapp, label: 'WhatsApp', Icon: WhatsappIcon },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}
                className="grid size-10 place-items-center rounded-xl border border-zinc-200 text-zinc-600 transition hover:border-brand-400 hover:text-brand-700 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-brand-300">
                <Icon />
              </a>
            ))}
            <a href={`mailto:${profile.email}`} aria-label="Email" title={profile.email} className="grid size-10 place-items-center rounded-xl border border-zinc-200 text-zinc-600 transition hover:border-brand-400 hover:text-brand-700 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-brand-300">
              <Mail className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="animate-fade-up justify-self-center [animation-delay:150ms]">
          <div className="relative animate-float">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-brand-400 to-brand-800 opacity-80 blur-sm dark:opacity-60" />
            <img src={profile.avatar} alt={profile.name} width={480} height={480} fetchPriority="high"
              className="relative size-64 rounded-[1.75rem] object-cover shadow-2xl ring-4 ring-white sm:size-80 dark:ring-zinc-900" />
          </div>
        </div>
      </div>
    </section>
  )
}
