# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static, no-build interactive **prototype** of the SwiftPay **PSP cabinet** — the provider-facing back office of a payment aggregator serving iGaming merchants (1X, Melbet). Two screens:

- `Login.dc.html` — auth screen. Demo creds `demo@swiftpay.io` / `demo123`; on success redirects to the PSP cabinet.
- `SwiftPay PSP.dc.html` — the cabinet shell + all views (Dashboard, Balances, Transactions, Settings, Integration), with drawers/modals/disputes. All data is mock, held in component `state`.

There is no server, bundler, or test suite. **To run: open a `.dc.html` file directly in a browser** (`file://`). `support.js` (the DC runtime) loads React from `window` and mounts the `<x-dc>` document.

## Architecture

### DC document model
Each `.dc.html` is a self-contained DC document with three parts inside `<x-dc>`:
1. `<helmet>` — links the design-system token CSS + `_ds_bundle.js`, plus page `<style>`/keyframes.
2. **Template** — HTML with DC directives (see below).
3. `<script type="text/x-dc" data-dc-script>` — `class Component extends DCLogic { state = {...}; ...methods; renderVals(){...} }`.

`renderVals()` returns the object whose keys are bound into the template via `{{ ... }}`. Event handlers (`onClick`, `onChange`, `submit`) are bound as `{{ fn }}` and wired in `renderVals` as arrow fns delegating to class methods. State updates via `this.setState(...)` re-render. `data-props` on the script tag declares editor-tunable props (e.g. `providerName`, `cabinetLabel`, `environment`).

### Template directives
- `{{ expr }}` — interpolate a value/handler from `renderVals()`.
- `<sc-if value="{{ cond }}">…</sc-if>` — conditional (use `hint-placeholder-val` for editor preview).
- `<sc-for list="{{ arr }}" …>…</sc-for>` — list rendering.
- `<x-import component-from-global-scope="AggregatorDesignSystem_a0cbb9.Card" …>` — mount a design-system React component (Card, Button, Input, Label, Table, Badge, etc.). Pass props as attributes; `hint-size` is editor-only.
- `style-hover="…"` — inline hover styles supported by the runtime.

### Design system — `_ds/aggregator-design-system-a0cbb9bb-…/`
Shared token + component library (the `AggregatorDesignSystem_a0cbb9` global). Read `readme.md` there first.
- `tokens/*.css` — **editable** source of truth: `colors.css` (slate neutrals, single azure accent, status semantics + `.dark`), `typography.css`, `spacing.css` (density: 36px rows, 32px controls), `fonts.css`, `base.css`.
- `_ds_bundle.js` — **compiled** React components; `_ds_manifest.json` lists them. Do not hand-edit the bundle.
- `styles.css` — `@import` entry point consumers link.

## Generated files — do not edit by hand
- `support.js` — header says: *GENERATED from dc-runtime/src/\*.ts — rebuild with `cd dc-runtime && bun run build`.* The `dc-runtime` source is **not in this repo**.
- `_ds/**/_ds_bundle.js` — compiled component bundle.

Edit templates, the `<script data-dc-script>` logic, and `tokens/*.css`.

## Domain rules (do not violate)

**Bilingual by layer:** chrome/structural UI (nav, buttons, headers, field labels) in **English**; domain/status values in **Russian**. Never translate the status vocabulary.

**Payment status vocabulary is fixed** (from spec) — do not invent statuses:

| Direction | Key | Label (RU) | Color |
|---|---|---|---|
| Deposit | `ok` | Успех | success |
| Deposit | `declined` | Отказ | danger |
| Deposit | `queue` | Очередь | neutral |
| Payout | `sent_to_ps` | Передан в ПС | info |
| Payout | `credited` | Зачислен юзеру | success |
| Payout | `declined` | Отказ | danger |

`TxStatusBadge` (in `components/domain/`) is the single source of truth for status → label + color — reuse it; never re-map colors inline.

## Conventions
- **Type:** Inter for UI, JetBrains Mono (`var(--font-mono)`, `tabular-nums`) for all data — IDs, amounts, hashes.
- **Numbers:** amounts carry `₽`, thousands space-grouped (`₽ 41 280 940.00`); IDs are 8-char hex; percentages one decimal; deltas use `+/-` and `pp`.
- **Color:** cool slate neutrals; the azure `--primary` accent is reserved for the one primary action per view, active nav, focus rings, chart bars. Status colors only in badges/dots/row tints. No gradients, no glow, no emoji.
- **Theme:** light/dark via a `themeClass` (`'dark'`/`''`) on the root; persisted in `localStorage` key `agg-theme`.
- Reference colors as `hsl(var(--token))`; never hardcode hex.
