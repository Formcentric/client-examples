'use client'

import { Suspense, type ReactNode } from 'react'
import { customizationPath } from '../../../routing/links'
import { ExampleIntro } from '../components/ExampleIntro'
import { PageLink } from '../components/PageLink'
import { useI18n } from '../i18n/LocaleProvider'

export const ExamplePage = ({ slug, code, children }: { slug: string; code: string; children?: ReactNode }) => {
    const { t } = useI18n()

    return (
        <main className='container'>
            <PageLink
                href={customizationPath}
                className='example-back'
            >
                ← {t('examples.back')}
            </PageLink>

            <ExampleIntro
                title={t(`examples.${slug}.title`)}
                description={t(`examples.${slug}.description`)}
                tryLabel={t('examples.try')}
                instructions={t(`examples.${slug}.try`)}
            />

            <section className='form-card example-stage'>
                <Suspense>{children ?? <p>{t('examples.no_form')}</p>}</Suspense>
            </section>

            <details className='example-code'>
                <summary>{t('examples.view_source')}</summary>
                <pre>
                    <code>{code}</code>
                </pre>
            </details>
        </main>
    )
}
