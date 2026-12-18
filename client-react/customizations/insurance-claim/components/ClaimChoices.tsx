import { Assembly, SelectionControl, type PartProps } from '@formcentric/client-react'
import { damageMapClass, hasAuthoredClass } from '../authored'
import { DamageMap } from './DamageMap'

// One registration for every radio and checkbox group. The authored class decides the markup; any
// other group keeps the supplied control.
export function ClaimChoices(props: PartProps<'selection.control'>) {
    if (hasAuthoredClass(props.element, damageMapClass)) return <DamageMap {...props} />

    if (!hasAuthoredClass(props.element, 'claim-cards')) return <SelectionControl {...props} />

    // Each card goes straight into the supplied option grid, so the author's column class
    // (fc-fieldset--col-3) still decides how many cards share a row.
    return (
        <Assembly.Selection.Options>
            {() => (
                <div className='claim-card'>
                    <Assembly.Selection.OptionInput />
                    <Assembly.Selection.OptionLabel />
                </div>
            )}
        </Assembly.Selection.Options>
    )
}
