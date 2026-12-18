// Each Formcentric package ships its guides as finished HTML pages in `docs/<lang>/`. Every app serves
// its own package's folder under this path and shows a guide in an iframe on its `/docs` route.
export const docsPath = '/formcentric-docs'

const guides = {
    react: '06-client-react',
    'react-bridge': '04-client-react-bridge',
    'vue-bridge': '05-client-vue-bridge',
    sdk: '03-client-sdk',
    general: '01-general',
    browser: '02-client',
    angular: '07-client-angular',
} as const

export type DocsGuide = keyof typeof guides

// `/docs` opens the app's own guide and `/docs/<guide>` another one; an unknown guide has no page.
export const docsSource = (locale: 'en' | 'de', slug: string | undefined, fallback: DocsGuide) => {
    const guide = slug || fallback
    return Object.hasOwn(guides, guide) ? `${docsPath}/${locale}/${guides[guide as DocsGuide]}.html` : undefined
}
