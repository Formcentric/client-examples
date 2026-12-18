import {
    Assembly,
    FormcentricForm,
    useField,
    useFormSelector,
    type FormComponentOverrides,
} from '@formcentric/client-react'
import { useRef, type KeyboardEvent } from 'react'
import type { DemoFormSource } from '../../../demo/runtime/types'
import './custom-field.css'

// A field with its own behavior: radio groups become a segmented control. Instead of placing the
// supplied control, the field reads the prepared contract from `useField()` and renders its own
// buttons. The form stays the only store for the value, validation and focus.
function SegmentedRadioGroup() {
    const { element, control } = useField()
    const { inputRef, value, onValueChange, disabled, readOnly } = control
    const groupRef = useRef<HTMLDivElement>(null)

    // Options come from the form state; each has an authored label and a value.
    const options = useFormSelector(({ query }) => query.getOptions(element.id).map(({ option }) => option))
    const values = options.map(option => (typeof option.value === 'string' ? option.value : option.id))

    // Selection fields store a list of values, also for a single choice.
    const selected = Array.isArray(value) ? value[0] : undefined
    const current = Math.max(0, values.indexOf(selected ?? ''))
    const locked = disabled || readOnly

    const choose = (index: number) => {
        if (locked) return
        onValueChange([values[index]])
        groupRef.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[index]?.focus()
    }

    // Arrow keys move the selection, as in a native radio group.
    const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
        if (!step || !values.length) return
        event.preventDefault()
        choose((current + step + values.length) % values.length)
    }

    return (
        // Assembly.Field keeps the prepared label, hint, image and feedback around the control.
        // For a radio group the field root itself is the group: the runtime renders it as a fieldset
        // with role="radiogroup", the control ID, the legend, the invalid state and focus reporting.
        // The buttons inside therefore need no group ID, ARIA relations or focus handlers of their own.
        <Assembly.Field>
            <div
                ref={groupRef}
                className='demo-segmented'
                onKeyDown={onKeyDown}
            >
                {options.map((option, index) => {
                    const checked = values[index] === selected
                    return (
                        <button
                            key={option.id}
                            type='button'
                            role='radio'
                            aria-checked={checked}
                            // One tab stop: the selected option, or the first one.
                            tabIndex={index === current ? 0 : -1}
                            // The form focuses this element, for example on a validation error.
                            ref={index === current ? inputRef : undefined}
                            disabled={disabled}
                            className='demo-segment'
                            onClick={() => choose(index)}
                        >
                            <Assembly.Markdown
                                markdown={option.label}
                                inline
                                limitedSyntax
                            />
                        </button>
                    )
                })}
            </div>
        </Assembly.Field>
    )
}

const components = {
    fields: { radioGroup: SegmentedRadioGroup },
} satisfies FormComponentOverrides

export const CustomFieldExample = ({ source }: { source: DemoFormSource }) => (
    <FormcentricForm
        {...source}
        components={components}
    />
)
