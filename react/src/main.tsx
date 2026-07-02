import { FormcentricConfigProvider } from '@formcentric/client-react'
import { createRoot } from 'react-dom/client'
import '@formcentric/client/themes/geneva/script.js'
import '@formcentric/client/themes/geneva/styles.css'
import '../../styles/fonts.css'
import '../../styles/app.css'
import { App } from './App'
import { LocaleProvider } from './i18n/LocaleProvider'
import { formcentricConfig } from './utils/runtime-config'

createRoot(document.getElementById('root')!).render(
    <LocaleProvider>
        {/* Provide the shared Formcentric defaults once instead of repeating them on every form. */}
        <FormcentricConfigProvider value={formcentricConfig}>
            <App />
        </FormcentricConfigProvider>
    </LocaleProvider>,
)
