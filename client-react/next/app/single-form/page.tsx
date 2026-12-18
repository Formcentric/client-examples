import { FormPage } from '@demo/react/page/FormPage'
import { FormcentricDemoForm } from '../components/FormcentricDemoForm'
import { formSources } from '../utils/runtime-config'

export default function SingleFormPage() {
    const source = formSources[0]

    return (
        <FormPage kind='single'>
            {source ? (
                <FormcentricDemoForm source={source} />
            ) : null}
        </FormPage>
    )
}
