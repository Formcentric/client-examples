import { useState } from 'react'
import { PageLink as AppLink } from '@demo/react/page/components/PageLink'
import { ClaimFileTarget } from './components/ClaimFile'
import { NewClaimContext } from './components/ClaimConfirmation'
import { ClaimForm, stages, type Stage } from './ClaimForm'
import './claimPage.css'
import { useI18n } from '@demo/react/page/i18n'
import { customizationPath } from '../../../demo/routing/links'
import type { DemoFormSource } from '../../../demo/runtime/types'
import { claimStageFiles } from '../catalog'

export const ClaimPage = ({ source, hasClaimForm, code }: {
    source?: DemoFormSource
    hasClaimForm: boolean
    code: Record<string, string>
}) => {
    const { t } = useI18n()
    const [stage, setStage] = useState<Stage>('default')
    const [file, setFile] = useState(0)
    const [session, setSession] = useState(0)
    const [target, setTarget] = useState<HTMLElement | null>(null)
    const step = stages.indexOf(stage)
    const files = claimStageFiles[stage]
    const shown = files[Math.min(file, files.length - 1)]

    const goTo = (next: Stage) => {
        setStage(next)
        setFile(0)
    }

    return (
        <main className='container claim-page'>
            <AppLink
                href={customizationPath}
                className='example-back'
            >
                ← {t('examples.back')}
            </AppLink>

            <section className='page-header'>
                <h1>{t('examples.insurance-claim.title')}</h1>
                <p>{t('claim.description')}</p>
            </section>

            <section className='claim-stages'>
                <h2 id='claim-customization-level'>{t('claim.customization_level')}</h2>
                <ol aria-labelledby='claim-customization-level'>
                    {stages.map((name, index) => (
                        <li key={name}>
                            <button
                                type='button'
                                aria-current={name === stage ? 'step' : undefined}
                                data-done={index < step || undefined}
                                onClick={() => goTo(name)}
                            >
                                <span aria-hidden='true'>{index + 1}</span>
                                {t(`claim.${name}.label`)}
                            </button>
                        </li>
                    ))}
                </ol>
                <div
                    key={stage}
                    className='claim-stages__note'
                >
                    <p>
                        <strong>{t(`claim.${stage}.title`)}</strong> {t(`claim.${stage}.text`)}
                    </p>
                    <p className='claim-stages__try'>
                        <strong>{t('examples.try')}</strong> {t(`claim.${stage}.try`)}
                    </p>
                </div>
            </section>

            {!hasClaimForm && source && <p className='claim-notice'>{t('claim.fallback')}</p>}

            <div className='claim-site'>
                <header className='claim-site__bar'>
                    <span className='claim-site__mark'>Acme Mutual</span>
                    <span>Claims · Motor</span>
                </header>
                <div className='claim-site__layout'>
                    <section
                        className='claim-site__form'
                        aria-label={t('examples.insurance-claim.title')}
                    >
                        {source ? (
                            <NewClaimContext value={() => setSession(value => value + 1)}>
                                <ClaimFileTarget value={step >= 3 ? target : null}>
                                    <ClaimForm
                                        key={session}
                                        source={source}
                                        stage={stage}
                                    />
                                </ClaimFileTarget>
                            </NewClaimContext>
                        ) : (
                            <p>{t('examples.no_form')}</p>
                        )}
                    </section>
                    <aside className='claim-site__aside'>
                        <div ref={setTarget} />
                        <div className='claim-site__help'>
                            <h2>{t('claim.help.title')}</h2>
                            <ul>
                                <li>{t('claim.help.policy')}</li>
                                <li>{t('claim.help.plate')}</li>
                                <li>{t('claim.help.photos')}</li>
                            </ul>
                        </div>
                    </aside>
                </div>
            </div>

            <details className='example-code'>
                <summary>{t('examples.view_source')}</summary>
                <div
                    className='claim-code-toolbar'
                    role='group'
                    aria-label={t('claim.code')}
                >
                    {files.map((entry, index) => (
                        <button
                            key={entry}
                            type='button'
                            className='claim-code-chip'
                            aria-pressed={entry === shown}
                            onClick={() => setFile(index)}
                        >
                            {entry.split('/').at(-1)}
                        </button>
                    ))}
                </div>
                <pre>
                    <code>{code[shown]}</code>
                </pre>
            </details>
        </main>
    )
}
