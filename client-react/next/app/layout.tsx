import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@formcentric/client-react/styles.css'
import '../../../demo/css/index.css'
import { appBranding, pageHeadLinks } from '../../../demo/branding'
import { PageShell } from './PageShell'
import { dataUrl } from './utils/runtime-config'

export const metadata: Metadata = { title: appBranding.next.title }

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang='en'>
            <head>
                {pageHeadLinks.map(({ crossorigin, ...link }) => (
                    <link key={`${link.rel}:${link.href}`} {...link} crossOrigin={crossorigin} />
                ))}
            </head>
            <body><PageShell dataUrl={dataUrl}>{children}</PageShell></body>
        </html>
    )
}
