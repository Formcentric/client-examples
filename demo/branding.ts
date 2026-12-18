const react = {
    name: 'React',
    logo: '/react-logo.svg',
    docsUrl: 'https://react.dev',
}

export const appBranding = {
    react: { ...react, title: 'Formcentric + React' },
    reactBridge: { ...react, title: 'Formcentric + React Bridge' },
    next: {
        name: 'Next.js',
        logo: '/next-logo.svg',
        docsUrl: 'https://nextjs.org/docs',
        title: 'Formcentric + Next.js',
    },
    nuxt: {
        name: 'Nuxt',
        logo: '/nuxt-logo.svg',
        docsUrl: 'https://nuxt.com/docs',
        title: 'Formcentric + Nuxt',
    },
}

type PageHeadLink = {
    href: string
    rel: 'icon' | 'shortcut icon' | 'preload'
    type?: string
    as?: 'font'
    crossorigin?: 'anonymous'
}

export const pageHeadLinks: readonly PageHeadLink[] = [
    { rel: 'icon', href: '/favicon.ico?v=1', type: 'image/x-icon' },
    { rel: 'shortcut icon', href: '/favicon.ico?v=1' },
    {
        rel: 'preload',
        href: '/fonts/ArchivoExpanded-Medium.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
    },
    {
        rel: 'preload',
        href: '/fonts/Archivo-Regular.woff2',
        as: 'font',
        type: 'font/woff2',
        crossorigin: 'anonymous',
    },
]
