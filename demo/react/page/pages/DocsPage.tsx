'use client'

import { useEffect, useRef } from 'react'
import { docsSource, type DocsGuide } from '../../../docs/guides'
import { useI18n } from '../i18n/LocaleProvider'
import { PageLink } from '../components/PageLink'

// The guide is the package's finished HTML page. Links between guides and to headings work inside the
// frame; the frame's document title becomes the page title.
export function DocsPage({ slug, guide }: { slug?: string; guide: DocsGuide }) {
    const { locale, t } = useI18n()
    const src = docsSource(locale, slug, guide)
    const frame = useRef<HTMLIFrameElement>(null)

    // Each guide restores the title it replaced, also when the next slug has no guide. A server-rendered
    // frame can finish loading before hydration attaches `onLoad`, so adopt an already loaded title here.
    useEffect(() => {
        const previousTitle = document.title
        const loaded = frame.current?.contentDocument
        if (loaded?.readyState === 'complete' && loaded.title) document.title = loaded.title
        return () => { document.title = previousTitle }
    }, [src])

    if (!src) {
        return (
            <main className='container'>
                <h1>{t('docs_page_not_found')}</h1>
                <PageLink href='/docs'>{t('docs_back_link')}</PageLink>
            </main>
        )
    }

    return (
        <main className='docs-frame-page'>
            <iframe
                ref={frame}
                key={src}
                src={src}
                title={t('docs_link_label')}
                className='docs-frame'
                onLoad={event => {
                    const title = event.currentTarget.contentDocument?.title
                    if (title) document.title = title
                }}
            />
        </main>
    )
}
