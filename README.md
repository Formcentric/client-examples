# Frontend Client Integration

Monorepo with Formcentric integration demos:

- `client/nuxt-bridge/`: Vue bridge from `@formcentric/client` (`@formcentric/client/bridges/vue`)
- `client/react-bridge/`: React bridge from `@formcentric/client` (`@formcentric/client/bridges/react`)
- `client-react/react/`: native React client (`@formcentric/client-react`), with a Customization gallery at `/customization`
- `client-react/next/`: Next.js App Router page shell for the native React client

The React and Vue bridges in `client/` ship with `@formcentric/client` 5.0.0. The native React client is the separate
package `@formcentric/client-react` 0.0.2. A native Vue client does not exist yet: `@formcentric/client-vue` 0.0.1 is an
empty package, so Vue apps use the Vue bridge from `@formcentric/client`.

## Workspace Quick Start

Install once at repository root:

```bash
pnpm install
```

Run a bridge app in cloud mode:

```bash
pnpm -C client/nuxt-bridge dev-cloud
pnpm -C client/react-bridge dev-cloud
```

Run the native React client in Vite or Next.js:

```bash
pnpm -C client-react/react dev-cloud
pnpm -C client-react/react dev-headless
pnpm -C client-react/next dev-cloud
pnpm -C client-react/next dev-headless
```

Run a bridge app in headless mode:

```bash
pnpm -C client/nuxt-bridge dev-headless
pnpm -C client/react-bridge dev-headless
```

## Integration Docs

The **Docs** link in each app opens the integration guide its package ships: `@formcentric/client-react` for Native React,
`@formcentric/client` for the bridges. `/docs/<guide>` opens another guide, for example `/docs/sdk`; the app's language switch
selects English or German.

## Configuration

All apps read runtime config from `demo/config/`:

- `demo/config/cloud.config.json`
- `demo/config/headless.config.json`

Example `cloud.config.json`:

```json
{
  "fcForms": [
    { "id": "5a335e0a-d17b-4530-8934-79e5ebd18c39", "name": "Application" },
    { "id": "00000000-0000-0000-0000-000000000000", "name": "Contact" }
  ],
  "fcUrl": "https://form.formcentric.com/headless-server/"
}
```

Optionally, `"fcClaimForm": { "id": "…", "name": "Motor claim" }` selects the form for the native React app's
`/customization/insurance-claim` page.

Example `headless.config.json`:

```json
{
  "fcDataUrl": "http://localhost:8080",
  "fcFormDefinition": "<encrypted form definition>"
}
```

## Routes

Both bridge apps expose:

- `/`: landing page (no form mount)
- `/single-form`: exactly one mounted form
- `/forms`: all configured cloud forms, or one headless form in headless mode

If two cloud IDs are configured in `cloud.config.json`, `/forms` renders two forms.

## Form Integration Pattern

Each app owns a `FormcentricDemoForm` component for both modes. Pages pass a `source` with the embed ID
and, in headless mode, the encrypted form definition. The Nuxt component uses a `.client.vue` suffix to mount the Vue bridge in the browser.

## Safe SPA Contract (Universal)

This contract applies to both bridge entries of `@formcentric/client`:

- `@formcentric/client/bridges/react`
- `@formcentric/client/bridges/vue`

### Usage Contract

- Treat bridges as restart-based integration bridges, not fully controlled form widgets.
- Use bridges only in client/browser runtime.
- Provide mount config via top-level bridge props.
- Built-in restart triggers are:
  - `remountKey`
  - `embedId`
  - `formDefinition`
- Most other config values are init-time props; changing them does not live-update a running instance.
- If init-time config changes must apply, bump `remountKey`.
- Theme assets are not bundled by the bridges. Provide CSS/template/variables (or runtime URLs) explicitly.
- `onReady` / `@ready` signals completed initialization/start, not guaranteed first visible render.
- `onError` / `@error` is the runtime/init error channel.

### Avoidables

- Do not expect arbitrary prop updates to patch a running form.
- Do not use framework `key` changes to force reloads; use `remountKey`.
- Do not pass newly created config objects every render and assume they apply live.
- Do not remount form components due to unrelated UI state if form continuity matters.
- Do not mix bridge lifecycle with separate manual lifecycle control for the same container.
- Avoid concurrent mounts with the same `embedId` unless intentionally designed and tested.

### Best Practices

- Keep config objects stable (`useMemo`, stable refs/computed patterns).
- Use an explicit remount policy for language/theme/config changes.
- Keep routing/lifecycle simple: mount once per view, remount intentionally.
- Bundle/import theme assets once and keep theme source consistent per app.
- Use ready/error callbacks/events to drive loading/error UI states.
- Set explicit container sizing (`style`/`class`) to reduce layout jumps.

## App-specific Docs

- Nuxt details: `client/nuxt-bridge/README.md`
- React bridge details: `client/react-bridge/README.md`
- Native React client details: `client-react/react/README.md`
