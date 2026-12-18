import { useEffect, useState } from 'react'
import { Menu, Monitor, Moon, Sun, X } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { useTheme } from '../theme/ThemeProvider'
import { LanguageSelect } from './LanguageSelect'
import { Logo } from './Logo'

const links = ['about', 'skills', 'projects', 'services', 'ai', 'experience', 'education', 'cv', 'contact'] as const
type NavKey = (typeof links)[number]

export const Header = () => {
  const { t } = useI18n()
  const { theme, cycleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<NavKey | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const els = links.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
    if (!els.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) setActive(visible[0].target.id as NavKey)
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.25, 0.6] },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const ThemeIcon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor
  const themeLabel = `${t.ui.theme}: ${theme === 'light' ? t.ui.light : theme === 'dark' ? t.ui.dark : t.ui.system}`

  return (
    <header className={`no-print fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? 'border-b border-zinc-200/70 bg-stone-50/85 backdrop-blur-md dark:border-zinc-800/70 dark:bg-zinc-950/85' : ''}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-brand-600 focus:px-3 focus:py-2 focus:text-white">{t.ui.skipToContent}</a>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label={t.ui.navLabel}>
        <a href="#top" className="flex items-center" aria-label="DevSys Code">
          <Logo wordmarkClassName="hidden text-zinc-900 sm:inline dark:text-white" />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((k) => {
            const isActive = active === k
            return (
              <li key={k}>
                <a
                  href={`#${k}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-md px-3 py-2 text-sm transition ${
                    isActive
                      ? 'bg-brand-50/80 font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                      : 'text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white'
                  }`}
                >
                  {t.nav[k]}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-1">
          <LanguageSelect />
          <button type="button" onClick={cycleTheme} aria-label={themeLabel} title={themeLabel}
            className="grid size-9 place-items-center rounded-lg text-zinc-700 transition hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-800">
            <ThemeIcon className="size-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? t.ui.close : t.ui.menu}
            className="grid size-9 place-items-center rounded-lg text-zinc-700 hover:bg-zinc-200/60 lg:hidden dark:text-zinc-300 dark:hover:bg-zinc-800">
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-nav" className="mx-auto grid max-w-6xl grid-cols-2 gap-1 px-5 pb-4 sm:px-8 lg:hidden">
          {links.map((k) => (
            <li key={k}>
              <a href={`#${k}`} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2.5 text-sm text-zinc-700 hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-800">{t.nav[k]}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
