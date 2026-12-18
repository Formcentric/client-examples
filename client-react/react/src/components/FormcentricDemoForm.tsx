import { FormcentricForm } from '@formcentric/client-react'
import type { DemoFormSource } from '../../../../demo/runtime/types'

// The plainest native integration: identity per form, everything else from the app-wide
// FormcentricConfigProvider in main.tsx.
export const FormcentricDemoForm = ({ source }: { source: DemoFormSource }) => <FormcentricForm {...source} />
