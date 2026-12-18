import { notFound } from 'next/navigation'
import { CustomizationExample } from '@demo/client-react/customizations'
import { examples, findExample } from '@demo/client-react/customizations/catalog'
import { readExampleSources } from '@demo/client-react/customizations/sources'
import { claimId, formSources, workspaceRoot } from '../../utils/runtime-config'

export function generateStaticParams() {
    return examples.map(({ slug }) => ({ slug }))
}

export default async function CustomizationPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const example = findExample(slug)
    if (!example) notFound()

    return (
        <CustomizationExample
            key={slug}
            example={example}
            code={readExampleSources(workspaceRoot, example)}
            sources={formSources}
            claimId={claimId}
        />
    )
}
