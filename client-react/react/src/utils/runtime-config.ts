import type { FormcentricConfig } from '@formcentric/client-react'
import type { Locale } from '@demo/react/page/i18n'
import { pageLanguages } from '../../../../demo/i18n/dictionaries'
import { createFormSources } from '../../../../demo/runtime/forms'
import type { DemoFormSource } from '../../../../demo/runtime/types'

// These values are injected from vite.config.ts after reading the shared root config files.
// The browser app only consumes this normalized runtime shape.
const appRuntimeConfig = __FORMCENTRIC_RUNTIME__

const { dataUrl } = appRuntimeConfig

// Shared defaults for every form in the app. Per-form identity (embedId, formDefinition),
// initial values and callbacks stay on each <FormcentricForm>.
export const createFormcentricDefaults = (locale: Locale): FormcentricConfig => ({
    ...(dataUrl ? { dataUrl } : {}),
    language: pageLanguages[locale],
    debug: true,
})

// Forms available to the demo pages, resolved from the shared root config.
export const demoFormSources = createFormSources(appRuntimeConfig)

// Pages that mount a single form use the first configured cloud form or the headless form.
export const primaryFormSource: DemoFormSource | undefined = demoFormSources[0]
