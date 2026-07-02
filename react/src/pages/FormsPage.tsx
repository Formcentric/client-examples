import { FormcentricDemoForm } from '../components/FormcentricDemoForm'
import { useI18n } from '../i18n/useI18n'
import { appRuntimeConfig } from '../utils/runtime-config'

export const FormsPage = () => {
    const { t } = useI18n()
    const isHeadless = appRuntimeConfig.environment === 'headless'
    const formIds = appRuntimeConfig.formIds
    // Headless mode in this demo uses one configured form definition, but the wrapper
    // still expects an embed-style identifier to keep the mounted instance stable.
    const headlessPlaceholderId = 'headless-development-form'

    return (
        <main className='container'>
            <section className='page-header'>
                <h1>{t('forms.title')}</h1>
                <p>{t('forms.description')}</p>
            </section>

            <section>
                {isHeadless ? (
                    <div className='form-card'>
                        <FormcentricDemoForm
                            id={headlessPlaceholderId}
                            formDefinition={appRuntimeConfig.headlessFormDefinition}
                        />
                    </div>
                ) : (
                    formIds.map(formId => (
                        <div
                            className='form-card'
                            key={formId}
                        >
                            <FormcentricDemoForm id={formId} />
                        </div>
                    ))
                )}
            </section>
        </main>
    )
}
