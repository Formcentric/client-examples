import de from './locales/de.json'
import en from './locales/en.json'

export const pageDictionaries = { en, de }

export const pageLanguages = { en: 'en-US', de: 'de-DE' } as const

export type PageLocale = keyof typeof pageLanguages
export type PageTranslate = (key: string, vars?: Record<string, string>) => string
