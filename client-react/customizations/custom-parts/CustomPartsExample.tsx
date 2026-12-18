import {
    Assembly,
    FormcentricForm,
    Input,
    type IconProps,
    type PartProps,
    type FormComponentOverrides,
} from '@formcentric/client-react'
import type { DemoFormSource } from '../../../demo/runtime/types'
import './custom-parts.css'

// 1. Wrap a supplied part: forward the received props so value, events and a11y stay wired.
function LabeledInput(props: PartProps<'input.input'>) {
    return (
        <div className='demo-input-wrap'>
            <Input {...props} />
        </div>
    )
}

// 2. Re-arrange a control from supplied pieces: radio buttons and checkboxes as cards.
//    OptionLabel already renders a <label for=…>, so the card itself must not be a label.
function SelectionCards() {
    return (
        <div className='demo-selection-cards'>
            <Assembly.Selection.Options>
                {() => (
                    <div className='demo-selection-card'>
                        <Assembly.Selection.OptionInput />
                        <Assembly.Selection.OptionLabel />
                    </div>
                )}
            </Assembly.Selection.Options>
        </div>
    )
}

// 3. Replace an icon: spread IconProps on the root <svg> so size, class and a11y still apply.
function WarningIcon(props: IconProps) {
    return (
        <svg
            viewBox='0 0 16 16'
            {...props}
        >
            <circle
                cx='8'
                cy='8'
                r='7'
                fill='currentColor'
            />
            <rect
                x='7.1'
                y='3.5'
                width='1.8'
                height='5.5'
                rx='0.9'
                fill='#fff'
            />
            <circle
                cx='8'
                cy='11.6'
                r='1'
                fill='#fff'
            />
        </svg>
    )
}

// Registrations merge with the supplied components: everything not listed keeps its default.
const components = {
    parts: {
        'input.input': LabeledInput,
        'selection.control': SelectionCards,
    },
    icons: { warning: WarningIcon },
} satisfies FormComponentOverrides

export const CustomPartsExample = ({ source }: { source: DemoFormSource }) => (
    <FormcentricForm
        {...source}
        className='demo-custom-parts'
        components={components}
    />
)
