import { useEffect, useState } from 'react'
import { ArrowRight, Bot, Check, CheckCircle2, ChevronDown, Code2, Copy, Database, ExternalLink, GitBranch, Globe, GraduationCap, KeyRound, Layers, Lock, Mail, Monitor, Server, Workflow } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { education, experience, profile, projects, skillGroups, type DemoCredentials } from '../data/profile'
import { Badge, Card, Section } from './ui'
import { GithubIcon, WhatsappIcon } from './BrandIcons'

export const About = () => {
  const { t } = useI18n()
  return (
    <Section id="about" kicker={t.about.kicker} title={t.about.title}>
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
        </div>
        <ul className="grid gap-3 self-start">
          {t.about.highlights.map((h) => (
            <li key={h} className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium dark:border-zinc-800 dark:bg-zinc-900/60">
              <CheckCircle2 className="size-5 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />{h}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

const groupIcon = { backend: Server, frontend: Code2, ai: Bot, tools: Database }

export const Skills = () => {
  const { t, tr } = useI18n()
  return (
    <Section id="skills" kicker={t.skills.kicker} title={t.skills.title} tinted>
      <div className="mb-6 flex flex-wrap items-center gap-4 text-xs text-zinc-600 dark:text-zinc-400">
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-brand-600 dark:bg-brand-400" aria-hidden="true" />
          <span className="font-medium text-zinc-800 dark:text-zinc-200">{t.skills.coreLegend}</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-zinc-300 dark:bg-zinc-600" aria-hidden="true" />
          <span>{t.skills.complementaryLegend}</span>
        </span>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map((g) => {
          const Icon = groupIcon[g.key]
          return (
            <Card key={g.key}>
              <h3 className="flex items-center gap-3 text-lg font-semibold text-zinc-900 dark:text-white">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"><Icon className="size-5" aria-hidden="true" /></span>
                {t.skills[g.key]}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <li
                    key={i.name}
                    className={`rounded-lg border px-3 py-1.5 text-sm ${
                      i.core
                        ? 'border-brand-200/90 bg-brand-50/60 dark:border-brand-800/70 dark:bg-brand-900/25'
                        : 'border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/60'
                    }`}
                  >
                    <span className="font-medium text-zinc-800 dark:text-zinc-100">{i.name}</span>
                    {i.note && <span className="text-zinc-500 dark:text-zinc-400"> · {tr(i.note)}</span>}
                  </li>
                ))}
              </ul>
            </Card>
          )
        })}
      </div>
    </Section>
  )
}

const DemoCredentialsBox = ({ credentials }: { credentials: DemoCredentials }) => {
  const { t, tr } = useI18n()
  const [copiedValue, setCopiedValue] = useState<string | null>(null)

  useEffect(() => {
    if (!copiedValue) return
    const id = window.setTimeout(() => setCopiedValue(null), 2000)
    return () => window.clearTimeout(id)
  }, [copiedValue])

  const copyText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedValue(value)
    } catch { /* sin acceso al portapapeles */ }
  }

  return (
    <details className="group mt-3 rounded-xl border border-zinc-200/80 bg-zinc-50/70 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/50">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-semibold tracking-wider text-zinc-700 uppercase select-none dark:text-zinc-300">
        <span className="inline-flex items-center gap-1.5">
          <KeyRound className="size-3.5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
          {t.projects.demoCredentials}
          <span className="font-normal text-zinc-500 normal-case dark:text-zinc-400">({credentials.accounts.length} roles)</span>
        </span>
        <ChevronDown className="size-4 shrink-0 text-zinc-500 transition group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="mt-3 space-y-2.5 border-t border-zinc-200/70 pt-3 dark:border-zinc-800">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-zinc-600 dark:text-zinc-400">
            {t.projects.demoPassword}:{' '}
            <code className="rounded bg-zinc-200/70 px-1.5 py-0.5 font-mono font-semibold text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
              {credentials.password}
            </code>
          </span>
          <button
            type="button"
            onClick={() => copyText(credentials.password)}
            aria-label={`${t.projects.demoCopy}: ${t.projects.demoPassword}`}
            className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] font-medium text-zinc-700 transition hover:border-brand-400 hover:text-brand-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-brand-300"
          >
            {copiedValue === credentials.password
              ? <Check className="size-3 text-brand-600 dark:text-brand-400" aria-hidden="true" />
              : <Copy className="size-3" aria-hidden="true" />}
            {copiedValue === credentials.password ? t.projects.demoCopied : t.projects.demoCopy}
          </button>
        </div>
        <ul className="space-y-1.5">
          {credentials.accounts.map((acc) => {
            const isCopied = copiedValue === acc.email
            return (
              <li
                key={acc.email}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-200/60 bg-white px-2.5 py-1.5 text-xs dark:border-zinc-800 dark:bg-zinc-900/70"
              >
                <div className="min-w-0">
                  <span className="mr-2 inline-block rounded bg-brand-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-brand-800 dark:bg-brand-900/40 dark:text-brand-300">
                    {acc.role}
                  </span>
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">{tr(acc.scope)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(acc.email)}
                  aria-label={`${t.projects.demoCopy}: ${acc.email}`}
                  className="inline-flex items-center gap-1.5 rounded-md px-1.5 py-0.5 font-mono text-[11px] font-medium text-zinc-800 transition hover:bg-zinc-100 hover:text-brand-700 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:text-brand-300"
                >
                  {acc.email}
                  {isCopied
                    ? <Check className="size-3 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                    : <Copy className="size-3 text-zinc-400" aria-hidden="true" />}
                </button>
              </li>
            )
          })}
        </ul>
        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{t.projects.demoResetNote}</p>
      </div>
    </details>
  )
}

export const Projects = () => {
  const { t, tr } = useI18n()
  return (
    <Section id="projects" kicker={t.projects.kicker} title={t.projects.title}>
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p) => (
          <article key={p.id} className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm transition hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/60">
            <div className="flex flex-wrap items-center gap-2">
              {p.badges?.length
                ? p.badges.map((badge) => <Badge key={badge.es} tone="brand">{tr(badge)}</Badge>)
                : (
                  <>
                    {p.visibility === 'private'
                      ? <Badge tone="rose"><Lock className="size-3" aria-hidden="true" />{t.projects.private}</Badge>
                      : <Badge tone="brand"><GitBranch className="size-3" aria-hidden="true" />{t.projects.publicTemplate}</Badge>}
                    <Badge tone="amber">{tr(p.status)}</Badge>
                  </>
                )}
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-zinc-900 dark:text-white">{p.name}</h3>
            <p className="mt-1 text-sm font-medium text-brand-700 dark:text-brand-400">{tr(p.tagline)}</p>
            <p className="mt-4 leading-relaxed text-zinc-600 dark:text-zinc-400">{tr(p.description)}</p>
            <h4 className="mt-6 text-xs font-semibold tracking-wider text-zinc-500 uppercase">{t.projects.features}</h4>
            <ul className="mt-2 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
              {p.features.map((f) => (
                <li key={f.es} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />{tr(f)}</li>
              ))}
            </ul>
            {p.caseStudy && (
              <details className="group mt-5 rounded-xl border border-zinc-200/80 bg-zinc-50/60 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-semibold tracking-wider text-zinc-700 uppercase select-none dark:text-zinc-300">
                  {t.projects.caseStudyToggle}
                  <ChevronDown className="size-4 shrink-0 text-zinc-500 transition group-open:rotate-180" aria-hidden="true" />
                </summary>
                <dl className="mt-3 space-y-2.5 border-t border-zinc-200/70 pt-3 text-xs leading-relaxed dark:border-zinc-800">
                  <div>
                    <dt className="font-semibold text-brand-700 uppercase dark:text-brand-400">{t.projects.challenge}</dt>
                    <dd className="mt-0.5 text-zinc-600 dark:text-zinc-400">{tr(p.caseStudy.challenge)}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-brand-700 uppercase dark:text-brand-400">{t.projects.architecture}</dt>
                    <dd className="mt-0.5 text-zinc-600 dark:text-zinc-400">{tr(p.caseStudy.architecture)}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-brand-700 uppercase dark:text-brand-400">{t.projects.outcome}</dt>
                    <dd className="mt-0.5 text-zinc-600 dark:text-zinc-400">{tr(p.caseStudy.outcome)}</dd>
                  </div>
                </dl>
              </details>
            )}
            <h4 className="mt-6 text-xs font-semibold tracking-wider text-zinc-500 uppercase">{t.projects.stack}</h4>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {p.stack.map((s) => <li key={s}><Badge>{s}</Badge></li>)}
            </ul>
            <div className="mt-auto pt-7">
              {p.demoPairs?.length ? (
                <div className="border-t border-zinc-100 pt-5 dark:border-zinc-800">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                      {t.projects.implementations}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                      {[
                        { href: p.repoRoot, label: t.projects.monorepo, Icon: GithubIcon },
                        { href: p.documentationHref, label: t.projects.documentation, Icon: ExternalLink },
                        { href: p.skillsHref, label: t.projects.aiSkills, Icon: Bot },
                      ].map((link) => link.href && (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:underline dark:text-brand-400"
                        >
                          <link.Icon className="size-3.5" aria-hidden="true" />
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-2.5">
                    {p.demoPairs.map((pair) => (
                      <article key={pair.demoHref} className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-950/50">
                        <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{tr(pair.stack)}</h4>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {[
                            { href: pair.demoHref, label: t.projects.liveDemo, Icon: Globe, primary: true },
                            { href: pair.apiHref, label: `${t.projects.api} · ${pair.apiLabel}`, Icon: Code2 },
                            { href: pair.frontendRepoHref, label: t.projects.frontendCode, Icon: Monitor },
                            { href: pair.backendRepoHref, label: t.projects.backendCode, Icon: Server },
                          ].map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`${link.label}: ${tr(pair.stack)}`}
                              aria-label={`${link.label}: ${tr(pair.stack)}`}
                              className={`grid size-9 place-items-center rounded-lg border transition ${
                                link.primary
                                  ? 'border-brand-700 bg-brand-700 text-white hover:bg-brand-800'
                                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-brand-400 hover:text-brand-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-brand-300'
                              }`}
                            >
                              <link.Icon className="size-4" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </article>
                    ))}
                  </div>
                  {p.demoCredentials && <DemoCredentialsBox credentials={p.demoCredentials} />}
                  {t.projects.renderHint && (
                    <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">{t.projects.renderHint}</p>
                  )}
                </div>
              ) : p.implementations?.length ? (
                <div className="border-t border-zinc-100 pt-5 dark:border-zinc-800">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                      {t.projects.implementations}
                    </p>
                    {p.repoRoot && (
                      <a
                        href={p.repoRoot}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:underline dark:text-brand-400"
                      >
                        <GithubIcon className="size-3.5" />
                        {t.projects.monorepo}
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {p.implementations.map((impl) => (
                      <div
                        key={impl.label}
                        className="flex flex-col justify-between gap-2.5 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-950/50"
                      >
                        <p className="flex items-center gap-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {impl.kind === 'api'
                            ? <Server className="size-3.5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                            : <Globe className="size-3.5 text-brand-600 dark:text-brand-400" aria-hidden="true" />}
                          {impl.label}
                        </p>
                        <div className="flex items-center gap-2">
                          {impl.demoHref && impl.demoLabel && (
                            <a
                              href={impl.demoHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${impl.demoLabel}: ${impl.label} · ${p.name}`}
                              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-brand-700 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-800"
                            >
                              {impl.demoLabel}
                              <ExternalLink className="size-3" aria-hidden="true" />
                            </a>
                          )}
                          <a
                            href={impl.repoHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${t.projects.code}: ${impl.label} · ${p.name}`}
                            className={`inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-brand-400 hover:text-brand-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-brand-300 ${!impl.demoHref ? 'flex-1 justify-center' : ''}`}
                          >
                            <GithubIcon className="size-3.5" />
                            {t.projects.code}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                  {p.demoCredentials && <DemoCredentialsBox credentials={p.demoCredentials} />}
                  {p.implementations.some((impl) => impl.demoHref) && t.projects.renderHint && (
                    <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">{t.projects.renderHint}</p>
                  )}
                </div>
              ) : p.visibility === 'private' ? (
                <div className="space-y-4">
                  {p.deliverables?.length ? (
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">{t.projects.deliverables}</h4>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {p.deliverables.map((d) => <li key={d.es}><Badge tone="brand">{tr(d)}</Badge></li>)}
                      </ul>
                    </div>
                  ) : null}
                </div>
              ) : (
                <p className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <GithubIcon className="size-4" />
                  {t.projects.soon}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

const specialtyIcon = { fullstack: Layers, ai: Bot, automation: Workflow }

export const Experience = () => {
  const { t, tr } = useI18n()
  return (
    <Section id="experience" kicker={t.experience.kicker} title={t.experience.title}>
      <div className="grid gap-5 md:grid-cols-3">
        {experience.map((e) => {
          const Icon = specialtyIcon[e.icon]
          return (
            <Card key={e.title.es} className="flex h-full flex-col">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{tr(e.title)}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{tr(e.description)}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {e.tags.map((tag) => <li key={tag}><Badge tone="brand">{tag}</Badge></li>)}
              </ul>
            </Card>
          )
        })}
      </div>
    </Section>
  )
}

const serviceIcons = [Layers, Workflow, Bot]

export const Services = () => {
  const { t } = useI18n()
  const whatsappHref = `${profile.whatsapp}?text=${encodeURIComponent(t.services.whatsappMessage)}`
  const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent(t.services.emailSubject)}&body=${encodeURIComponent(t.services.emailBody)}`

  return (
    <Section id="services" kicker={t.services.kicker} title={t.services.title} tinted>
      <p className="mb-8 max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{t.services.intro}</p>
      <div className="grid gap-5 md:grid-cols-3">
        {t.services.offers.map((offer, index) => {
          const Icon = serviceIcons[index]
          return (
            <Card key={offer.title} className="h-full">
              <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-white">{offer.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{offer.text}</p>
            </Card>
          )
        })}
      </div>
      <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-brand-200 bg-brand-50/70 p-6 sm:flex-row sm:items-center sm:justify-between dark:border-brand-800/70 dark:bg-brand-900/20">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">{t.services.ctaTitle}</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{t.services.ctaNote}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800">
            <WhatsappIcon />
            {t.services.ctaWhatsapp}
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a href={emailHref} className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-800 transition hover:border-brand-400 hover:text-brand-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:text-brand-300">
            <Mail className="size-4" aria-hidden="true" />
            {t.services.ctaEmail}
          </a>
        </div>
      </div>
    </Section>
  )
}

export const Education = () => {
  const { t, tr } = useI18n()
  return (
    <Section id="education" kicker={t.education.kicker} title={t.education.title} tinted>
      <Card className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-700 text-white"><GraduationCap className="size-7" aria-hidden="true" /></span>
        <div>
          <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">{t.education.note}</p>
          <h3 className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-white">{tr(education.degree)}</h3>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">{education.school}</p>
        </div>
      </Card>
    </Section>
  )
}
