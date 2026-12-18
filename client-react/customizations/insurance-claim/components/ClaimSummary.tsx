import { Assembly, useField, useFormHandle, useFormSelector, type FieldProps } from '@formcentric/client-react'

// A review section with a way back: the summary knows which page its answers came from, so
// "Change" opens that page through the form handle. The list itself is the supplied one.
export function ClaimSummary({ element }: FieldProps) {
    const handle = useFormHandle()
    const summary = useField()
    const pages = useFormSelector(({ form }) => form.navigation.pages)
    const source = summary.list.entries[0]?.pageIndex
    const reachable = source !== undefined && !pages[source]?.disabled

    return (
        <section
            className='claim-summary'
            aria-label={element.label}
        >
            <div className='claim-summary__heading'>
                <Assembly.Field.Label
                    as='div'
                    validation={false}
                />
                {reachable && (
                    <button
                        type='button'
                        className='claim-summary__change'
                        aria-label={`Change ${element.label}`}
                        onClick={() => handle.send({ type: 'navigation.goto', page: source })}
                    >
                        Change
                    </button>
                )}
            </div>
            <Assembly.Summary.List />
        </section>
    )
}
