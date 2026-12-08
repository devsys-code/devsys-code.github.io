import { Server, Code2, ShieldCheck, Workflow } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { Card, Section } from './ui'

const areas = [
  { key: 'backend' as const, Icon: Server },
  { key: 'frontend' as const, Icon: Code2 },
  { key: 'quality' as const, Icon: ShieldCheck },
  { key: 'automation' as const, Icon: Workflow },
]

export const AgentSkills = () => {
  const { t } = useI18n()
  return (
    <Section id="ai" kicker={t.ai.kicker} title={t.ai.title} tinted>
      <p className="max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{t.ai.intro}</p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2">
        {areas.map(({ key, Icon }) => (
          <li key={key}>
            <Card className="h-full">
              <h3 className="flex items-center gap-3 text-lg font-semibold text-zinc-900 dark:text-white">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                {t.ai.areas[key].title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{t.ai.areas[key].text}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  )
}
