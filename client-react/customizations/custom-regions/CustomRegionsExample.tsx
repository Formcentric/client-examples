import {
    Assembly,
    Footer,
    FormcentricForm,
    useFormSelector,
    type FormComponentProps,
    type ViewProps,
    type FormComponentOverrides,
} from '@formcentric/client-react'
import type { DemoFormSource } from '../../../demo/runtime/types'
import './custom-regions.css'

// Registered components can select other form state with `useFormSelector`. The component
// rerenders only when the selected value changes, so select primitives where possible.

// A header region: the supplied theme has none, so this adds a progress bar above every page.
// Header and footer receive the prepared navigation as a prop; no selector is needed for it.
// `effectiveCurrent` and `effectiveTotal` leave out pages that conditions currently hide.
function ProgressHeader({ navigation }: FormComponentProps<'header'>) {
    const { effectiveCurrent: current, effectiveTotal: total, title } = navigation

    return (
        <div className='demo-progress'>
            <div className='demo-progress-label'>
                <span>{title}</span>
                <span>
                    {current} / {total}
                </span>
            </div>
            <progress
                max={total}
                value={current}
            />
        </div>
    )
}

const hasAnswer = (value: string | readonly string[] | undefined) =>
    Array.isArray(value) ? value.length > 0 : Boolean(value)

// Wrap the supplied footer: render it with its props to keep navigation, add a live answer count.
function FooterWithAnswerCount(props: FormComponentProps<'footer'>) {
    const answered = useFormSelector(({ form }) => Object.values(form.values).filter(hasAnswer).length)

    return (
        <>
            <p className='demo-answer-count'>
                {answered} {answered === 1 ? 'answer' : 'answers'} so far
            </p>
            <Footer {...props} />
        </>
    )
}

// Replace the success view: keep the prepared title and message, then list what was sent.
function SummarySuccessView({ title, message, values }: ViewProps<'success'>) {
    const rows = Object.entries(values ?? {}).filter(([, value]) => value !== '' && value != null)

    return (
        <div className='demo-success'>
            <Assembly.Icon.Check
                className='demo-success-icon'
                aria-hidden
            />
            {title && <h2>{title}</h2>}
            <Assembly.Markdown {...message} />
            {rows.length > 0 && (
                <dl className='demo-success-values'>
                    {rows.map(([name, value]) => (
                        <div key={name}>
                            <dt>{name}</dt>
                            <dd>{Array.isArray(value) ? value.join(', ') : String(value)}</dd>
                        </div>
                    ))}
                </dl>
            )}
        </div>
    )
}

const components = {
    form: { header: ProgressHeader, footer: FooterWithAnswerCount },
    views: { success: SummarySuccessView },
} satisfies FormComponentOverrides

export const CustomRegionsExample = ({ source }: { source: DemoFormSource }) => (
    <FormcentricForm
        {...source}
        components={components}
    />
)
