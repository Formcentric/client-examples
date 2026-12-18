import { Assembly, NumberField, useField, type FieldProps } from '@formcentric/client-react'
import { hasAuthoredClass } from '../authored'

const MAX_FIGURES = 9

// A number field marked `claim-people` becomes a stepper with one figure per person. The value still
// lives in the supplied input, so typing, validation and the submitted number stay with the form.
export function ClaimNumberField(props: FieldProps) {
    if (!hasAuthoredClass(props.element, 'claim-people')) return <NumberField />

    return <PeopleStepper />
}

function PeopleStepper() {
    const field = useField()
    const count = Number(field.element.value)
    const valid = Number.isInteger(count) && count >= 0
    const locked = field.state.disabled || field.state.readonly
    const figures = valid ? Math.min(count, MAX_FIGURES) : 0

    return (
        <Assembly.Field>
            <div
                {...field.group}
                className='claim-people__stepper'
            >
                <Assembly.Button.Subtle
                    type='button'
                    aria-label='One person fewer'
                    disabled={locked || !valid || count <= 0}
                    onClick={() => field.onValueChange(String(count - 1))}
                >
                    −
                </Assembly.Button.Subtle>
                <Assembly.Input.Control />
                <Assembly.Button.Subtle
                    type='button'
                    aria-label='One person more'
                    disabled={locked || !valid}
                    onClick={() => field.onValueChange(String(count + 1))}
                >
                    +
                </Assembly.Button.Subtle>
                <span
                    className='claim-people__figures'
                    aria-hidden='true'
                >
                    {Array.from({ length: figures }, (_, index) => (
                        <svg
                            key={index}
                            viewBox='0 0 16 20'
                        >
                            <circle
                                cx='8'
                                cy='5'
                                r='4'
                            />
                            <path d='M1 19c0-4.4 3.1-7 7-7s7 2.6 7 7z' />
                        </svg>
                    ))}
                </span>
            </div>
        </Assembly.Field>
    )
}
