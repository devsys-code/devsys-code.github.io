import { Bot, Server, Code2, ShieldCheck, Workflow } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { Badge, Card, Section } from './ui'

const areas = [
  { key: 'backend' as const, Icon: Server, highlight: 'nestjs-crud' },
  { key: 'frontend' as const, Icon: Code2, highlight: 'react-crud' },
  { key: 'quality' as const, Icon: ShieldCheck },
  { key: 'automation' as const, Icon: Workflow },
]

export const AgentSkills = () => {
  const { t } = useI18n()
  return (
    <Section id="ai" kicker={t.ai.kicker} title={t.ai.title}>
      <p className="max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{t.ai.intro}</p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2">
        {areas.map(({ key, Icon, highlight }) => (
          <li key={key}>
            <Card className="h-full">
              <h3 className="flex items-center gap-3 text-lg font-semibold text-zinc-900 dark:text-white">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                {t.ai.areas[key].title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{t.ai.areas[key].text}</p>
              {highlight && (
                <p className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                  <code className="font-mono text-sm font-semibold text-zinc-800 dark:text-zinc-100">{highlight}</code>
                  <Badge tone="amber">{t.ai.inDev}</Badge>
                </p>
              )}
            </Card>
          </li>
        ))}
      </ul>
      <p className="mt-8 flex items-start gap-2 max-w-3xl text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
        <Bot className="mt-0.5 size-4 shrink-0 text-brand-600 dark:text-brand-400" aria-hidden="true" />
        {t.ai.note}
      </p>
    </Section>
  )
}
