import { Download, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { customSkills, education, experience, profile, projects, repoSkills, skillGroups } from '../data/profile'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons'
import { Logo } from './Logo'
import { printCv } from './ui'

const H = ({ children }: { children: string }) => (
  <h3 className="mb-3 border-b border-brand-700/30 pb-1.5 font-mono text-[0.7rem] font-bold tracking-[0.22em] text-brand-800 uppercase">{children}</h3>
)

export const Cv = () => {
  const { t, tr } = useI18n()
  const contacts = [
    { Icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { Icon: Phone, label: profile.phone, href: profile.phoneHref },
    { Icon: WhatsappIcon, label: 'wa.me/584223001681', href: profile.whatsapp },
    { Icon: MapPin, label: tr(profile.location) },
    { Icon: Globe, label: 'devsys-code.github.io', href: profile.web },
    { Icon: GithubIcon, label: 'github.com/devsys-code', href: profile.github },
    { Icon: LinkedinIcon, label: 'linkedin.com/in/devsys-code', href: profile.linkedin },
  ]

  return (
    <section id="cv" aria-labelledby="cv-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div className="no-print mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand-600 uppercase dark:text-brand-400">{t.cv.kicker}</p>
          <h2 id="cv-title" className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">{t.cv.title}</h2>
        </div>
        <div className="sm:text-right">
          <button type="button" onClick={() => printCv('CV-Derlys-Alvarado-Mendoza')} className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800">
            <Download className="size-4" aria-hidden="true" />{t.cv.download}
          </button>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{t.cv.hint}</p>
        </div>
      </div>

      {/* Hoja del CV: siempre clara, como un documento */}
      <article className="cv-paper mx-auto max-w-[210mm] rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-800 shadow-xl sm:p-10 dark:border-zinc-700">
        <header className="cv-block flex flex-col gap-6 border-b-2 border-brand-700 pb-6 sm:flex-row sm:items-center print:flex-row print:items-center">
          <img src={profile.avatar} alt="" width={120} height={120} className="size-28 rounded-xl object-cover ring-1 ring-zinc-200" />
          <div>
            <Logo size="sm" wordmarkClassName="font-semibold tracking-wide text-brand-800" />
            <h1 className="mt-2 font-serif text-3xl leading-tight font-semibold tracking-tight text-zinc-900 uppercase sm:text-[2rem]">{profile.name}</h1>
            <p className="mt-1 text-lg font-medium text-brand-800">{t.hero.role}</p>
            <p className="text-sm text-zinc-600">{tr(education.degree)} · {education.school}</p>
          </div>
        </header>

        <div className="mt-7 grid gap-8 sm:grid-cols-[1fr_2fr] print:grid-cols-[1fr_2fr]">
          <aside className="space-y-7">
            <div className="cv-block">
              <H>{t.cv.contact}</H>
              <ul className="space-y-2 text-[0.8rem]">
                {contacts.map(({ Icon, label, href }) => (
                  <li key={label} className="flex items-start gap-2">
                    <Icon className="mt-0.5 size-3.5 shrink-0 text-brand-700" aria-hidden="true" />
                    {href ? <a href={href} className="break-all hover:text-brand-700">{label}</a> : <span>{label}</span>}
                  </li>
                ))}
              </ul>
            </div>

            <div className="cv-block">
              <H>{t.cv.skills}</H>
              <div className="space-y-3 text-[0.8rem]">
                {skillGroups.map((g) => (
                  <div key={g.key}>
                    <p className="font-semibold text-zinc-900">{t.skills[g.key]}</p>
                    <p className="text-zinc-600">{g.items.map((i) => i.name).join(' · ')}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="cv-block">
              <H>{t.cv.languages}</H>
              <p className="text-[0.8rem]">{t.cv.langEs}</p>
            </div>
          </aside>

          <div className="space-y-7">
            <div className="cv-block">
              <H>{t.cv.profile}</H>
              <p className="text-sm leading-relaxed text-zinc-700">{t.hero.summary}</p>
            </div>

            <div>
              <H>{t.cv.experience}</H>
              <ul className="space-y-4">
                {experience.map((e) => (
                  <li key={e.title.es} className="cv-block">
                    <p className="font-semibold text-zinc-900">{tr(e.title)}</p>
                    <p className="text-sm leading-relaxed text-zinc-700">{tr(e.description)}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <H>{t.cv.projects}</H>
              <ul className="space-y-4">
                {projects.map((p) => (
                  <li key={p.id} className="cv-block">
                    <p className="font-semibold text-zinc-900">
                      {p.name} <span className="text-xs font-medium text-zinc-500">· {p.visibility === 'private' ? t.projects.private : t.projects.publicTemplate}</span>
                    </p>
                    <p className="text-sm leading-relaxed text-zinc-700">{tr(p.description)}</p>
                    <p className="mt-1 text-xs text-zinc-500">{p.stack.join(' · ')}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cv-block">
              <H>{t.cv.ai}</H>
              <p className="text-sm leading-relaxed text-zinc-700">
                <span className="font-semibold">{t.ai.custom}:</span> {customSkills.map((s) => `${s.name} (${t.ai.inDev.toLowerCase()})`).join(', ')}.{' '}
                <span className="font-semibold">{t.ai.repo}:</span> {repoSkills.map((s) => s.name).join(', ')}.{' '}
                <span className="font-semibold">{t.ai.prompts}</span> · n8n.
              </p>
            </div>

            <div className="cv-block">
              <H>{t.cv.education}</H>
              <p className="font-semibold text-zinc-900">{tr(education.degree)}</p>
              <p className="text-sm text-zinc-700">{education.school}</p>
            </div>
          </div>
        </div>
      </article>
    </section>
  )
}
