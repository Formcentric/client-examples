import { FormcentricDemoForm } from '../components/FormcentricDemoForm'
import { FormPage } from '@demo/react/page/FormPage'
import { demoFormSources } from '../utils/runtime-config'

export const FormsPage = () => {

    return (
        <FormPage kind='multiple'>

            {demoFormSources.map(source => (
                <FormcentricDemoForm
                    key={source.embedId}
                    source={source}
                />
            ))}
        </FormPage>
    )
}
