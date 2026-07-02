import { useContext } from 'react'
import { LocaleContext } from './LocaleProvider'

export const useI18n = () => {
  const context = useContext(LocaleContext)

  if (!context) {
    throw new Error('useI18n must be used inside LocaleProvider')
  }

  return context
}
