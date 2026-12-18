import { Assembly, FormcentricForm, type FormComponentOverrides } from '@formcentric/client-react'
import { useState } from 'react'
import { useI18n } from '@demo/react/page/i18n'
import type { DemoFormSource } from '../../../demo/runtime/types'
import './field-arrangement.css'

// The form prepares these pieces. This component changes their order and layout.
function GuidedTextarea() {
    return (
        <Assembly.Field.Inner className='demo-arranged-field'>
            <div className='demo-arranged-heading'>
                <div className='demo-arranged-label'>
                    <Assembly.Field.Label />
                    <Assembly.Field.Hint />
                </div>
                <Assembly.Field.Counter />
            </div>
            <Assembly.Field.Image />
            <Assembly.Field.ShortHint />
            <Assembly.Textarea.Control />
            <Assembly.Field.Error />
        </Assembly.Field.Inner>
    )
}

const arranged = {
    fields: {
        textArea: GuidedTextarea,
    },
} satisfies FormComponentOverrides

export function FieldArrangementExample({ source }: { source: DemoFormSource }) {
    const { t } = useI18n()
    const [rearranged, setRearranged] = useState(true)

    return (
        <>
            <label className='demo-arranged-toggle'>
                <input
                    type='checkbox'
                    checked={rearranged}
                    onChange={event => setRearranged(event.currentTarget.checked)}
                />
                {t('examples.field-arrangement.toggle')}
            </label>
            <FormcentricForm
                {...source}
                components={rearranged ? arranged : undefined}
            />
        </>
    )
}
