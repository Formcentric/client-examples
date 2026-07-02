import type { provideFormcentricConfig } from '@formcentric/client-vue'
import genevaThemeVariables from '@formcentric/client/themes/geneva/_variables.json'

export type AppRuntimeConfig = {
    environment: 'cloud' | 'headless'
    cloudDataPath: string
    formIds: string[]
    headlessDataUrl: string
    headlessFormDefinition: string
}

type FormcentricConfig = Parameters<typeof provideFormcentricConfig>[0]

const normalizeUrl = (value: string | undefined) => value?.trim().replace(/\/+$/, '') || ''
const resolvedThemeVariables = (genevaThemeVariables || {}) as Record<string, unknown>

// The app receives the shared root config data through runtimeConfig.public so page code
// can read a small normalized shape instead of touching the root JSON files directly.
export const useAppRuntimeConfig = (): AppRuntimeConfig => {
    const config = useRuntimeConfig()

    return {
        environment: config.public.formcentricEnvironment === 'headless' ? 'headless' : 'cloud',
        cloudDataPath: normalizeUrl(config.public.formcentricCloudDataPath),
        formIds: config.public.formcentricFormIds ?? [],
        headlessDataUrl: normalizeUrl(config.public.formcentricHeadlessDataUrl),
        headlessFormDefinition: config.public.formcentricHeadlessFormDefinition || '',
    }
}

// Provide shared Formcentric defaults once for the whole app. Individual form mounts
// only supply the per-form values that differ between routes or examples.
export const useFormcentricProviderConfig = (): FormcentricConfig => {
    const appConfig = useAppRuntimeConfig()
    const dataUrl = appConfig.environment === 'cloud' ? appConfig.cloudDataPath : appConfig.headlessDataUrl

    return {
        ...(dataUrl ? { dataUrl } : {}),
        skipThemeLoad: true,
        skipTemplatesLoad: true,
        themeVariables: resolvedThemeVariables,
        debug: true,
    }
}
