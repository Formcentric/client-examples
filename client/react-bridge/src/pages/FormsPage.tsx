import { FormcentricDemoForm } from '../components/FormcentricDemoForm'
import { FormPage } from '@demo/react/page/FormPage'
import { formSources } from '../utils/runtime-config'

export const FormsPage = () => {
    return (
        <FormPage kind='multiple'>
            {formSources.map(source => (
                <FormcentricDemoForm key={source.embedId} source={source} />
            ))}
        </FormPage>
    )
}
