'use client'

import { lazy, type ComponentType } from 'react'
import { ExamplePage } from '@demo/react/page/ExamplePage'
import { useI18n } from '@demo/react/page/i18n'
import type { DemoFormSource } from '../../demo/runtime/types'
import type { Example } from './catalog'
import { AppPartExample } from './app-part/AppPartExample'
import { ComponentPropsExample } from './component-props/ComponentPropsExample'
import { CustomFieldExample } from './custom-field/CustomFieldExample'
import { CustomPartsExample } from './custom-parts/CustomPartsExample'
import { CustomRegionsExample } from './custom-regions/CustomRegionsExample'
import { EmbedExample } from './embed/EmbedExample'
import { FieldArrangementExample } from './field-arrangement/FieldArrangementExample'
import { HintPopoverExample } from './hint-popover/HintPopoverExample'
import { ClaimPage } from './insurance-claim/ClaimPage'
import { LayeredConfigExample } from './layered-config/LayeredConfigExample'
import { MaterialUiExample } from './material-ui/MaterialUiExample'
import { RuntimeHandleExample } from './runtime-handle/RuntimeHandleExample'
import { ThemeTokensExample } from './theme-tokens/ThemeTokensExample'
import { UnstyledExample } from './unstyled/UnstyledExample'

const ShadcnExample = lazy(() => import('./shadcn-ui/ShadcnExample'))

const formExamples: Record<Exclude<Example['slug'], 'insurance-claim'>, ComponentType<{
    source: DemoFormSource
    sources: readonly DemoFormSource[]
}>> = {
    'app-part': AppPartExample,
    'component-props': ComponentPropsExample,
    'custom-field': CustomFieldExample,
    'custom-parts': CustomPartsExample,
    'custom-regions': CustomRegionsExample,
    embed: EmbedExample,
    'field-arrangement': FieldArrangementExample,
    'hint-popover': HintPopoverExample,
    'layered-config': LayeredConfigExample,
    'material-ui': MaterialUiExample,
    'runtime-handle': RuntimeHandleExample,
    'shadcn-ui': ShadcnExample,
    'theme-tokens': ThemeTokensExample,
    unstyled: UnstyledExample,
}

export function CustomizationExample({ example, code, sources, claimId }: {
    example: Example
    code: Record<string, string>
    sources: readonly DemoFormSource[]
    claimId?: string
}) {
    const { isLocaleReady } = useI18n()
    const { slug, files } = example
    const primary = sources[0]
    const claimSource = claimId ? { embedId: claimId } : primary

    if (slug === 'insurance-claim') {
        return isLocaleReady ? <ClaimPage source={claimSource} hasClaimForm={Boolean(claimId)} code={code} /> : null
    }

    const Component = formExamples[slug]
    // These examples need the claim form's textarea guidance and hints.
    const source = slug === 'field-arrangement' || slug === 'hint-popover' ? claimSource : primary

    return (
        <ExamplePage slug={slug} code={code[files[0]]}>
            {source ? (isLocaleReady ? <Component source={source} sources={sources} /> : <></>) : null}
        </ExamplePage>
    )
}
