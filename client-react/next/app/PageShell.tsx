'use client'

import { FormcentricConfigProvider } from '@formcentric/client-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMemo, type ReactNode } from 'react'
import { PageLayout } from '@demo/react/page/components/PageLayout'
import type { PageLinkProps } from '@demo/react/page/components/PageLink'
import { LocaleProvider, useI18n } from '@demo/react/page/i18n'
import { pageDictionaries, pageLanguages } from '../../../demo/i18n/dictionaries'
import { customizationPath } from '../../../demo/routing/links'

function NextLink({ ariaLabel, ...props }: PageLinkProps) {
    return <Link {...props} aria-label={ariaLabel} />
}

function DemoDefaults({ children, dataUrl }: { children: ReactNode; dataUrl: string }) {
    const { locale } = useI18n()
    const language = pageLanguages[locale]
    const defaults = useMemo(() => ({ ...(dataUrl ? { dataUrl } : {}), language }), [dataUrl, language])

    return <FormcentricConfigProvider value={defaults}>{children}</FormcentricConfigProvider>
}

export function PageShell({ children, dataUrl }: { children: ReactNode; dataUrl: string }) {
    const pathname = usePathname()
    return (
        <LocaleProvider dictionaries={pageDictionaries}>
            <DemoDefaults dataUrl={dataUrl}>
                <PageLayout pathname={pathname} link={NextLink} customizationHref={customizationPath}>
                    {children}
                </PageLayout>
            </DemoDefaults>
        </LocaleProvider>
    )
}
