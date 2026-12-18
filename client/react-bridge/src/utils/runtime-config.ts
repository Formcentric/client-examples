import type { FormcentricConfigProviderProps } from '@formcentric/client/bridges/react'
import genevaThemeVariables from '@formcentric/client/themes/geneva/_variables.json'
import { createFormSources } from '../../../../demo/runtime/forms'

// These values are injected from vite.config.ts after reading the shared root config files.
// The browser app only consumes this normalized runtime shape.
const appRuntimeConfig = __FORMCENTRIC_RUNTIME__

export const formSources = createFormSources(appRuntimeConfig)

type FormcentricConfig = NonNullable<FormcentricConfigProviderProps['value']>

const { dataUrl } = appRuntimeConfig
const resolvedThemeVariables = (genevaThemeVariables ?? {}) as Record<string, unknown>

// Apply shared Formcentric defaults once at the app root so mounted forms only need
// to pass their per-form values such as embedId, formDefinition, or explicit URL overrides.
export const formcentricConfig: FormcentricConfig = {
    ...(dataUrl ? { dataUrl } : {}),
    skipThemeLoad: true,
    skipTemplatesLoad: true,
    themeVariables: resolvedThemeVariables,
    debug: true,
}
