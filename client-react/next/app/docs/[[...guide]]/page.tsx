import { DocsPage } from '@demo/react/page/DocsPage'

export default async function DocsRoute({ params }: { params: Promise<{ guide?: string[] }> }) {
    const { guide } = await params
    return (
        <DocsPage
            slug={guide?.join('/')}
            guide='react'
        />
    )
}
