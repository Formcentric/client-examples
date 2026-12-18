import { useMemo } from 'react'
import { FormcentricForm, type FormComponentOverrides } from '@formcentric/client-react'
import type { DemoFormSource } from '../../../demo/runtime/types'
import { ClaimChoices } from './components/ClaimChoices'
import { ClaimConfirmation } from './components/ClaimConfirmation'
import { ClaimFooter, ClaimProgress, ClaimSteps } from './components/ClaimNavigation'
import { ClaimNumberField } from './components/ClaimNumberField'
import { ClaimSummary } from './components/ClaimSummary'
import './claim.css'

export const stages = ['default', 'brand', 'components', 'file', 'guided'] as const
export type Stage = (typeof stages)[number]

// A website registers everything at once. The example adds one layer per stage to show what each
// changes; className and components are presentation, so the session and its answers survive.
export function ClaimForm({ source, stage }: { source: DemoFormSource; stage: Stage }) {
    const step = stages.indexOf(stage)

    const components = useMemo(
        () =>
            ({
                ...(step >= 2 && {
                    parts: { 'selection.control': ClaimChoices },
                    fields: { numberField: ClaimNumberField, ...(step >= 4 && { summary: ClaimSummary }) },
                }),
                ...(step >= 3 && {
                    form: { header: step >= 4 ? ClaimSteps : ClaimProgress, ...(step >= 4 && { footer: ClaimFooter }) },
                }),
                ...(step >= 4 && { views: { success: ClaimConfirmation, redirect: ClaimConfirmation } }),
            }) satisfies FormComponentOverrides,
        [step],
    )

    return (
        <FormcentricForm
            {...source}
            // `claim-brand` sets the theme tokens; `claim-authored` adds the styles for authored classes.
            className={[step >= 1 && 'claim-brand', step >= 2 && 'claim-authored'].filter(Boolean).join(' ') || undefined}
            components={components}
        />
    )
}
