import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import type {
    CloudConfig,
    CloudForm,
    DemoRuntimeConfig,
    FcEnvironment,
    HeadlessConfig,
    RuntimeConfigBundle,
} from './types'

export const DEFAULT_CLOUD_URL = 'https://form.formcentric.com/headless-server/'
export const DEFAULT_HEADLESS_DATA_URL = 'http://localhost:8080'

const warn = (message: string) => {
    console.warn(`[runtime-config] ${message}`)
}

const isObject = (value: unknown): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null && !Array.isArray(value)

const isEnvironment = (value: unknown): value is FcEnvironment => value === 'cloud' || value === 'headless'

export const resolveEnvironment = (
    value = process.env.FORMCENTRIC_ENV,
    fallback: FcEnvironment = 'cloud',
): FcEnvironment => {
    if (typeof value !== 'string' || !value.trim()) {
        return fallback
    }

    if (isEnvironment(value)) {
        return value
    }

    warn(`Invalid FORMCENTRIC_ENV="${value}". Falling back to "${fallback}".`)
    return fallback
}

const readJsonFile = (path: string): unknown => {
    try {
        return JSON.parse(readFileSync(path, 'utf-8')) as unknown
    } catch {
        return undefined
    }
}

export const parseUrl = (value: string | undefined, fallback: string, label: string): URL => {
    try {
        return new URL(value || fallback)
    } catch {
        warn(`Invalid ${label} "${value}". Falling back to "${fallback}".`)
        return new URL(fallback)
    }
}

const isCloudForm = (value: unknown): value is CloudForm =>
    isObject(value) && typeof value.id === 'string' && value.id.trim() !== '' && typeof value.name === 'string'

const isCloudConfigShape = (value: unknown): value is { fcForms: unknown[]; fcUrl: string } =>
    isObject(value) &&
    typeof value.fcUrl === 'string' &&
    value.fcUrl.trim() !== '' &&
    Array.isArray(value.fcForms)

const isHeadlessConfigShape = (value: unknown): value is HeadlessConfig =>
    isObject(value) &&
    typeof value.fcDataUrl === 'string' &&
    value.fcDataUrl.trim() !== '' &&
    typeof value.fcFormDefinition === 'string'

const readCloudConfig = (path: string, warnOnInvalid: boolean): CloudConfig => {
    const parsed = readJsonFile(path)
    if (!isCloudConfigShape(parsed)) {
        if (warnOnInvalid) {
            warn(`Missing or invalid cloud config at "${path}". Using defaults.`)
        }
        return { fcForms: [], fcUrl: DEFAULT_CLOUD_URL }
    }

    const validForms = parsed.fcForms.filter(isCloudForm).map((form) => ({ id: form.id.trim(), name: form.name }))
    if (warnOnInvalid && validForms.length !== parsed.fcForms.length) {
        warn(`Some invalid cloud form entries in "${path}" were ignored.`)
    }

    const seenIds = new Set<string>()
    const duplicateIds = new Set<string>()
    const fcForms = validForms.filter((form) => {
        if (seenIds.has(form.id)) {
            duplicateIds.add(form.id)
            return false
        }

        seenIds.add(form.id)
        return true
    })

    if (duplicateIds.size > 0) {
        const listedIds = Array.from(duplicateIds).join(', ')
        warn(`Duplicate cloud form IDs were removed from "${path}": ${listedIds}.`)
    }

    const claim = (parsed as { fcClaimForm?: unknown }).fcClaimForm
    if (warnOnInvalid && claim !== undefined && !isCloudForm(claim)) {
        warn(`Invalid fcClaimForm in "${path}" was ignored.`)
    }

    return {
        fcForms,
        fcUrl: parsed.fcUrl.trim(),
        ...(isCloudForm(claim) ? { fcClaimForm: { id: claim.id.trim(), name: claim.name } } : {}),
    }
}

const readHeadlessConfig = (path: string, warnOnInvalid: boolean): HeadlessConfig => {
    const parsed = readJsonFile(path)
    if (!isHeadlessConfigShape(parsed)) {
        if (warnOnInvalid) {
            warn(`Missing or invalid headless config at "${path}". Using defaults.`)
        }
        return { fcDataUrl: DEFAULT_HEADLESS_DATA_URL, fcFormDefinition: '' }
    }

    return {
        fcDataUrl: parsed.fcDataUrl.trim(),
        fcFormDefinition: parsed.fcFormDefinition,
    }
}

export const loadRuntimeConfigBundle = (
    workspaceRoot: string,
    envValue = process.env.FORMCENTRIC_ENV,
): RuntimeConfigBundle => {
    // Load the shared root config files once so each app can consume the same
    // normalized environment, form id, and headless payload values.
    const environment = resolveEnvironment(envValue, 'cloud')
    const configDir = resolve(workspaceRoot, 'demo/config')
    const cloudPath = resolve(configDir, 'cloud.config.json')
    const headlessPath = resolve(configDir, 'headless.config.json')

    const cloudConfig = readCloudConfig(cloudPath, environment === 'cloud')
    const headlessConfig = readHeadlessConfig(headlessPath, environment === 'headless')

    const cloudUrl = parseUrl(cloudConfig.fcUrl, DEFAULT_CLOUD_URL, 'cloud config fcUrl')
    const cloudOrigin = cloudUrl.origin
    const cloudHeadlessPath = cloudUrl.pathname.replace(/\/+$/, '') || '/headless-server'

    return {
        environment,
        configDir,
        cloudConfig,
        headlessConfig,
        cloudUrl,
        cloudOrigin,
        cloudHeadlessPath,
    }
}

export const createDemoRuntimeConfig = ({
    environment,
    cloudConfig,
    headlessConfig,
    cloudHeadlessPath,
}: RuntimeConfigBundle): DemoRuntimeConfig => ({
    environment,
    dataUrl: environment === 'cloud' ? cloudHeadlessPath : headlessConfig.fcDataUrl.replace(/\/+$/, ''),
    formIds: cloudConfig.fcForms.map(({ id }) => id),
    headlessFormDefinition: headlessConfig.fcFormDefinition,
})
