import { createContext, useContext } from 'react'
import { createPortal } from 'react-dom'
import { Markdown, useFormSelector, type FormSnapshot } from '@formcentric/client-react'
import { damageMapClass, hasAuthoredClass } from '../authored'
import { DamageVehicle } from './DamageMap'

// Where the live claim file appears. The page around the form provides the element; the form's
// header renders into it, so the file sits next to the form but reads the same session.
export const ClaimFileTarget = createContext<HTMLElement | null>(null)

type Node = { name?: string; type?: string; children?: readonly Node[] }

// Every named field of a page in authored order, including fields inside field sets and layouts.
const fieldNames = (nodes: readonly Node[] = []): string[] =>
    nodes.flatMap(node => [
        ...(node.name && node.type !== 'option' ? [node.name] : []),
        ...fieldNames(node.children),
    ])

const answerOf = ({ form, query }: FormSnapshot, name: string) => {
    const value = form.values[name]
    const answers = (Array.isArray(value) ? value : [value]).filter(answer => !!answer)
    const element = query.getElementByName(name)
    if (!element?.label || !answers.length) return null
    const state = query.getFieldState(element.id)
    if (state?.hidden || state?.visible === false) return null
    // Choices store option values; the file shows the authored option labels.
    const options = query.getOptions(element.id)
    const text = answers.map(answer => options.find(({ option }) => option.value === answer)?.option.label ?? answer)
    return {
        name,
        label: element.label,
        text: text.join(', '),
        damageValues: options.length > 0 && hasAuthoredClass(element, damageMapClass) ? answers : undefined,
    }
}

// The claim as entered so far, grouped by page. Labels and order come from the form definition, so a
// new field the author adds appears here without a code change.
export function ClaimFile() {
    const target = useContext(ClaimFileTarget)
    const file = useFormSelector(snapshot => {
        const { form } = snapshot
        if (!form.definition) return null

        const sections = form.definition.pages.map((page, index) => ({
            title: String(page.properties.label ?? `Page ${index + 1}`),
            rows: fieldNames(page.elements).flatMap(name => answerOf(snapshot, name) ?? []),
        }))
        return { sections, current: form.navigation.current }
    })
    if (!target || !file) return null

    const { sections, current } = file

    return createPortal(
        <section
            className='claim-file claim-brand'
            aria-label='Your claim so far'
            data-empty={sections.every(section => !section.rows.length) || undefined}
        >
            <header className='claim-file__header'>
                <span>Claim file</span>
                <span className='claim-file__live'>Live</span>
            </header>
            {sections.map(
                (section, index) =>
                    (section.rows.length > 0 || index === current - 1) && (
                        <div
                            key={section.title}
                            className='claim-file__section'
                            data-current={index === current - 1 || undefined}
                        >
                            <h3>{section.title}</h3>
                            {section.rows.length === 0 ? (
                                <p className='claim-file__empty'>Nothing entered yet.</p>
                            ) : (
                                <dl>
                                    {section.rows.map(row => (
                                        <div key={row.name}>
                                            <dt>
                                                <Markdown
                                                    markdown={row.label}
                                                    inline
                                                    limitedSyntax
                                                />
                                            </dt>
                                            <dd className={row.damageValues ? 'claim-file__damage' : undefined}>
                                                {row.damageValues && <DamageVehicle selectedValues={row.damageValues} />}
                                                <Markdown
                                                    markdown={row.text}
                                                    inline
                                                    limitedSyntax
                                                />
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            )}
                        </div>
                    ),
            )}
        </section>,
        target,
    )
}
