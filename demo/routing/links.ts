import type { PageTranslate } from '../i18n/dictionaries'

export const customizationPath = '/customization'

export const examplePath = (slug: string) => `${customizationPath}/${slug}`

export function getNavigationLinks(t: PageTranslate, customizationHref?: string) {
    return [
        { href: '/single-form', label: t('single_form_link_label') },
        { href: '/forms', label: t('form_link_label') },
        ...(customizationHref ? [{ href: customizationHref, label: t('examples.nav') }] : []),
        { href: '/docs', label: t('docs_link_label') },
    ]
}

export function isNavigationLinkActive(pathname: string, href: string) {
    return pathname === href || pathname.startsWith(`${href}/`)
}

export function getResourceLinks(t: PageTranslate, frameworkDocsUrl: string, customizationHref?: string) {
    return [
        { icon: '📁', href: 'https://github.com', label: 'resources.github', description: 'code_example.view_source' },
        { icon: '📖', href: 'https://help.formcentric.com', label: 'resources.formcentric_docs' },
        { icon: '🚀', href: frameworkDocsUrl, label: 'resources.framework_docs' },
        customizationHref
            ? { icon: '📝', href: customizationHref, label: 'examples.nav', description: 'examples.link_description' }
            : { icon: '📝', href: '/forms', label: 'form_link_label', description: 'cta_button_label' },
    ].map(({ icon, href, label, description }) => ({
        icon,
        href,
        label: t(label),
        description: description ? t(description) : href.replace(/^https?:\/\//, ''),
    }))
}
