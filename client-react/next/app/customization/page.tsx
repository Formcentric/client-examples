import { ExamplesPage } from '@demo/react/page/ExamplesPage'
import { exampleGroups } from '@demo/client-react/customizations/catalog'

export default function CustomizationPage() {
    return <ExamplesPage groups={exampleGroups} />
}
