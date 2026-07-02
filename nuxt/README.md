# Formcentric + Nuxt

Nuxt 4 reference app using `@formcentric/client-vue`.

## Goal

Provide the same user-visible behavior and route structure as the React app while using Vue/Nuxt conventions.

## Runtime Modes

The app supports two modes via `FORMCENTRIC_ENV`:

- `cloud`: form data is loaded by embed ID from configured cloud backend
- `headless`: form data is loaded from configured `dataUrl` + encrypted `formDefinition`

Runtime values are read from root config files:

- `../config/cloud.config.json`
- `../config/headless.config.json`

Shared app styles are also loaded from the root:

- `../styles/fonts.css`
- `../styles/app.css`

## Components

### Form integration component

- `app/components/FormcentricDemoForm.client.vue`

This component:

- uses `@formcentric/client-vue` (`<FormcentricForm />`)
- receives the per-form values (`id`, optional `formDefinition`, optional URL overrides)
- normalizes optional URL overrides and forwards them as top-level wrapper props

Shared wrapper defaults are centralized at the app root with `provideFormcentricConfig(...)`:

- Geneva `styles.css`, `script.js`, and `_variables.json`
- `skipThemeLoad` + `skipTemplatesLoad`
- shared transport defaults like `srcUrl` / `dataUrl`
- `debug`

### UI/layout components

- `app/components/ui/Header.vue`, `Footer.vue`: top navigation + locale switch + shared footer
- `app/components/ui/FeatureBlock.vue`, `ListItem.vue`, `ResourceLink.vue`, `HorizontalDivider.vue`: landing page building blocks
- `app/components/FormcentricLogo.vue`, `NuxtLogo.vue`: branding assets used in the landing page and navigation

### Runtime

- `app/utils/runtime-config.ts`: app runtime values + shared Formcentric provider config for the Nuxt app

## Routes

- `/`: landing page without mounted form
- `/single-form`: mounts one cloud form (or one headless form in headless mode)
- `/forms`: mounts all configured cloud forms (or one headless form in headless mode)

If two cloud forms are configured, `/forms` renders two mounted forms.

## Cloud Proxy Behavior

Nuxt uses Nitro `devProxy` in cloud mode to forward the cloud path (for example `/headless-server`) to the configured `fcUrl` origin.

Why:

- same-origin browser requests during local dev
- fewer CORS issues
- parity with React dev behavior

Where:

- `nuxt.config.ts` -> `nitro.devProxy`

## Route Prefetch Strategy

Nuxt can prefetch linked routes in the background. This affects when route chunks are downloaded, not when forms mount.

Tradeoffs:

- prefetch enabled:
  - faster first navigation to `/forms` or `/single-form`
  - more background network/CPU usage on pages where forms may never be opened
- prefetch disabled:
  - cleaner initial load on non-form pages
  - slower first navigation to form pages

Current implementation uses `no-prefetch` on internal form links where we prefer explicit loading behavior.

## Commands

Run from `nuxt/`:

```bash
pnpm install
pnpm dev           # same as dev-cloud
pnpm dev-cloud     # FORMCENTRIC_ENV=cloud
pnpm dev-headless  # FORMCENTRIC_ENV=headless
```
