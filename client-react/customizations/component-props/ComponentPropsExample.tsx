import { FormcentricForm, type ComponentPropsConfig } from '@formcentric/client-react'
import type { DemoFormSource } from '../../../demo/runtime/types'
import './component-props.css'

// One class for every text-like control, so inputs, textareas, date fields and comboboxes match.
const textControl = { className: 'demo-control' }

// `componentProps` configures props of registered components ("input.input") and attributes of
// the DOM elements they render ("input.input.root"). Callbacks receive the owner's props, such as
// the field's `element` and `state`, so one entry can react to validation or field type.
// Define the map outside render so its identity stays stable.
const componentProps = {
    'field.root': ({ state }) => state.focused && { className: 'demo-field-active' },
    'input.input': { autoComplete: 'off' },
    'input.input.root': textControl,
    'textarea.input.root': textControl,
    'dateField.input.root': textControl,
    'comboBox.trigger.root': textControl,
    'button.primary': { className: 'demo-button-primary' },
} satisfies ComponentPropsConfig

export const ComponentPropsExample = ({ source }: { source: DemoFormSource }) => (
    <FormcentricForm
        {...source}
        className='demo-component-props'
        componentProps={componentProps}
    />
)
