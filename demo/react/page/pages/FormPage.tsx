'use client'

import { Children, type ReactNode } from 'react'
import { useI18n } from '../i18n/LocaleProvider'

export function FormPage({ children, kind }: { children?: ReactNode; kind: 'single' | 'multiple' }) {
    const { t } = useI18n()
    const section = kind === 'single' ? 'single_form' : 'forms'

    return (
        <main className='container'>
            <section className='page-header'>
                <h1>{t(`${section}.title`)}</h1>
                <p>{t(`${section}.description`)}</p>
            </section>
            {children == null && kind === 'single' ? (
                <p>{t('single_form.no_cloud_forms')}</p>
            ) : (
                Children.map(children, form => form == null ? null : <section className='form-card'>{form}</section>)
            )}
        </main>
    )
}
