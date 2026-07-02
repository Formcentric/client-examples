import { createContext, useMemo, useState, type ReactNode } from 'react'
import { dictionaries } from './dictionaries'
import type { Locale, TranslationVars } from './types'

type LocaleContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string, vars?: TranslationVars) => string
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)

const LOCALE_STORAGE_KEY = 'formcentric-react-locale'

const resolveInitialLocale = (): Locale => {
  const saved = localStorage.getItem(LOCALE_STORAGE_KEY)
  if (saved === 'en' || saved === 'de') return saved

  const browser = navigator.language.toLowerCase()
  return browser.startsWith('de') ? 'de' : 'en'
}

export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState<Locale>(() => resolveInitialLocale())

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale)
    localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale)
  }

  const t = (key: string, vars: TranslationVars = {}) => {
    const template = dictionaries[locale][key] ?? key
    return Object.entries(vars).reduce((acc, [varKey, value]) => {
      return acc.replaceAll(`{${varKey}}`, value)
    }, template)
  }

  const value = useMemo(() => ({ locale, setLocale, t }), [locale])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}
