# Formcentric + React (native client)

React + Vite reference app using the native React client `@formcentric/client-react`.

The native client renders forms with React components instead of embedding the browser client. For the
SDK-based React bridge from `@formcentric/client`, see `../../client/react-bridge/`.

## Runtime Modes

The app supports two modes via `FORMCENTRIC_ENV`:

- `cloud`: forms are loaded by embed ID through the Vite dev proxy (`/headless-server` → configured `fcUrl`)
- `headless`: one form is loaded from the configured `dataUrl` + encrypted `formDefinition`

Runtime values are read from root config files:

- `../../demo/config/cloud.config.json`
- `../../demo/config/headless.config.json`

## Integration

- `src/main.tsx` imports `@formcentric/client-react/styles.css` once. No browser-client theme assets
  (`script.js`, `styles.css`, `_variables.json`) are needed.
- `src/main.tsx` wraps the app in `FormcentricConfigProvider` with the
  defaults from `src/utils/runtime-config.ts`: `dataUrl`, `language` (from the app locale) and `debug`.
- Form pages pass `source` to `src/components/FormcentricDemoForm.tsx`.

The native client needs `i18next` and `react-i18next` as peer dependencies.

## Routes

- `/`: landing page without mounted form
- `/single-form`: mounts the first cloud form (or the headless form)
- `/forms`: mounts all configured cloud forms (or the headless form)
- `/customization`: overview of the native client's customization examples
- `/customization/<slug>`: one example with a live form and its source

## Insurance Claim

`/customization/insurance-claim` shows a four-page motor claim in five stages: as authored, brand tokens, components
chosen by the form author's `style_class`, a live claim file next to the form, and a guided claim with step
navigation, review sections that link back to their page and an app-owned confirmation. The code lives in
`../customizations/insurance-claim/`; no component reads a field name.

The page uses the form set as `fcClaimForm` in `../../demo/config/cloud.config.json`. Its fields use the authored classes
`claim-cards` (radio cards), `claim-zones` (checkboxes that highlight vehicle regions), `claim-people` (number stepper)
and `claim-pills` (radio pills, CSS only). Without `fcClaimForm`, the page shows the first configured form, where
those classes are absent and the supplied controls stay.

The damage map matches the option values `front`, `rear`, `left`, `right`, `roof`, `windscreen`, `rear_window` and `wheels`
to the diagram. Additional values remain selectable in the checkbox list. The live claim file shows the same
diagram beside the selected labels for `claim-zones` fields. With the class removed, the file still shows the labels.

## Customization

The gallery follows the levels of the React guide: Easy (embedding and configuration), Beginner (styling), Advanced
(composing components) and Professional (hooks and registries). The insurance journey puts these techniques
together. Each example shows its source code, which lives in `../customizations/`. Most examples render the first configured
form; `hint-popover` and `field-arrangement` use the claim form for its hints and textarea guidance.

| Slug                | Level        | Shows                                                                                                                         |
| ------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `embed`             | Easy         | Identity per form, app-wide provider defaults, own loading placeholder, `onReady` / `onError` / `onEvent`                     |
| `layered-config`    | Beginner     | Section provider shared by both forms; one form adds its own `componentProps` on top                                          |
| `theme-tokens`      | Beginner     | `--fc-*` theme tokens on a form class; switching presets keeps the session                                                    |
| `component-props`   | Beginner     | `componentProps` for element classes and attributes, including state-based callbacks                                          |
| `unstyled`          | Beginner     | `unstyled` plus an own stylesheet on the stable `fc-*` element classes                                                        |
| `custom-parts`      | Advanced     | Wrapped input, selection cards, replaced icon                                                                                 |
| `hint-popover`      | Advanced     | `components.parts.hint` shown in a Base UI popover; the form keeps the open state                                             |
| `field-arrangement` | Advanced     | Rearrange a claim textarea with Assembly to show guidance before typing and the counter beside the label                      |
| `custom-regions`    | Advanced     | Progress header from the `navigation` prop, footer with live answer count and a custom success view                           |
| `runtime-handle`    | Professional | `FormHandle` from `onReady`: snapshot subscription and external navigation commands                                           |
| `custom-field`      | Professional | Radio groups as a segmented control built on `useField()` and the value-based control contract                                |
| `app-part`          | Professional | `PartRegistry` declaration, `useSlot`, `Assembly.Part` and `componentProps` for an application-defined part                   |
| `material-ui`       | Professional | Unstyled form rendered with Material UI (floating labels, Autocomplete, groups, date and date-time pickers) through `useSlot` |
| `shadcn-ui`         | Professional | Light Vega form with a rose accent, shadcn/ui fields, labels, descriptions, errors, choices and animated calendar popovers    |
| `insurance-claim`   | Journey      | Motor claim in five stages with its own page layout; see [Insurance Claim](#insurance-claim)                                  |

The configured cloud forms contain no upload, signature or captcha field, so the gallery has no example for that wiring.

Notes:

- `language` is sent as the preferred language. A form authored in a single language renders in that language
  regardless of the setting.
- Define `components` and `componentProps` outside render so their identity stays stable.
- Presentation changes (`className`, `componentProps`, `unstyled`, `components`) keep the form session;
  initialization changes (`embedId`, `language`, …) start a new one. Use a React `key` for an explicit remount.

## Commands

Run from `client-react/react/`:

```bash
pnpm install
pnpm dev           # same as dev-cloud
pnpm dev-cloud     # FORMCENTRIC_ENV=cloud
pnpm dev-headless  # FORMCENTRIC_ENV=headless
```
