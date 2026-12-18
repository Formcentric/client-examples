import { customizationPath } from '../../../../demo/routing/links'

export const isCustomizationPath = (pathname: string) =>
    pathname === customizationPath || pathname.startsWith(`${customizationPath}/`)

export const replaceLegacyLocation = () => {
    const { pathname, search, hash } = window.location
    const canonicalPath = pathname.replace(/^\/examples(?=\/|$)/, customizationPath)
    if (canonicalPath !== pathname) {
        window.history.replaceState(window.history.state, '', canonicalPath + search + hash)
    }
    return canonicalPath
}
