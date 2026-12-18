import type { DemoFormSource, DemoRuntimeConfig } from './types'

export function createFormSources({ environment, formIds, headlessFormDefinition }: DemoRuntimeConfig): DemoFormSource[] {
    if (environment === 'headless') {
        // The client still needs a stable embed ID for the request URL in headless mode.
        return [{ embedId: 'headless-development-form', formDefinition: headlessFormDefinition }]
    }

    return formIds.map(embedId => ({ embedId }))
}
