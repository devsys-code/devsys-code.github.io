import type { ReactNode } from 'react'

export const Section = ({
  id,
  kicker,
  title,
  children,
  className = '',
  tinted = false,
}: {
  id: string
  kicker: string
  title: string
  children: ReactNode
  className?: string
  tinted?: boolean
}) => {
  const inner = (
    <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-brand-600 uppercase dark:text-brand-400">{kicker}</p>
      <h2 id={`${id}-title`} className="mt-3 font-serif text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">{title}</h2>
      <div className="mt-10">{children}</div>
    </div>
  )

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`no-print ${tinted ? 'border-y border-zinc-200/70 bg-zinc-100/50 dark:border-zinc-800/70 dark:bg-zinc-900/30' : ''} ${className}`}
    >
      {inner}
    </section>
  )
}

export const Badge = ({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'brand' | 'amber' | 'rose' }) => {
  const tones = {
    neutral: 'bg-zinc-100 text-zinc-700 ring-zinc-200 dark:bg-zinc-800/70 dark:text-zinc-300 dark:ring-zinc-700',
    brand: 'bg-brand-50 text-brand-800 ring-brand-200 dark:bg-brand-900/30 dark:text-brand-200 dark:ring-brand-800',
    amber: 'bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-900/30 dark:text-amber-200 dark:ring-amber-800',
    rose: 'bg-rose-50 text-rose-800 ring-rose-200 dark:bg-rose-900/30 dark:text-rose-200 dark:ring-rose-800',
  }
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${tones[tone]}`}>{children}</span>
}

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/60 ${className}`}>{children}</div>
)

export const printCv = (title: string) => {
  const prev = document.title
  let restored = false
  let timerId = 0

  const restore = () => {
    if (restored) return
    restored = true
    window.clearTimeout(timerId)
    document.title = prev
  }

  document.title = title
  window.addEventListener('afterprint', restore, { once: true })
  timerId = window.setTimeout(restore, 3000)
  window.print()
}
