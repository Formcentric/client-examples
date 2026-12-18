/// <reference types="vite/client" />
/// <reference path="../../../demo/runtime/vite-env.d.ts" />

declare const __FORMCENTRIC_CLAIM_FORM_ID__: string

declare module 'virtual:customization-sources' {
    const sources: Record<import('@demo/client-react/customizations/catalog').Example['slug'], Record<string, string>>
    export default sources
}
