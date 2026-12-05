import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'

export type Theme = 'light' | 'dark' | 'system'
type Ctx = { theme: Theme; resolved: 'light' | 'dark'; setTheme: (t: Theme) => void; cycleTheme: () => void }

const ThemeContext = createContext<Ctx | null>(null)
const media = () => window.matchMedia('(prefers-color-scheme: dark)')

const initialTheme = (): Theme => {
  try {
    const t = localStorage.getItem('theme')
    if (t === 'light' || t === 'dark' || t === 'system') return t
  } catch { /* noop */ }
  return 'system'
}

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setThemeState] = useState<Theme>(initialTheme)
  const [systemDark, setSystemDark] = useState(() => media().matches)

  useEffect(() => {
    const mq = media()
    const onChange = (e: MediaQueryListEvent) => setSystemDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const resolved = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme

  useEffect(() => {
    document.documentElement.classList.toggle('dark', resolved === 'dark')
    try { localStorage.setItem('theme', theme) } catch { /* noop */ }
  }, [theme, resolved])

  const setTheme = useCallback((t: Theme) => setThemeState(t), [])
  const cycleTheme = useCallback(
    () => setThemeState((t) => (t === 'light' ? 'dark' : t === 'dark' ? 'system' : 'light')),
    [],
  )

  const value = useMemo(() => ({ theme, resolved, setTheme, cycleTheme }), [theme, resolved, setTheme, cycleTheme])
  return <ThemeContext value={value}>{children}</ThemeContext>
}

export const useTheme = () => {
  const ctx = use(ThemeContext)
  if (!ctx) throw new Error('useTheme debe usarse dentro de ThemeProvider')
  return ctx
}
