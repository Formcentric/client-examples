import { resolve } from 'node:path'
import { pageHeadLinks } from '../branding'
import { docsPlugin } from '../docs/serve'
import { createDemoRuntimeConfig, loadRuntimeConfigBundle } from './config'

// `docsPackage` is the installed Formcentric package whose finished HTML guides the app serves.
export function createViteConfig(
    workspaceRoot: string,
    title: string,
    docsPackage: string,
    runtime = loadRuntimeConfigBundle(workspaceRoot),
) {
    const { environment, cloudOrigin, cloudHeadlessPath } = runtime

    return {
        plugins: [
            {
                name: 'integration-page-head',
                transformIndexHtml: () => [
                    { tag: 'title', children: title },
                    ...pageHeadLinks.map(attrs => ({ tag: 'link', attrs })),
                ],
            },
            docsPlugin(docsPackage),
        ],
        publicDir: resolve(workspaceRoot, 'demo/public'),
        resolve: { dedupe: ['react', 'react-dom'] },
        define: { __FORMCENTRIC_RUNTIME__: JSON.stringify(createDemoRuntimeConfig(runtime)) },
        server: {
            fs: { allow: [workspaceRoot] },
            proxy: environment === 'cloud'
                ? { [cloudHeadlessPath]: { target: cloudOrigin, changeOrigin: true } }
                : {},
            // Polling keeps reloads responsive when macOS delays file notifications.
            watch: { usePolling: true, interval: 100 },
        },
    }
}
