import type { provideFormcentricConfig } from '@formcentric/client/bridges/vue'
import genevaThemeVariables from '@formcentric/client/themes/geneva/_variables.json'
import { createFormSources } from '../../../../demo/runtime/forms'

type FormcentricConfig = Parameters<typeof provideFormcentricConfig>[0]

const resolvedThemeVariables = (genevaThemeVariables || {}) as Record<string, unknown>

export function useFormSources() {
    const config = useRuntimeConfig().public.formcentric

    return createFormSources({
        ...config,
        environment: config.environment === 'headless' ? 'headless' : 'cloud',
    })
}

// Provide shared Formcentric defaults once for the whole app. Individual form mounts
// only supply the per-form values that differ between routes or examples.
export const useFormcentricProviderConfig = (): FormcentricConfig => {
    const { dataUrl } = useRuntimeConfig().public.formcentric

    return {
        ...(dataUrl ? { dataUrl } : {}),
        skipThemeLoad: true,
        skipTemplatesLoad: true,
        themeVariables: resolvedThemeVariables,
        debug: true,
    }
}
