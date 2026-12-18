import {
    FormcentricConfigProvider,
    FormcentricForm,
    type FormcentricConfig,
    type FormcentricFormProps,
} from '@formcentric/client-react'
import type { DemoFormSource } from '../../../demo/runtime/types'
import './layered-config.css'

// Layers, from outer to inner: app provider (main.tsx: server, language) → section provider → props
// on one form. A closer layer overrides only the keys it sets; everything else is inherited.

// Section layer: brand styles and element props for every form in this section.
const sectionConfig = {
    componentProps: {
        // Brand tokens on the form container; the supplied components read --fc-* tokens.
        'form.container': { className: 'demo-brand' },
        'button.primary.root': { className: 'demo-brand-button' },
        'input.input': { autoComplete: 'off' },
    },
} satisfies FormcentricConfig

// Form layer: only the Event form gets these. `className` contributions accumulate, so the
// container keeps `demo-brand` and adds the event accent; the button and input keep the section's props.
const eventOverrides = {
    componentProps: { 'form.container': { className: 'demo-brand-event' } },
} satisfies Pick<FormcentricFormProps, 'componentProps'>

export const LayeredConfigExample = ({ sources }: { sources: readonly DemoFormSource[] }) => {
    // Both configured forms; headless mode has one, so it is shown twice.
    const [contact, event = contact] = sources

    return (
        <FormcentricConfigProvider value={sectionConfig}>
            <div className='example-columns'>
                <figure>
                    <figcaption>
                        <strong>Contact</strong>: section provider only
                    </figcaption>
                    <FormcentricForm {...contact} />
                </figure>

                <figure>
                    <figcaption>
                        <strong>Event</strong>: section provider + own props
                    </figcaption>
                    <FormcentricForm
                        {...event}
                        {...eventOverrides}
                    />
                </figure>
            </div>
        </FormcentricConfigProvider>
    )
}
