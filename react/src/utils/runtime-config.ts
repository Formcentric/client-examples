import type { FormcentricConfigProviderProps } from '@formcentric/client-react'
import genevaThemeVariables from '@formcentric/client/themes/geneva/_variables.json'

// These values are injected from vite.config.ts after reading the shared root config files.
// The browser app only consumes this normalized runtime shape.
export const appRuntimeConfig = {
    environment: __FORMCENTRIC_ENV__,
    cloudDataPath: __FORMCENTRIC_CLOUD_DATA_PATH__,
    formIds: __FORMCENTRIC_FORM_IDS__,
    headlessDataUrl: __FORMCENTRIC_HEADLESS_DATA_URL__,
    headlessFormDefinition: __FORMCENTRIC_HEADLESS_FORM_DEFINITION__,
} as const

type FormcentricConfig = NonNullable<FormcentricConfigProviderProps['value']>

const normalizeUrl = (value: string) => value.trim().replace(/\/+$/, '')

const cloudDataPath = normalizeUrl(appRuntimeConfig.cloudDataPath)
const headlessDataUrl = normalizeUrl(appRuntimeConfig.headlessDataUrl)
const dataUrl = appRuntimeConfig.environment === 'cloud' ? cloudDataPath : headlessDataUrl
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
