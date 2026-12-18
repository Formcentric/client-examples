import { FormcentricConfigProvider } from '@formcentric/client-react'
import { useMemo } from 'react'
import { createRoot } from 'react-dom/client'
// The native client renders React components; its stylesheet replaces the browser-client theme
// assets (script.js, styles.css, _variables.json) that the bridge apps load.
import '@formcentric/client-react/styles.css'
import '../../../demo/css/index.css'
import { LocaleProvider, readBrowserLocale, useI18n } from '@demo/react/page/i18n'
import { pageDictionaries } from '../../../demo/i18n/dictionaries'
import { App } from './App'
import { replaceLegacyLocation } from './utils/routes'
import { createFormcentricDefaults } from './utils/runtime-config'

function DemoApp() {
    const { locale } = useI18n()
    const defaults = useMemo(() => createFormcentricDefaults(locale), [locale])

    return (
        <FormcentricConfigProvider value={defaults}>
            <App />
        </FormcentricConfigProvider>
    )
}

replaceLegacyLocation()
createRoot(document.getElementById('root')!).render(
    <LocaleProvider dictionaries={pageDictionaries} initialLocale={readBrowserLocale()}>
        <DemoApp />
    </LocaleProvider>,
)
