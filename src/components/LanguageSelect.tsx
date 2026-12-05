import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { useI18n, type Lang } from '../i18n/I18nProvider'

const OPTIONS: { code: Lang; label: string; flag: string }[] = [
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
]

export const LanguageSelect = () => {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const id = useId()
  const menuId = `${id}-menu`
  const current = OPTIONS.find((o) => o.code === lang) ?? OPTIONS[0]
  const selectedIndex = Math.max(0, OPTIONS.findIndex((o) => o.code === lang))

  useEffect(() => {
    if (!open) return
    const buttons = menuRef.current?.querySelectorAll('button')
    buttons?.[selectedIndex]?.focus()

    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, selectedIndex])

  const select = (code: Lang) => {
    setLang(code)
    setOpen(false)
    btnRef.current?.focus()
  }

  const onMenuKeyDown = (e: React.KeyboardEvent) => {
    const buttons = menuRef.current?.querySelectorAll('button')
    if (!buttons?.length) return
    const i = Array.from(buttons).findIndex((b) => b === document.activeElement)
    const idx = i < 0 ? selectedIndex : i
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      buttons[(idx + 1) % buttons.length]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      buttons[(idx - 1 + buttons.length) % buttons.length]?.focus()
    } else if (e.key === 'Home') {
      e.preventDefault()
      buttons[0]?.focus()
    } else if (e.key === 'End') {
      e.preventDefault()
      buttons[buttons.length - 1]?.focus()
    } else if (e.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={btnRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${t.ui.language}: ${current.label}`}
        title={t.ui.language}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-800"
      >
        <span aria-hidden="true" className="text-base leading-none">{current.flag}</span>
        <span className="hidden sm:inline">{current.label}</span>
        <span className="font-mono text-xs uppercase sm:hidden">{current.code}</span>
        <ChevronDown className={`size-3.5 shrink-0 transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          tabIndex={-1}
          aria-label={t.ui.language}
          onKeyDown={onMenuKeyDown}
          className="absolute right-0 z-50 mt-1 min-w-[11rem] overflow-hidden rounded-xl border border-zinc-200 bg-white py-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
        >
          {OPTIONS.map((o) => (
            <button
              key={o.code}
              type="button"
              role="menuitem"
              aria-current={o.code === lang ? 'true' : undefined}
              onClick={() => select(o.code)}
              className={`flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-sm ${
                o.code === lang
                  ? 'font-semibold text-brand-800 dark:text-brand-300'
                  : 'font-medium text-zinc-700 dark:text-zinc-200'
              } hover:bg-zinc-100 focus-visible:bg-zinc-100 focus-visible:outline-none dark:hover:bg-zinc-800 dark:focus-visible:bg-zinc-800`}
            >
              <span aria-hidden="true" className="text-base leading-none">{o.flag}</span>
              <span className="flex-1">{o.label}</span>
              {o.code === lang && <Check className="size-4 shrink-0" aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
