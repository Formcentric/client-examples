import { FormcentricForm } from '@formcentric/client-react'
import { useState } from 'react'
import type { DemoFormSource } from '../../../demo/runtime/types'
import './unstyled.css'

// `unstyled` drops the supplied visual classes but keeps functional ones (layout, hidden fields,
// screen-reader text) and the stable `fc-*` element classes. unstyled.css styles those stable
// classes under `.demo-plain` to give the form a completely different look.
export const UnstyledExample = ({ source }: { source: DemoFormSource }) => {
    const [unstyled, setUnstyled] = useState(true)

    return (
        <>
            <label className='demo-unstyled-toggle'>
                <input
                    type='checkbox'
                    checked={unstyled}
                    onChange={event => setUnstyled(event.currentTarget.checked)}
                />
                unstyled + own stylesheet
            </label>

            {/* Toggling `unstyled` updates the presentation without restarting the form. */}
            <FormcentricForm
                {...source}
                className={unstyled ? 'demo-plain' : undefined}
                unstyled={unstyled}
            />
        </>
    )
}
