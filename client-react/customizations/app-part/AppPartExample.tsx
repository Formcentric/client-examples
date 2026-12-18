import {
    Assembly,
    FormcentricForm,
    useField,
    useSlot,
    type ComponentPropsConfig,
    type FormComponentOverrides,
    type PartProps,
} from '@formcentric/client-react'
import type { DemoFormSource } from '../../../demo/runtime/types'
import './app-part.css'

// 1. Declare the part. The name becomes a typed key in `components.parts` and `componentProps`,
//    and gets its own element slot `fieldBadge.root`. A declaration alone renders nothing.
declare module '@formcentric/client-react' {
    interface PartRegistry {
        fieldBadge: { text: string; tone: 'neutral' | 'success' | 'warning' }
    }
}

// 2. Implement it. `useSlot` applies the configuration of `fieldBadge.root` and the stable class.
function FieldBadge({ text, tone, ...props }: PartProps<'fieldBadge'>) {
    const root = useSlot('fieldBadge.root', props)

    return (
        <span
            {...root}
            data-tone={tone}
        >
            {text}
        </span>
    )
}

// 3. Place it with Assembly.Part. The field decides the data; `null` omits the badge.
function BadgedTextField() {
    const { state, control } = useField()
    const answered = typeof control.value === 'string' && control.value.trim() !== ''

    const badge: PartProps<'fieldBadge'> | null = state.error
        ? { text: 'Check this answer', tone: 'warning' }
        : answered && state.valid
          ? { text: 'Done', tone: 'success' }
          : !state.required
            ? { text: 'Optional', tone: 'neutral' }
            : null

    return (
        <Assembly.Field>
            <Assembly.Part
                name='fieldBadge'
                data={badge}
            />
            <Assembly.Input.Control />
        </Assembly.Field>
    )
}

// Every text-like field type has its own registration key; the input type follows the field type.
const components = {
    parts: { fieldBadge: FieldBadge },
    fields: { inputField: BadgedTextField, emailField: BadgedTextField, phoneField: BadgedTextField },
} satisfies FormComponentOverrides

// The new part is configured like a supplied one, here from the form; a provider works the same way.
const componentProps = {
    'fieldBadge.root': { className: 'demo-field-badge' },
} satisfies ComponentPropsConfig

export const AppPartExample = ({ source }: { source: DemoFormSource }) => (
    <FormcentricForm
        {...source}
        components={components}
        componentProps={componentProps}
    />
)
