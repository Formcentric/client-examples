'use client'

import { examplePath } from '../../../routing/links'
import type { ExampleGroup } from '../../../types/customizations'
import { PageLink } from '../components/PageLink'
import { useI18n } from '../i18n/LocaleProvider'

export const ExamplesPage = ({ groups }: { groups: readonly ExampleGroup[] }) => {
    const { t } = useI18n()

    return (
        <main className='container'>
            <section className='page-header'>
                <h1>{t('examples.title')}</h1>
                <p>{t('examples.description')}</p>
            </section>

            <div className='example-groups'>
                {groups.map(group => (
                    <section
                        key={group.id}
                        className='example-group'
                        aria-labelledby={`examples-${group.id}`}
                    >
                        <h2 id={`examples-${group.id}`}>{t(`examples.group.${group.id}`)}</h2>
                        <div className='example-grid'>
                            {group.examples.map(example => (
                                <PageLink
                                    key={example.slug}
                                    href={examplePath(example.slug)}
                                    className='example-card'
                                >
                                    <span className={`example-level example-level-${example.level}`}>
                                        {t(`examples.level.${example.level}`)}
                                    </span>
                                    <h3>{t(`examples.${example.slug}.title`)}</h3>
                                    <p>{t(`examples.${example.slug}.description`)}</p>
                                </PageLink>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </main>
    )
}
