import { FormcentricForm } from '@formcentric/client-react'

type FormcentricDemoFormProps = {
    id: string
    formDefinition?: string
    dataUrl?: string
    srcUrl?: string
}

const normalizeUrl = (value?: string) => value?.trim().replace(/\/+$/, '') ?? ''

export const FormcentricDemoForm = ({
    id,
    formDefinition,
    dataUrl = '',
    srcUrl = '',
}: FormcentricDemoFormProps) => {
    const normalizedDataUrl = normalizeUrl(dataUrl)
    const normalizedSrcUrl = normalizeUrl(srcUrl)
    // Keep this component focused on per-form inputs. Shared transport, theme, and
    // other wrapper defaults are provided once at the app root.
    const formConfig = {
        embedId: id,
        ...(formDefinition ? { formDefinition } : {}),
        ...(normalizedDataUrl ? { dataUrl: normalizedDataUrl } : {}),
        ...(normalizedSrcUrl ? { srcUrl: normalizedSrcUrl } : {}),
    }

    return (
        <section>
            <FormcentricForm {...formConfig} />
        </section>
    )
}
