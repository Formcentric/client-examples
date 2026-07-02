# Formcentric + React

React + Vite reference app using `@formcentric/client-react`.

## Goal

Provide the same user-visible behavior and route structure as the Nuxt app while using React/Vite conventions.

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

- `src/components/FormcentricDemoForm.tsx`

This component:

- uses `@formcentric/client-react` (`<FormcentricForm />`)
- receives the per-form values (`id`, optional `formDefinition`, optional URL overrides)
- normalizes optional URL overrides and forwards them as top-level wrapper props

Shared wrapper defaults are centralized at the app root with `FormcentricConfigProvider`:

- Geneva `styles.css`, `script.js`, and `_variables.json`
- `skipThemeLoad` + `skipTemplatesLoad`
- shared transport defaults like `srcUrl` / `dataUrl`
- `debug`

### UI/layout components

- `src/components/Layout.tsx`: shared page shell
- `src/components/ui/Header.tsx`, `Footer.tsx`: top navigation + locale switch + shared footer
- `src/components/ui/FeatureBlock.tsx`, `ListItem.tsx`, `ResourceLink.tsx`, `HorizontalDivider.tsx`: landing page building blocks
- `src/components/ReactLogo.tsx`: React logo shown in the landing hero

### Runtime

- `src/utils/runtime-config.ts`: app runtime values + shared Formcentric provider config for the React app

## Routes

- `/`: landing page without mounted form
- `/single-form`: mounts one cloud form (or one headless form in headless mode)
- `/forms`: mounts all configured cloud forms (or one headless form in headless mode)

If two cloud forms are configured, `/forms` renders two mounted forms.

## Cloud Proxy Behavior

Vite uses `server.proxy` in cloud mode to forward the cloud path (for example `/headless-server`) to the configured `fcUrl` origin.

Why:

- same-origin browser requests during local dev
- fewer CORS issues
- parity with Nuxt dev behavior

Where:

- `vite.config.ts` -> `server.proxy`

## Route Loading Strategy

React routing in this app is intentionally lightweight and local:

- internal navigation uses `AppLink` and the History API
- there is no framework route prefetch layer in this setup
- route code and form behavior are loaded when navigating to the route
- React StrictMode is intentionally disabled to avoid double-init behavior in demos

This keeps route-loading behavior explicit and easy to compare with Nuxt.

## Commands

Run from `react/`:

```bash
pnpm install
pnpm dev           # same as dev-cloud
pnpm dev-cloud     # FORMCENTRIC_ENV=cloud
pnpm dev-headless  # FORMCENTRIC_ENV=headless
```
