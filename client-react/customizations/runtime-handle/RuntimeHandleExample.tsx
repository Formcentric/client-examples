import { FormcentricForm, type FormcentricEvent, type FormHandle } from '@formcentric/client-react'
import { useEffect, useState } from 'react'
import type { DemoFormSource } from '../../../demo/runtime/types'
import './runtime-handle.css'

type FormSummary = {
    page: number
    pages: number
    view: string
    errors: number
    answers: Record<string, string | readonly string[]>
}

// Outside the form, `onReady` hands over the session's FormHandle. Subscribe to it and read
// the snapshot in the listener; the listener may run several times per action, so compare.
const useFormSummary = (handle: FormHandle | null) => {
    const [summary, setSummary] = useState<FormSummary | null>(null)

    useEffect(() => {
        if (!handle) return

        const read = () => {
            const { form } = handle.getSnapshot()
            const next: FormSummary = {
                page: form.navigation.effectiveCurrent,
                pages: form.navigation.effectiveTotal,
                view: form.view.kind,
                errors: Object.values(form.validation.errors.fieldErrors).filter(Boolean).length,
                // Only answered fields, so the panel shows what changed.
                answers: Object.fromEntries(
                    Object.entries(form.values).filter(([, value]) =>
                        Array.isArray(value) ? value.length > 0 : Boolean(value),
                    ),
                ),
            }
            setSummary(previous => (JSON.stringify(previous) === JSON.stringify(next) ? previous : next))
        }

        read()
        return handle.subscribe(read)
    }, [handle])

    return summary
}

export const RuntimeHandleExample = ({ source }: { source: DemoFormSource }) => {
    const [session, setSession] = useState(0)
    const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
    const [handle, setHandle] = useState<FormHandle | null>(null)
    const [events, setEvents] = useState<string[]>([])
    const summary = useFormSummary(handle)
    const multiPage = handle !== null && summary !== null && summary.pages > 1

    // A new React key mounts a fresh form. Reset everything the app derived from the old session:
    // its handle no longer delivers data.
    const restart = () => {
        setSession(value => value + 1)
        setStatus('loading')
        setHandle(null)
        setEvents([])
    }

    const logEvent = (event: FormcentricEvent) =>
        setEvents(previous =>
            [`${new Date().toLocaleTimeString([], { hour12: false })}  ${event.eventType}`, ...previous].slice(0, 12),
        )

    return (
        <div className='example-split'>
            <div aria-busy={status === 'loading'}>
                {status === 'loading' && <div className='demo-skeleton'>Loading form…</div>}
                {status === 'error' && <p className='demo-error'>The form could not be initialized.</p>}
                <FormcentricForm
                    key={session}
                    {...source}
                    onReady={formHandle => {
                        setHandle(formHandle)
                        setStatus('ready')
                    }}
                    onError={error => {
                        setStatus('error')
                        console.error(error)
                    }}
                    onEvent={logEvent}
                />
            </div>

            <aside className='example-panel'>
                <h3>Controls outside the form</h3>
                <div className='demo-runtime-toolbar'>
                    {/* Page navigation only exists in multi-page forms. */}
                    {multiPage && (
                        <>
                            <button
                                type='button'
                                className='demo-runtime-chip'
                                disabled={summary.page <= 1}
                                onClick={() => handle?.send({ type: 'navigation.back' })}
                            >
                                Back
                            </button>
                            <button
                                type='button'
                                className='demo-runtime-chip'
                                disabled={summary.page >= summary.pages}
                                onClick={() => handle?.send({ type: 'navigation.next' })}
                            >
                                Next
                            </button>
                        </>
                    )}
                    <button
                        type='button'
                        className='demo-runtime-chip'
                        disabled={!handle}
                        onClick={() => handle?.send({ type: 'submission.start' })}
                    >
                        Submit
                    </button>
                    <button
                        type='button'
                        className='demo-runtime-chip'
                        onClick={restart}
                    >
                        Restart (new key)
                    </button>
                </div>

                <h3>Snapshot</h3>
                {summary ? (
                    <dl className='example-facts'>
                        <dt>Status</dt>
                        <dd>{status}</dd>
                        <dt>Page</dt>
                        <dd>
                            {summary.page} / {summary.pages}
                        </dd>
                        <dt>View</dt>
                        <dd>{summary.view}</dd>
                        <dt>Field errors</dt>
                        <dd>{summary.errors}</dd>
                    </dl>
                ) : (
                    <p>Waiting for onReady…</p>
                )}
                <pre className='example-json'>{JSON.stringify(summary?.answers ?? {}, null, 2)}</pre>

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
