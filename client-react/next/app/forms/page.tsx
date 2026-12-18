import { FormPage } from '@demo/react/page/FormPage'
import { FormcentricDemoForm } from '../components/FormcentricDemoForm'
import { formSources } from '../utils/runtime-config'

export default function FormsPage() {
    return (
        <FormPage kind='multiple'>
            {formSources.map(source => (
                <FormcentricDemoForm key={source.embedId} source={source} />
            ))}
        </FormPage>
    )
}
