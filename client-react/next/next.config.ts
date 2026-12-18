import type { NextConfig } from 'next'
import { fileURLToPath } from 'node:url'
import { loadRuntimeConfigBundle } from '../../demo/runtime/config'

const workspaceRoot = fileURLToPath(new URL('../..', import.meta.url))
const { environment, cloudOrigin, cloudHeadlessPath } = loadRuntimeConfigBundle(workspaceRoot)

const config: NextConfig = {
    turbopack: { root: workspaceRoot },
    transpilePackages: ['@demo/react', '@demo/client-react'],
    async rewrites() {
        return environment === 'cloud'
            ? [{ source: `${cloudHeadlessPath}/:path*`, destination: `${cloudOrigin}${cloudHeadlessPath}/:path*` }]
            : []
    },
}

export default config
