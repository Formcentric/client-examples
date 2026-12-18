# Formcentric + React (bridge)

React + Vite reference app using the React bridge from `@formcentric/client` (`@formcentric/client/bridges/react`).

For the native React client (`@formcentric/client-react`), see `../client-react/react/`.

## Runtime Modes

The app supports two modes via `FORMCENTRIC_ENV`:

- `cloud`: form data is loaded by embed ID from configured cloud backend
- `headless`: form data is loaded from configured `dataUrl` + encrypted `formDefinition`

Runtime values are read from root config files:

- `../../demo/config/cloud.config.json`
- `../../demo/config/headless.config.json`

## Components

### Form integration component

- `src/components/FormcentricDemoForm.tsx`

This component:

- uses `@formcentric/client/bridges/react` (`<FormcentricForm />`)
- receives a `source` with `embedId` and an optional `formDefinition`, plus optional URL overrides
- normalizes optional URL overrides and forwards them as top-level wrapper props

Shared wrapper defaults are centralized at the app root with `FormcentricConfigProvider`:

- Geneva `styles.css`, `script.js`, and `_variables.json`
- `skipThemeLoad` + `skipTemplatesLoad`
- shared transport defaults like `srcUrl` / `dataUrl`
- `debug`

### Runtime

- `src/utils/runtime-config.ts`: app runtime values + shared Formcentric provider config for the React app

## Routes

- `/`: landing page without mounted form
- `/single-form`: mounts one cloud form (or one headless form in headless mode)
- `/forms`: mounts all configured cloud forms (or one headless form in headless mode)

If two cloud forms are configured, `/forms` renders two mounted forms.

## Commands

Run from `client/react-bridge/`:

```bash
pnpm install
pnpm dev           # same as dev-cloud
pnpm dev-cloud     # FORMCENTRIC_ENV=cloud
pnpm dev-headless  # FORMCENTRIC_ENV=headless
```
