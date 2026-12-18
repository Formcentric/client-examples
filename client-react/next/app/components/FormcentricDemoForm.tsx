'use client'

import { FormcentricForm, type FormcentricFormProps } from '@formcentric/client-react'
import { useI18n } from '@demo/react/page/i18n'
import type { DemoFormSource } from '../../../../demo/runtime/types'

type FormcentricDemoFormProps = Omit<FormcentricFormProps, keyof DemoFormSource> & { source: DemoFormSource }

export function FormcentricDemoForm({ source, ...props }: FormcentricDemoFormProps) {
    const { isLocaleReady } = useI18n()

    return isLocaleReady ? <FormcentricForm {...source} {...props} /> : null
}
