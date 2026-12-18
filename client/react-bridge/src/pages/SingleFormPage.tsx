import { FormcentricDemoForm } from '../components/FormcentricDemoForm'
import { FormPage } from '@demo/react/page/FormPage'
import { formSources } from '../utils/runtime-config'

export const SingleFormPage = () => {
    const source = formSources[0]

    return (
        <FormPage kind='single'>
            {source ? (
                <FormcentricDemoForm source={source} />
            ) : null}
        </FormPage>
    )
}
