import { FormcentricForm } from '@formcentric/client/bridges/react'
import type { DemoFormSource } from '../../../../demo/runtime/types'

type FormcentricDemoFormProps = {
    source: DemoFormSource
    dataUrl?: string
    srcUrl?: string
}

const normalizeUrl = (value?: string) => value?.trim().replace(/\/+$/, '') ?? ''

export const FormcentricDemoForm = ({
    source,
    dataUrl = '',
    srcUrl = '',
}: FormcentricDemoFormProps) => {
    const normalizedDataUrl = normalizeUrl(dataUrl)
    const normalizedSrcUrl = normalizeUrl(srcUrl)
    // Keep this component focused on per-form inputs. Shared transport, theme, and
    // other wrapper defaults are provided once at the app root.
    const formConfig = {
        embedId: source.embedId,
        ...(source.formDefinition ? { formDefinition: source.formDefinition } : {}),
        ...(normalizedDataUrl ? { dataUrl: normalizedDataUrl } : {}),
        ...(normalizedSrcUrl ? { srcUrl: normalizedSrcUrl } : {}),
    }

    return (
        <section>
            <FormcentricForm {...formConfig} />
        </section>
    )
}
