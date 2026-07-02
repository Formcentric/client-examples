export type FcEnvironment = 'cloud' | 'headless'

export type CloudForm = {
    id: string
    name: string
}

export type CloudConfig = {
    fcForms: CloudForm[]
    fcUrl: string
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
