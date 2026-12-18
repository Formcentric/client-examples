import { resolve } from 'node:path'
import { createDemoRuntimeConfig, loadRuntimeConfigBundle } from '../../../../demo/runtime/config'
import { createFormSources } from '../../../../demo/runtime/forms'

export const workspaceRoot = resolve(process.cwd(), '../..')
const runtime = loadRuntimeConfigBundle(workspaceRoot)
const config = createDemoRuntimeConfig(runtime)
export const { dataUrl } = config

export const formSources = createFormSources(config)
export const claimId = config.environment === 'cloud' ? runtime.cloudConfig.fcClaimForm?.id : undefined
