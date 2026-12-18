import type { ExampleCard, ExampleGroup } from '../../demo/types/customizations'
import type { Stage } from './insurance-claim/ClaimForm'

export const claimStageFiles = {
    default: ['ClaimForm.tsx'],
    brand: ['ClaimForm.tsx', 'claim.css'],
    components: ['components/ClaimChoices.tsx', 'components/DamageMap.tsx', 'components/ClaimNumberField.tsx'],
    file: ['components/ClaimFile.tsx', 'components/ClaimNavigation.tsx'],
    guided: ['components/ClaimNavigation.tsx', 'components/ClaimSummary.tsx', 'components/ClaimConfirmation.tsx'],
} as const satisfies Record<Stage, readonly string[]>

// Levels follow the React guide: easy (embedding, configuration), beginner (styling), advanced
// (composing components), professional (hooks, registries). Journeys combine several.
export const exampleGroups = [
    {
        id: 'configuration',
        examples: [
            { slug: 'embed', level: 'easy', files: ['EmbedExample.tsx'] },
            { slug: 'layered-config', level: 'beginner', files: ['LayeredConfigExample.tsx'] },
        ],
    },
    {
        id: 'styling',
        examples: [
            { slug: 'theme-tokens', level: 'beginner', files: ['ThemeTokensExample.tsx'] },
            { slug: 'component-props', level: 'beginner', files: ['ComponentPropsExample.tsx'] },
            { slug: 'unstyled', level: 'beginner', files: ['UnstyledExample.tsx'] },
        ],
    },
    {
        id: 'composition',
        examples: [
            { slug: 'custom-parts', level: 'advanced', files: ['CustomPartsExample.tsx'] },
            { slug: 'hint-popover', level: 'advanced', files: ['HintPopoverExample.tsx'] },
            { slug: 'field-arrangement', level: 'advanced', files: ['FieldArrangementExample.tsx'] },
            { slug: 'custom-regions', level: 'advanced', files: ['CustomRegionsExample.tsx'] },
        ],
    },
    {
        id: 'professional',
        examples: [
            { slug: 'runtime-handle', level: 'professional', files: ['RuntimeHandleExample.tsx'] },
            { slug: 'custom-field', level: 'professional', files: ['CustomFieldExample.tsx'] },
            { slug: 'app-part', level: 'professional', files: ['AppPartExample.tsx'] },
            { slug: 'material-ui', level: 'professional', files: ['MaterialUiExample.tsx'] },
            { slug: 'shadcn-ui', level: 'professional', files: ['ShadcnExample.tsx'] },
        ],
    },
    {
        id: 'journeys',
        examples: [{ slug: 'insurance-claim', level: 'journey', files: [...new Set(Object.values(claimStageFiles).flat())] }],
    },
] as const satisfies readonly ExampleGroup<ExampleCard & { files: readonly string[] }>[]

export type Example = typeof exampleGroups[number]['examples'][number]

export const examples: readonly Example[] = exampleGroups.flatMap<Example>(group => group.examples)

export const findExample = (slug: string) => examples.find(example => example.slug === slug)
