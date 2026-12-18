import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { appBranding } from '../../demo/branding'
import { createViteConfig } from '../../demo/runtime/vite'

const shared = createViteConfig(
  fileURLToPath(new URL('../..', import.meta.url)),
  appBranding.reactBridge.title,
  fileURLToPath(new URL('./node_modules/@formcentric/client', import.meta.url)),
)

export default defineConfig({
  ...shared,
  plugins: [react(), ...shared.plugins],
})
