import { FormcentricDemoForm } from '../components/FormcentricDemoForm'
import { useI18n } from '../i18n/useI18n'
import { appRuntimeConfig } from '../utils/runtime-config'

export const SingleFormPage = () => {
    const { t } = useI18n()
    const isHeadless = appRuntimeConfig.environment === 'headless'
    const firstCloudFormId = appRuntimeConfig.formIds[0]
    // Headless mode in this demo uses one configured form definition, but the wrapper
    // still expects an embed-style identifier to keep the mounted instance stable.
    const headlessPlaceholderId = 'headless-development-form'

    return (
        <main className='container'>
            <section className='page-header'>
                <h1>{t('single_form.title')}</h1>
                <p>{t('single_form.description')}</p>
            </section>

            <section>
                {isHeadless ? (
                    <div className='form-card'>
                        <FormcentricDemoForm
                            id={headlessPlaceholderId}
                            formDefinition={appRuntimeConfig.headlessFormDefinition}
                        />
                    </div>
                ) : firstCloudFormId ? (
                    <div className='form-card'>
                        <FormcentricDemoForm id={firstCloudFormId} />
                    </div>
                ) : (
                    <p>{t('single_form.no_cloud_forms')}</p>
                )}
            </section>
        </main>
    )
}
