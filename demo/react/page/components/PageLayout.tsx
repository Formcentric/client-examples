'use client'

import { useEffect, useState, type ComponentType, type ReactNode } from 'react'
import { getNavigationLinks, isNavigationLinkActive } from '../../../routing/links'
import { useI18n, type Locale } from '../i18n/LocaleProvider'
import { PageLinkContext, type PageLinkProps } from './PageLink'

export function PageLayout({ children, pathname, link: Link, customizationHref }: {
    children: ReactNode
    pathname: string
    link: ComponentType<PageLinkProps>
    customizationHref?: string
}) {
    const { t, locale, setLocale } = useI18n()
    const [isMenuOpen, setMenuOpen] = useState(false)

    useEffect(() => setMenuOpen(false), [pathname])

    const routes = getNavigationLinks(t, customizationHref)

    return (
        <PageLinkContext.Provider value={Link}>
            <header className='site-header'>
                <nav className='site-nav' aria-label={t('navigation.main')}>
                    <div className='nav-top-row'>
                        <Link href='/' className='brand' ariaLabel={t('navigation.home')} onClick={() => setMenuOpen(false)}>
                            <img className='brand-logo' src='/formcentric-logo.svg' alt='Formcentric' />
                        </Link>
                        <button
                            type='button'
                            className='burger-button'
                            aria-expanded={isMenuOpen}
                            aria-controls='primary-nav'
                            onClick={() => setMenuOpen(open => !open)}
                        >
                            <span className='sr-only'>{t('navigation.toggle')}</span>
                            <span aria-hidden='true' className='burger-lines'><span /><span /><span /></span>
                        </button>
                    </div>
                    <ul id='primary-nav' className={isMenuOpen ? 'nav-list nav-list-open' : 'nav-list'}>
                        {routes.map(({ href, label }) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    className={isNavigationLinkActive(pathname, href) ? 'nav-link nav-link-active' : 'nav-link'}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <label className='sr-only' htmlFor='locale-select'>{t('navigation.language')}</label>
                            <div className='lang-select-wrap'>
                                <select
                                    id='locale-select'
                                    className='lang-select'
                                    value={locale}
                                    onChange={event => {
                                        setLocale(event.target.value as Locale)
                                        setMenuOpen(false)
                                    }}
                                >
                                    <option value='en'>EN</option>
                                    <option value='de'>DE</option>
                                </select>
                                <span className='lang-select-caret' aria-hidden='true' />
                            </div>
                        </li>
                    </ul>
                </nav>
            </header>
            {children}
            <footer className='site-footer'>
                <p>{t('footer.description')}</p>
            </footer>
        </PageLinkContext.Provider>
    )
}
