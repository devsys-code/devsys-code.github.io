import { useMemo, useState } from 'react'
import { BookOpen, Check, ChevronDown, ExternalLink, Sparkles } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import {
  customSkills,
  repoSkills,
  skillCategories,
  skillCounts,
  unknownSkills,
  type SkillCategory,
} from '../data/agentSkills'
import { Badge, Section } from './ui'

type Group = 'all' | 'custom' | 'repo' | 'unknown'

const catKey = (c: SkillCategory) =>
  ({ backend: 'backend', frontend: 'frontend', fullstack: 'fullstack', ai: 'catAi', devops: 'devops', data: 'data' } as const)[c]

export const AgentSkills = () => {
  const { t, tr } = useI18n()
  const [group, setGroup] = useState<Group>('all')
  const [category, setCategory] = useState<SkillCategory | 'all'>('all')
  const [open, setOpen] = useState<string | null>(null)

  const customs = useMemo(
    () => customSkills.filter((s) => category === 'all' || s.category === category),
    [category],
  )
  const repos = useMemo(
    () => repoSkills.filter((s) => category === 'all' || s.category === category),
    [category],
  )
  const unknowns = useMemo(
    () => unknownSkills.filter((s) => category === 'all' || s.category === category),
    [category],
  )

  const visibleCount =
    (group === 'all' || group === 'custom' ? customs.length : 0) +
    (group === 'all' || group === 'repo' ? repos.length : 0) +
    (group === 'all' || group === 'unknown' ? unknowns.length : 0)

  const groups: { id: Group; label: string; count: number }[] = [
    { id: 'all', label: t.ai.all, count: skillCounts.total },
    { id: 'custom', label: t.ai.custom, count: skillCounts.custom },
    { id: 'repo', label: t.ai.repo, count: skillCounts.repo },
    { id: 'unknown', label: t.ai.unknown, count: skillCounts.unknown },
  ]

  const toggle = (id: string) => setOpen((cur) => (cur === id ? null : id))

  return (
    <Section id="ai" kicker={t.ai.kicker} title={t.ai.title}>
      <p className="max-w-3xl text-lg text-zinc-600 dark:text-zinc-400">{t.ai.intro}</p>
      <p className="mt-3 font-mono text-sm text-zinc-500 dark:text-zinc-400">
        {skillCounts.total} {t.ai.skillsWord} · {skillCounts.custom} {t.ai.custom.toLowerCase()} · {skillCounts.repo} {t.ai.repoShort} · {skillCounts.unknown} {t.ai.unknownShort}
      </p>

      <div className="mt-8 flex flex-col gap-3">
        <div className="flex flex-wrap gap-2" aria-label={t.ai.all}>
          {groups.map((g) => (
            <button
              key={g.id}
              type="button"
              aria-pressed={group === g.id}
              onClick={() => setGroup(g.id)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                group === g.id
                  ? 'bg-brand-700 text-white shadow-sm'
                  : 'border border-zinc-200 bg-white text-zinc-700 hover:border-brand-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
              }`}
            >
              {g.label} <span className="font-mono text-xs opacity-80">{g.count}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2" aria-label={t.ai.category}>
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium ${category === 'all' ? 'bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900' : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'}`}
          >
            {t.ai.all}
          </button>
          {skillCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium ${category === c ? 'bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900' : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'}`}
            >
              {t.ai[catKey(c)]}
            </button>
          ))}
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">{t.ai.showing}: {visibleCount}</p>
      </div>

      {(group === 'all' || group === 'custom') && customs.length > 0 && (
        <div className="mt-10">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
            <Sparkles className="size-5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
            {t.ai.custom}
            <span className="font-mono text-sm font-normal text-zinc-500">{customs.length}</span>
          </h3>
          <p className="mt-1 max-w-3xl text-sm text-zinc-600 dark:text-zinc-400">{t.ai.customDesc}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {customs.map((s) => {
              const id = `custom-${s.name}`
              const expanded = open === id
              return (
                <li key={s.name}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => toggle(id)}
                    className="flex w-full flex-col items-start rounded-2xl border border-zinc-200 bg-white p-4 text-left transition hover:border-brand-400 dark:border-zinc-800 dark:bg-zinc-900/60"
                  >
                    <span className="flex w-full items-start justify-between gap-2">
                      <code className="font-mono text-sm font-semibold text-zinc-900 dark:text-white">{s.name}</code>
                      <ChevronDown className={`size-4 shrink-0 text-zinc-400 transition ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </span>
                    <span className="mt-2 flex flex-wrap gap-1.5">
                      <Badge tone={s.status === 'in-dev' ? 'amber' : 'brand'}>{s.status === 'in-dev' ? t.ai.inDev : t.ai.personal}</Badge>
                      <Badge>{t.ai[catKey(s.category)]}</Badge>
                    </span>
                    <span className={`mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 ${expanded ? '' : 'line-clamp-2'}`}>{tr(s.description)}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {(group === 'all' || group === 'repo') && repos.length > 0 && (
        <div className="mt-10">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
            <BookOpen className="size-5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
            {t.ai.repo}
            <span className="font-mono text-sm font-normal text-zinc-500">{repos.length}</span>
          </h3>
          <p className="mt-1 max-w-3xl text-sm text-zinc-600 dark:text-zinc-400">{t.ai.repoDesc}</p>
          {skillCategories.map((c) => {
            const items = repos.filter((s) => s.category === c)
            if (!items.length) return null
            return (
              <div key={c} className="mt-6">
                <h4 className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">{t.ai[catKey(c)]}</h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {items.map((s) => {
                    const id = `repo-${s.name}`
                    const expanded = open === id
                    return (
                      <li key={s.name} className={expanded ? 'w-full' : ''}>
                        <button
                          type="button"
                          title={tr(s.description)}
                          aria-expanded={expanded}
                          onClick={() => toggle(id)}
                          className={`rounded-full border px-3 py-1.5 text-left text-sm transition ${
                            expanded
                              ? 'w-full rounded-2xl border-brand-400 bg-brand-50/70 p-4 dark:bg-brand-900/20'
                              : 'border-zinc-200 bg-white font-mono text-[0.8rem] font-medium text-zinc-800 hover:border-brand-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <code className="font-mono text-[0.8rem] font-semibold">{s.name}</code>
                            {expanded && <Check className="size-3.5 text-brand-700 dark:text-brand-300" aria-hidden="true" />}
                          </span>
                          {expanded && (
                            <span className="mt-2 block text-sm font-sans leading-relaxed font-normal text-zinc-600 dark:text-zinc-400">
                              {tr(s.description)}
                              <a
                                href={`https://github.com/${s.source}`}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="mt-2 inline-flex items-center gap-1 font-medium text-brand-700 hover:underline dark:text-brand-400"
                              >
                                {t.ai.source}: {s.source}
                                <ExternalLink className="size-3.5" aria-hidden="true" />
                              </a>
                            </span>
                          )}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </div>
      )}

      {(group === 'all' || group === 'unknown') && unknowns.length > 0 && (
        <div className="mt-10">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
            {t.ai.unknown}
            <span className="ml-2 font-mono text-sm font-normal text-zinc-500">{unknowns.length}</span>
          </h3>
          <p className="mt-1 max-w-3xl text-sm text-zinc-600 dark:text-zinc-400">{t.ai.unknownDesc}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {unknowns.map((s) => {
              const id = `unk-${s.name}`
              const expanded = open === id
              return (
                <li key={s.name} className={expanded ? 'w-full' : ''}>
                  <button
                    type="button"
                    title={tr(s.description)}
                    aria-expanded={expanded}
                    onClick={() => toggle(id)}
                    className={`rounded-full border border-dashed px-3 py-1.5 text-left text-sm transition ${
                      expanded
                        ? 'w-full rounded-2xl border-zinc-400 bg-zinc-50 p-4 dark:border-zinc-600 dark:bg-zinc-900'
                        : 'border-zinc-300 bg-white font-mono text-[0.8rem] font-medium text-zinc-700 hover:border-brand-400 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-200'
                    }`}
                  >
                    <code className="font-mono text-[0.8rem] font-semibold">{s.name}</code>
                    {expanded && <span className="mt-2 block font-sans text-sm font-normal leading-relaxed text-zinc-600 dark:text-zinc-400">{tr(s.description)}</span>}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      <p className="mt-10 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        <span className="font-semibold text-zinc-800 dark:text-zinc-200">{t.ai.prompts}.</span> {t.ai.promptsDesc}{' '}
        <span className="font-semibold text-zinc-800 dark:text-zinc-200">n8n.</span> {t.ai.n8nDesc}
      </p>
    </Section>
  )
}
