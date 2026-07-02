import { fileURLToPath } from 'node:url'
import { loadRuntimeConfigBundle } from '../utils/runtime'

const currentDir = fileURLToPath(new URL('.', import.meta.url))
const workspaceRoot = fileURLToPath(new URL('../', import.meta.url))
const publicDir = fileURLToPath(new URL('../public', import.meta.url))
// Read the shared root config files once and expose only the normalized values
// this app needs through runtimeConfig.public.
const {
    environment: FORMCENTRIC_ENV,
    cloudConfig,
    headlessConfig,
    cloudOrigin,
    cloudHeadlessPath,
} = loadRuntimeConfigBundle(currentDir)

// In cloud mode the demo proxies the Formcentric endpoint through Nitro so browser
// requests stay same-origin during local development.
const formcentricDevProxy =
    FORMCENTRIC_ENV === 'cloud'
        ? {
              [cloudHeadlessPath]: {
                  target: `${cloudOrigin}${cloudHeadlessPath}`,
                  changeOrigin: true,
              },
          }
        : {}

export default defineNuxtConfig({
    app: {
        head: {
            link: [
                {
                    rel: 'icon',
                    href: '/favicon.ico?v=1',
                    type: 'image/x-icon',
                },
                {
                    rel: 'shortcut icon',
                    href: '/favicon.ico?v=1',
                },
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
            ],
            title: 'Formcentric + NUXT',
        },
    },
    css: [fileURLToPath(new URL('../styles/fonts.css', import.meta.url)), fileURLToPath(new URL('../styles/app.css', import.meta.url))],
    dir: {
        public: publicDir,
    },
    components: [
        {
            path: fileURLToPath(new URL('./app/components', import.meta.url)),
            // Keep the `ui/` folder for organization without forcing template names like `UiHeader`.
            pathPrefix: false,
        },
    ],
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    runtimeConfig: {
        public: {
            formcentricEnvironment: FORMCENTRIC_ENV,
            formcentricCloudDataPath: cloudHeadlessPath,
            formcentricFormIds: cloudConfig.fcForms.map((form) => form.id),
            formcentricHeadlessDataUrl: headlessConfig.fcDataUrl,
            formcentricHeadlessFormDefinition: headlessConfig.fcFormDefinition,
        },
    },
    nitro: {
        devProxy: formcentricDevProxy,
    },
    modules: ['@nuxtjs/i18n'],
    vite: {
        server: {
            fs: {
                allow: [workspaceRoot],
            },
        },
    },

    i18n: {
        defaultLocale: 'en',
        strategy: 'no_prefix', // This removes locale from URLs,
        restructureDir: '..',
        langDir: 'i18n/locales',
        locales: [
            { code: 'en', language: 'en-US', file: 'en.json' },
            { code: 'de', language: 'de-DE', file: 'de.json' },
        ],
    },
})
