import { FormcentricDemoForm } from '../components/FormcentricDemoForm'
import { FormPage } from '@demo/react/page/FormPage'
import { primaryFormSource } from '../utils/runtime-config'

export const SingleFormPage = () => {

    return (
        <FormPage kind='single'>

            {primaryFormSource ? (
                <FormcentricDemoForm source={primaryFormSource} />
            ) : (
                null
            )}
        </FormPage>
    )
}
