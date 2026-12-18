import { FormcentricConfigProvider } from '@formcentric/client/bridges/react'
import { createRoot } from 'react-dom/client'
import '@formcentric/client/themes/geneva/script.js'
import '@formcentric/client/themes/geneva/styles.css'
import '../../../demo/css/index.css'
import { LocaleProvider, readBrowserLocale } from '@demo/react/page/i18n'
import { App } from './App'
import { pageDictionaries } from '../../../demo/i18n/dictionaries'
import { formcentricConfig } from './utils/runtime-config'

createRoot(document.getElementById('root')!).render(
    <LocaleProvider dictionaries={pageDictionaries} initialLocale={readBrowserLocale()}>
        {/* Provide the shared Formcentric defaults once instead of repeating them on every form. */}
        <FormcentricConfigProvider value={formcentricConfig}>
            <App />
        </FormcentricConfigProvider>
    </LocaleProvider>,
)
