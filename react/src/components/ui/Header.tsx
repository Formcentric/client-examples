import { useEffect, useState } from 'react'
import { AppLink } from '../AppLink'
import { useI18n } from '../../i18n/useI18n'

const navLinkClass = (isActive: boolean) => `nav-link ${isActive ? 'nav-link-active' : ''}`

export const Header = () => {
  const pathname = window.location.pathname
  const { locale, setLocale, t } = useI18n()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="site-header">
      <nav className="site-nav">
        <div className="nav-top-row">
          <AppLink href="/" className="brand" ariaLabel="Formcentric Home" onClick={closeMenu}>
            <img className="brand-logo" src="/formcentric-logo.svg" alt="Formcentric" />
          </AppLink>
          <button
            type="button"
            className="burger-button"
            aria-expanded={isMenuOpen}
            aria-controls="primary-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="sr-only">Toggle navigation</span>
            <span aria-hidden="true" className="burger-lines">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
        <ul id="primary-nav" className={`nav-list ${isMenuOpen ? 'nav-list-open' : ''}`}>
          <li>
            <AppLink href="/single-form" className={navLinkClass(pathname === '/single-form')} onClick={closeMenu}>
              {t('single_form_link_label')}
            </AppLink>
          </li>
          <li>
            <AppLink href="/forms" className={navLinkClass(pathname === '/forms')} onClick={closeMenu}>
              {t('form_link_label')}
            </AppLink>
          </li>
          <li>
            <a href={`https://help.formcentric.com/${locale}`} className="nav-link" target="_blank" rel="noreferrer" onClick={closeMenu}>
              {t('docs_link_label')}
            </a>
          </li>
          <li>
            <label className="sr-only" htmlFor="locale-select">
              Language
            </label>
            <div className="lang-select-wrap">
              <select
                id="locale-select"
                className="lang-select"
                value={locale}
                onChange={(event) => {
                  setLocale(event.target.value as 'en' | 'de')
                  closeMenu()
                }}
              >
                <option value="en">EN</option>
                <option value="de">DE</option>
              </select>
              <span className="lang-select-caret" aria-hidden="true">
                ▾
              </span>
            </div>
          </li>
        </ul>
      </nav>
    </header>
  )
}
