import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { dict, type Dict } from './dict'

export type Lang = 'es' | 'en'
export type L = Record<Lang, string>

type Ctx = { lang: Lang; setLang: (l: Lang) => void; toggleLang: () => void; t: Dict; tr: (v: L) => string }

const I18nContext = createContext<Ctx | null>(null)

const initialLang = (): Lang => {
  try {
    const query = new URLSearchParams(window.location.search).get('lang')
    if (query === 'es' || query === 'en') return query
    const saved = localStorage.getItem('lang')
    if (saved === 'es' || saved === 'en') return saved
  } catch { /* sin almacenamiento */ }
  return 'es' // español por defecto
}

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = dict[lang].ui.docTitle
    try { localStorage.setItem('lang', lang) } catch { /* noop */ }
  }, [lang])

  const setLang = useCallback((l: Lang) => setLangState(l), [])
  const toggleLang = useCallback(() => setLangState((l) => (l === 'es' ? 'en' : 'es')), [])
  const tr = useCallback((v: L) => v[lang], [lang])

  const value = useMemo(() => ({ lang, setLang, toggleLang, t: dict[lang], tr }), [lang, setLang, toggleLang, tr])
  return <I18nContext value={value}>{children}</I18nContext>
}

export const useI18n = () => {
  const ctx = use(I18nContext)
  if (!ctx) throw new Error('useI18n debe usarse dentro de I18nProvider')
  return ctx
}
