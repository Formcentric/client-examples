import { join } from 'node:path'
import { readDocsFile } from '../../../../../../demo/docs/serve'
import { workspaceRoot } from '../../../utils/runtime-config'

// Serves the finished HTML guides shipped by @formcentric/client-react; /docs shows them in an iframe.
const packageDir = join(workspaceRoot, 'client-react/node_modules/@formcentric/client-react')

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string; file: string }> }) {
    const { lang, file } = await params
    const html = await readDocsFile(packageDir, `/${lang}/${file}`)
    return html
        ? new Response(new Uint8Array(html), { headers: { 'content-type': 'text/html; charset=utf-8' } })
        : new Response('Not found', { status: 404 })
}
