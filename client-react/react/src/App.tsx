import { Suspense, useEffect, useState } from 'react'
import { PageLayout } from '@demo/react/page/components/PageLayout'
import { HistoryLink } from '@demo/react/page/components/HistoryLink'
import { DocsPage } from '@demo/react/page/DocsPage'
import { HomePage } from '@demo/react/page/HomePage'
import { ExamplesPage } from '@demo/react/page/ExamplesPage'
import { CustomizationExample } from '@demo/client-react/customizations'
import { exampleGroups, findExample } from '@demo/client-react/customizations/catalog'
import customizationSources from 'virtual:customization-sources'
import { customizationPath } from '../../../demo/routing/links'
import { FormsPage } from './pages/FormsPage'
import { SingleFormPage } from './pages/SingleFormPage'
import { demoFormSources } from './utils/runtime-config'
import { isCustomizationPath, replaceLegacyLocation } from './utils/routes'


const resolvePage = (pathname: string) => {
    if (pathname === '/forms') return <FormsPage />
    if (pathname === '/docs' || pathname.startsWith('/docs/')) return <DocsPage slug={pathname.split('/')[2]} guide='react' />

    if (pathname === '/single-form') return <SingleFormPage />
    if (isCustomizationPath(pathname)) {
        const slug = pathname.slice(customizationPath.length + 1).replace(/\/$/, '')
        const example = findExample(slug)

        if (example) {
            return (
                <CustomizationExample
                    key={example.slug}
                    example={example}
                    code={customizationSources[example.slug]}
                    sources={demoFormSources}
                    claimId={__FORMCENTRIC_CLAIM_FORM_ID__}
                />
            )
        }

        return <ExamplesPage groups={exampleGroups} />
    }

    return <HomePage app='react' customizationHref={customizationPath} />
}

export const App = () => {
    const [pathname, setPathname] = useState(window.location.pathname)

    useEffect(() => {
        const onLocationChange = () => {
            const nextPath = replaceLegacyLocation()
            if (nextPath === pathname) return
            setPathname(nextPath)
            if (!window.location.hash) window.scrollTo(0, 0)
        }
        window.addEventListener('popstate', onLocationChange)
        return () => window.removeEventListener('popstate', onLocationChange)
    }, [pathname])

    return (
        <PageLayout pathname={pathname} link={HistoryLink} customizationHref={customizationPath}>
            <Suspense>{resolvePage(pathname)}</Suspense>
        </PageLayout>
    )
}
