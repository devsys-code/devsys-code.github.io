import { Download, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { education, experience, profile, projects, skillGroups } from '../data/profile'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons'
import { printCv } from './ui'

const H = ({ children }: { children: string }) => (
  <h3 className="mb-3 border-b border-brand-700/30 pb-1.5 font-mono text-xs font-bold tracking-[0.22em] text-brand-800 uppercase">{children}</h3>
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
          <button type="button" onClick={() => printCv(t.cv.fileName)} className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800">
            <Download className="size-4" aria-hidden="true" />{t.cv.download}
          </button>
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">{t.cv.hint}</p>
        </div>
      </div>

      {/* Hoja del CV: siempre clara, como un documento */}
      <article className="cv-paper mx-auto max-w-[210mm] rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-800 shadow-xl sm:p-10 dark:border-zinc-700">
        <header className="cv-block flex flex-col gap-6 border-b-2 border-brand-700 pb-6 sm:flex-row sm:items-center print:flex-row print:items-center print:gap-4 print:pb-4">
          <img src={profile.avatar} alt="" width={120} height={120} loading="lazy" decoding="async" className="size-28 rounded-xl object-cover object-top ring-1 ring-zinc-200 print:size-20" />
          <div className="min-w-0">
            <h3 className="font-serif text-2xl leading-tight font-semibold tracking-tight text-zinc-900 uppercase sm:text-[1.7rem] sm:whitespace-nowrap print:text-[1.5rem] print:whitespace-nowrap">{profile.name}</h3>
            <p className="mt-1 text-lg font-medium text-brand-800 print:text-base">{t.hero.role}</p>
            <p className="text-sm text-zinc-600 print:text-xs">{tr(education.degree)} · {education.school}</p>
          </div>
        </header>

        <div className="mt-7 grid gap-8 sm:grid-cols-[1fr_2fr] print:mt-4 print:grid-cols-[1fr_2.15fr] print:gap-5">
          <aside className="space-y-7 print:space-y-4">
            <div className="cv-block">
              <H>{t.cv.contact}</H>
              <ul className="space-y-2 text-[0.8rem] print:space-y-1 print:text-xs">
                {contacts.map(({ Icon, label, href }) => (
                  <li key={label} className="flex items-start gap-2">
                    <Icon className="mt-0.5 size-3.5 shrink-0 text-brand-700 print:size-3" aria-hidden="true" />
                    {href ? <a href={href} className="break-all hover:text-brand-700">{label}</a> : <span>{label}</span>}
                  </li>
                ))}
              </ul>
            </div>

            <div className="cv-block">
              <H>{t.cv.skills}</H>
              <div className="space-y-3 text-[0.8rem] print:space-y-2 print:text-xs print:leading-snug">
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
              <ul className="space-y-1 text-[0.8rem] print:text-xs">
                <li>{t.cv.langEs}</li>
                <li>{t.cv.langEn}</li>
              </ul>
            </div>
          </aside>

          <div className="space-y-7 print:space-y-4">
            <div className="cv-block">
              <H>{t.cv.profile}</H>
              <p className="text-justify text-sm leading-relaxed text-zinc-700 print:text-xs print:leading-snug">{t.cv.profileSummary}</p>
            </div>

            <div>
              <H>{t.cv.specialties}</H>
              <ul className="space-y-4 print:space-y-2.5">
                {experience.map((e) => (
                  <li key={e.title.es} className="cv-block">
                    <p className="font-semibold text-zinc-900 print:text-[13px]">{tr(e.title)}</p>
                    <p className="text-justify text-sm leading-relaxed text-zinc-700 print:text-xs print:leading-snug">{tr(e.description)}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <H>{t.cv.projects}</H>
              <ul className="space-y-4 print:space-y-2.5">
                {projects.map((p) => (
                  <li key={p.id} className="cv-block">
                    <p className="font-semibold text-zinc-900 print:text-[13px]">
                      {p.name} <span className="text-xs font-medium text-zinc-500 print:text-xs">· {p.visibility === 'private' ? t.projects.private : t.projects.publicTemplate}</span>
                    </p>
                    <p className="text-justify text-sm leading-relaxed text-zinc-700 print:text-xs print:leading-snug">{tr(p.description)}</p>
                    <p className="mt-1 text-xs text-zinc-500 print:text-xs">{p.stack.join(' · ')}</p>
                    {p.visibility === 'public' && (p.repoRoot || p.demoPairs?.length || p.implementations?.length) ? (
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs print:mt-1 print:text-xs">
                        {p.repoRoot && (
                          <a href={p.repoRoot} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-800 underline decoration-brand-800/40 underline-offset-2 hover:decoration-brand-800">
                            github.com/devsys-code/saas-starter
                          </a>
                        )}
                        {p.documentationHref && (
                          <a href={p.documentationHref} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-800 underline decoration-brand-800/40 underline-offset-2 hover:decoration-brand-800">
                            {t.projects.documentation}
                          </a>
                        )}
                        {p.skillsHref && (
                          <a href={p.skillsHref} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-800 underline decoration-brand-800/40 underline-offset-2 hover:decoration-brand-800">
                            {t.projects.aiSkills}
                          </a>
                        )}
                        {p.demoPairs?.map((pair) => (
                          <span key={pair.demoHref} className="flex flex-wrap gap-x-3 gap-y-1">
                            <a href={pair.demoHref} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-800 underline decoration-brand-800/40 underline-offset-2 hover:decoration-brand-800">
                              {tr(pair.stack)} · {t.projects.liveDemo}
                            </a>
                            <a href={pair.apiHref} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-800 underline decoration-brand-800/40 underline-offset-2 hover:decoration-brand-800">
                              {tr(pair.stack)} · {pair.apiLabel}
                            </a>
                          </span>
                        ))}
                        {p.implementations?.map((impl) => {
                          const href = impl.demoHref ?? impl.repoHref
                          const label = impl.demoHref && impl.demoLabel
                            ? (impl.kind === 'api' ? `${impl.demoLabel} ${impl.label.replace('API ', '')}` : impl.label)
                            : impl.label
                          return (
                            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-800 underline decoration-brand-800/40 underline-offset-2 hover:decoration-brand-800">
                              {label}
                            </a>
                          )
                        })}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>

            <div className="cv-block">
              <H>{t.cv.education}</H>
              <p className="font-semibold text-zinc-900 print:text-[13px]">{tr(education.degree)}</p>
              <p className="text-sm text-zinc-700 print:text-xs">{education.school}</p>
            </div>
          </div>
        </div>
      </article>
    </section>
  )
}
