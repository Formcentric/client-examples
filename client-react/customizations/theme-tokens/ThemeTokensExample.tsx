import { FormcentricForm } from '@formcentric/client-react'
import { useState } from 'react'
import type { DemoFormSource } from '../../../demo/runtime/types'
import './theme-tokens.css'

// Theme tokens are CSS custom properties (`--fc-*`) read by the supplied stylesheet.
// Each preset below is a class in theme-tokens.css that sets a handful of tokens.
const themes = ['neutral', 'formcentric', 'ocean', 'night'] as const
type Theme = (typeof themes)[number]

export const ThemeTokensExample = ({ source }: { source: DemoFormSource }) => {
    const [theme, setTheme] = useState<Theme>('formcentric')

    return (
        <>
            <div
                className='demo-theme-toolbar'
                role='group'
                aria-label='Theme'
            >
                {themes.map(name => (
                    <button
                        key={name}
                        type='button'
                        className='demo-theme-chip'
                        aria-pressed={theme === name}
                        onClick={() => setTheme(name)}
                    >
                        {name}
                    </button>
                ))}
            </div>

            {/* className is presentation only: switching themes keeps the current session and answers. */}
            <FormcentricForm
                {...source}
                className={`demo-theme demo-theme-${theme}`}
            />
        </>
    )
}
