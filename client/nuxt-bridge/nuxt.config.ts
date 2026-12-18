import { fileURLToPath } from 'node:url'
import { appBranding, pageHeadLinks } from '../../demo/branding'
import { docsPath } from '../../demo/docs/guides'
import { pageLanguages } from '../../demo/i18n/dictionaries'
import { createDemoRuntimeConfig, loadRuntimeConfigBundle } from '../../demo/runtime/config'

const workspaceRoot = fileURLToPath(new URL('../../', import.meta.url))
const publicDir = fileURLToPath(new URL('../../demo/public', import.meta.url))
// Read the shared root config files once and expose only the normalized values
// this app needs through runtimeConfig.public.
const runtime = loadRuntimeConfigBundle(workspaceRoot)
const { environment, cloudHeadlessPath } = runtime

// In cloud mode the demo proxies the Formcentric endpoint through Nitro so browser
// requests stay same-origin during local development.
const formcentricDevProxy =
    environment === 'cloud'
        ? {
              [cloudHeadlessPath]: {
                  target: `${runtime.cloudOrigin}${cloudHeadlessPath}`,
                  changeOrigin: true,
              },
          }
        : {}

export default defineNuxtConfig({
    alias: {
        '@demo/vue': fileURLToPath(new URL('../../demo/vue', import.meta.url)),
    },
    app: {
        head: {
            link: [...pageHeadLinks],
            title: appBranding.nuxt.title,
        },
    },
    css: [fileURLToPath(new URL('../../demo/css/index.css', import.meta.url))],
    dir: {
        public: publicDir,
    },
    components: [
        {
            path: fileURLToPath(new URL('./app/components', import.meta.url)),
            pathPrefix: false,
        },
    ],
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    runtimeConfig: {
        public: {
            formcentric: createDemoRuntimeConfig(runtime),
        },
    },
    nitro: {
        devProxy: formcentricDevProxy,
        // The finished HTML guides shipped by @formcentric/client, shown in an iframe on /docs.
        publicAssets: [
            {
                baseURL: docsPath,
                dir: fileURLToPath(new URL('./node_modules/@formcentric/client/docs', import.meta.url)),
                maxAge: 0,
            },
        ],
    },
    modules: ['@nuxtjs/i18n'],
    vite: {
        // Nuxt's dependency scan does not reach the client-only form component, so Vite would discover these
        // imports on the first page load, re-bundle them and force a full reload (dropping the navigation and
        // sometimes 404ing a chunk it just deleted). Pre-bundle them at startup instead.
        optimizeDeps: {
            include: ['@formcentric/client/bridges/vue', '@formcentric/client/themes/geneva/script.js'],
        },
        server: {
            fs: {
                allow: [workspaceRoot],
            },
        },
    },

    i18n: {
        defaultLocale: 'en',
        strategy: 'no_prefix', // This removes locale from URLs,
        restructureDir: '../../demo/i18n',
        langDir: 'locales',
        locales: Object.entries(pageLanguages).map(([code, language]) => ({ code, language, file: `${code}.json` })),
    },
})
