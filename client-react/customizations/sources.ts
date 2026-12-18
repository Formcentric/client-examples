import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type { Example } from './catalog'

export function readExampleSources(workspaceRoot: string, example: Example, watch?: (path: string) => void) {
    return Object.fromEntries(example.files.map(file => {
        const path = resolve(workspaceRoot, 'client-react/customizations', example.slug, file)
        watch?.(path)
        return [file, readFileSync(path, 'utf8')]
    }))
}
