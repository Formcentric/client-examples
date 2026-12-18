import { readFile } from 'node:fs/promises'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { join } from 'node:path'
import { docsPath } from './guides'

// The package file behind a request below `docsPath`, e.g. `/en/06-client-react.html`. Only guide pages
// of the two page languages resolve; anything else is not a docs file.
export const docsFile = (packageDir: string, requestPath: string) => {
    const match = /^\/(en|de)\/([\w-]+\.html)$/.exec(requestPath)
    return match ? join(packageDir, 'docs', match[1], match[2]) : undefined
}

export const readDocsFile = async (packageDir: string, requestPath: string) => {
    const file = docsFile(packageDir, requestPath)
    return file ? readFile(file).catch(() => undefined) : undefined
}

// Dev-server middleware for the Vite apps: serves the package's guide pages as they are. Anything else
// below `docsPath` is a 404, so a broken link does not load the app's own index page into the frame.
export const docsPlugin = (packageDir: string) => ({
    name: 'formcentric-docs',
    configureServer(server: {
        middlewares: { use: (path: string, handle: (req: IncomingMessage, res: ServerResponse) => void) => void }
    }) {
        server.middlewares.use(docsPath, (req, res) => {
            void readDocsFile(packageDir, (req.url ?? '').split(/[?#]/)[0]).then(html => {
                res.statusCode = html ? 200 : 404
                res.setHeader('content-type', html ? 'text/html; charset=utf-8' : 'text/plain; charset=utf-8')
                res.end(html ?? 'Not found')
            })
        })
    },
})
