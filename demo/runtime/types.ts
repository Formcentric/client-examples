export type FcEnvironment = 'cloud' | 'headless'

export type CloudForm = {
    id: string
    name: string
}

export type CloudConfig = {
    fcForms: CloudForm[]
    fcUrl: string
    // The form the React insurance-claim example uses; it relies on authored style classes.
    fcClaimForm?: CloudForm
}

export type HeadlessConfig = {
    fcDataUrl: string
    fcFormDefinition: string
}

export type RuntimeConfigBundle = {
    environment: FcEnvironment
    configDir: string
    cloudConfig: CloudConfig
    headlessConfig: HeadlessConfig
    cloudUrl: URL
    cloudOrigin: string
    cloudHeadlessPath: string
}

export type DemoRuntimeConfig = {
    environment: FcEnvironment
    dataUrl: string
    formIds: string[]
    headlessFormDefinition: string
}

export type DemoFormSource = {
    embedId: string
    formDefinition?: string
}
