import { FormcentricForm } from '@formcentric/client-react'
import { useState } from 'react'
import type { DemoFormSource } from '../../../demo/runtime/types'

// The plainest integration. The app imports '@formcentric/client-react/styles.css' once and wraps
// itself in a FormcentricConfigProvider with the shared settings (main.tsx: server, language, debug).
// A form then only needs its identity; everything below the identity is optional.

export const EmbedExample = ({ source }: { source: DemoFormSource }) => {
    const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
    const [events, setEvents] = useState<string[]>([])

    return (
        <div className='example-split'>
            {/* Your own placeholder until the form is ready; the package ships none. */}
            <div aria-busy={status === 'loading'}>
                {status === 'loading' && <div className='demo-skeleton'>Loading form…</div>}
                {status === 'error' && <p className='demo-error'>The form could not be loaded.</p>}
                <FormcentricForm
                    {...source}
                    onReady={() => setStatus('ready')}
                    onError={error => {
                        setStatus('error')
                        console.error(error)
                    }}
                    onEvent={event => setEvents(previous => [event.eventType, ...previous].slice(0, 10))}
                />
            </div>

            <aside className='example-panel'>
                <h3>Status</h3>
                <p>{status}</p>
                <h3>onEvent</h3>
                <ol className='example-log'>
                    {events.map((line, index) => (
                        <li key={`${index}-${line}`}>{line}</li>
                    ))}
                </ol>
            </aside>
        </div>
    )
}
