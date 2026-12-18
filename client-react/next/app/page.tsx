import { HomePage } from '@demo/react/page/HomePage'
import { customizationPath } from '../../../demo/routing/links'

export default function Page() {
    return <HomePage app='next' customizationHref={customizationPath} />
}
