import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { appBranding } from '../../demo/branding'
import { loadRuntimeConfigBundle } from '../../demo/runtime/config'
import { createViteConfig } from '../../demo/runtime/vite'
import { examples } from '../customizations/catalog'
import { readExampleSources } from '../customizations/sources'

const workspaceRoot = fileURLToPath(new URL('../..', import.meta.url))
const runtime = loadRuntimeConfigBundle(workspaceRoot)
const shared = createViteConfig(
  workspaceRoot,
  appBranding.react.title,
  fileURLToPath(new URL('../node_modules/@formcentric/client-react', import.meta.url)),
  runtime,
)
const sourceModule = 'virtual:customization-sources'

export default defineConfig({
  ...shared,
  plugins: [
    react(),
    tailwindcss(),
    ...shared.plugins,
    {
      name: 'customization-sources',
      resolveId(id) {
        if (id === sourceModule) return `\0${sourceModule}`
      },
      load(id) {
        if (id !== `\0${sourceModule}`) return
        const sources = Object.fromEntries(examples.map(example => [
          example.slug,
          readExampleSources(workspaceRoot, example, path => this.addWatchFile(path)),
        ]))
        return `export default ${JSON.stringify(sources)}`
      },
    },
  ],
  resolve: {
    ...shared.resolve,
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  define: {
    ...shared.define,
    __FORMCENTRIC_CLAIM_FORM_ID__: JSON.stringify(
        runtime.environment === 'cloud' ? runtime.cloudConfig.fcClaimForm?.id ?? '' : '',
    ),
  },
})
