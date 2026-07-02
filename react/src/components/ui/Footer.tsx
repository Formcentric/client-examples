import { useI18n } from '../../i18n/useI18n'

export const Footer = () => {
  const { t } = useI18n()

  return (
    <footer className="site-footer">
      <p>{t('footer.description')}</p>
    </footer>
  )
}
