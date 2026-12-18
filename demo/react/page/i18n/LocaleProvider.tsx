'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { PageLocale, PageTranslate } from '../../../i18n/dictionaries'

export type Locale = PageLocale
export type Dictionaries = Record<Locale, Record<string, string>>

const localeStorageKey = 'formcentric-react-locale'

export function readBrowserLocale(): Locale {
    const saved = window.localStorage.getItem(localeStorageKey)
    if (saved === 'en' || saved === 'de') return saved
    return window.navigator.language.toLowerCase().startsWith('de') ? 'de' : 'en'
}

const LocaleContext = createContext<{
    locale: Locale
    isLocaleReady: boolean
    setLocale: (locale: Locale) => void
    t: PageTranslate
} | null>(null)

export function LocaleProvider({ children, dictionaries, initialLocale }: {
    children: ReactNode
    dictionaries: Dictionaries
    initialLocale?: Locale
}) {
    const [resolvedLocale, setLocaleState] = useState(initialLocale)
    const locale = resolvedLocale ?? 'en'

    useEffect(() => {
        if (initialLocale === undefined) setLocaleState(readBrowserLocale())
    }, [initialLocale])

    useEffect(() => {
        document.documentElement.lang = locale
    }, [locale])

    const setLocale = (next: Locale) => {
        setLocaleState(next)
        window.localStorage.setItem(localeStorageKey, next)
    }

    const t = (key: string, vars: Record<string, string> = {}) =>
        Object.entries(vars).reduce(
            (label, [name, value]) => label.replaceAll(`{${name}}`, value),
            dictionaries[locale][key] ?? key,
        )

    return (
        <LocaleContext.Provider value={{ locale, isLocaleReady: resolvedLocale !== undefined, setLocale, t }}>
            {children}
        </LocaleContext.Provider>
    )
}

export function useI18n() {
    const context = useContext(LocaleContext)
    if (!context) throw new Error('useI18n must be used inside LocaleProvider')
    return context
}
