import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { loadRuntimeConfigBundle } from '../utils/runtime'

const currentDir = fileURLToPath(new URL('.', import.meta.url))
const workspaceRoot = fileURLToPath(new URL('../', import.meta.url))
const publicDir = fileURLToPath(new URL('../public', import.meta.url))
// Read the shared root config files once at build time and inject only the values
// this app needs at runtime.
const {
  environment: env,
  cloudConfig,
  headlessConfig,
  cloudOrigin,
  cloudHeadlessPath,
} = loadRuntimeConfigBundle(currentDir)

const formIds = cloudConfig.fcForms.map((form) => form.id)
const headlessDataUrl = headlessConfig.fcDataUrl
const headlessFormDefinition = headlessConfig.fcFormDefinition

// In cloud mode the demo proxies the Formcentric endpoint through Vite so browser
// requests stay same-origin during local development.
const proxy =
  env === 'cloud'
    ? {
        [cloudHeadlessPath]: {
          target: cloudOrigin,
          changeOrigin: true,
        },
      }
    : {}

export default defineConfig({
  plugins: [react()],
  publicDir,
  define: {
    __FORMCENTRIC_ENV__: JSON.stringify(env),
    __FORMCENTRIC_CLOUD_DATA_PATH__: JSON.stringify(cloudHeadlessPath),
    __FORMCENTRIC_FORM_IDS__: JSON.stringify(formIds),
    __FORMCENTRIC_HEADLESS_DATA_URL__: JSON.stringify(headlessDataUrl),
    __FORMCENTRIC_HEADLESS_FORM_DEFINITION__: JSON.stringify(headlessFormDefinition),
  },
  server: {
    fs: {
      allow: [workspaceRoot],
    },
    proxy,
  },
})
