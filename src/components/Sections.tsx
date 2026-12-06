import { Bot, Briefcase, CheckCircle2, Code2, Database, ExternalLink, GitBranch, GraduationCap, Lock, Server } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { education, experience, projects, skillGroups } from '../data/profile'
import { Badge, Card, Section } from './ui'
import { GithubIcon } from './BrandIcons'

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
    <Section id="skills" kicker={t.skills.kicker} title={t.skills.title}>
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
                  <li key={i.name} className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-800/60">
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

export const Projects = () => {
  const { t, tr } = useI18n()
  return (
    <Section id="projects" kicker={t.projects.kicker} title={t.projects.title}>
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p) => (
          <article key={p.id} className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm transition hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/60">
            <div className="flex flex-wrap items-center gap-2">
              {p.visibility === 'private'
                ? <Badge tone="rose"><Lock className="size-3" aria-hidden="true" />{t.projects.private}</Badge>
                : <Badge tone="brand"><GitBranch className="size-3" aria-hidden="true" />{t.projects.publicTemplate}</Badge>}
              <Badge tone="amber">{tr(p.status)}</Badge>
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
            <h4 className="mt-6 text-xs font-semibold tracking-wider text-zinc-500 uppercase">{t.projects.stack}</h4>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {p.stack.map((s) => <li key={s}><Badge>{s}</Badge></li>)}
            </ul>
            <div className="mt-auto pt-7">
              {p.repos?.length || p.demos?.length ? (
                <div className="grid gap-4">
                  {[
                    { group: t.projects.source, links: p.repos, kind: 'repo' as const },
                    { group: t.projects.demo, links: p.demos, kind: 'demo' as const },
                  ].map(({ group, links, kind }) => links?.length ? (
                    <div key={kind}>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{group}</p>
                      <div className="flex flex-wrap gap-2">
                        {links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noreferrer" aria-label={`${group}: ${l.label} · ${p.name}`} title={`${group}: ${l.label}`}
                            className="inline-flex h-10 items-center gap-2 rounded-xl border border-zinc-200 px-3 text-sm font-medium text-zinc-600 transition hover:border-brand-400 hover:text-brand-700 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-brand-300">
                            {kind === 'repo' ? <GithubIcon className="size-4" /> : l.api ? <Server className="size-4" aria-hidden="true" /> : <ExternalLink className="size-4" aria-hidden="true" />}
                            {l.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : null)}
                </div>
              ) : (
                <p className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  {p.visibility === 'private' ? <Lock className="size-4" aria-hidden="true" /> : <GithubIcon className="size-4" />}
                  {p.visibility === 'private' ? t.projects.privateNote : t.projects.soon}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}

export const Experience = () => {
  const { t, tr } = useI18n()
  return (
    <Section id="experience" kicker={t.experience.kicker} title={t.experience.title}>
      <ol className="relative space-y-8 border-l border-zinc-200 pl-8 dark:border-zinc-800">
        {experience.map((e) => (
          <li key={e.title.es} className="relative">
            <span aria-hidden="true" className="absolute -left-[2.6rem] grid size-8 place-items-center rounded-full border border-brand-200 bg-white text-brand-700 dark:border-brand-800 dark:bg-zinc-900 dark:text-brand-300"><Briefcase className="size-4" /></span>
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">{tr(e.title)}</h3>
            <p className="mt-2 max-w-3xl leading-relaxed text-zinc-600 dark:text-zinc-400">{tr(e.description)}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">{e.tags.map((tag) => <li key={tag}><Badge tone="brand">{tag}</Badge></li>)}</ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export const Education = () => {
  const { t, tr } = useI18n()
  return (
    <Section id="education" kicker={t.education.kicker} title={t.education.title}>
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
