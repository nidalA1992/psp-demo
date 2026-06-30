# Aggregator Design System

A dense, precise back-office design system for a **payment aggregator serving iGaming merchants** (1X, Melbet). One system, three cabinets — Admin (internal), Merchant, and PSP — sharing the same tokens and components. This is a functional admin tool, **not** a marketing brand: cool neutrals, a single restrained accent, monospaced data, compact spacing, and table-first layouts.

---

## Product context

The product is a **payment aggregator**: it sits between gaming merchants and many payment-service providers (PSPs), routing deposits and payouts to whichever provider is healthiest and highest-scoring. Three back-office surfaces consume this system:

- **Admin cabinet (internal)** — super-admin: clients, all PSPs, all transactions across merchants, finance/settlement, system settings, routing & scoring.
- **Merchant cabinet** — per brand (1X, Melbet): dashboard, own transactions, available PSPs, settlement/balances, analytics.
- **PSP cabinet** — a provider's view of its own routed traffic, balances, reserves and disputes.

All three reuse the same tokens and components. **Colors are never forked per cabinet** — the only thing that changes is the brand label, navigation and data scope.

### Status vocabulary (do not invent new ones)

The status set is fixed by spec ("Статусы платежей") and is the single most important domain rule. UI copy for statuses is **Russian**.

| Direction | Status (key) | Label | Color |
|---|---|---|---|
| Deposit | `ok` | Успех | success (green) |
| Deposit | `declined` | Отказ | danger (red) |
| Deposit | `queue` | Очередь | neutral (grey) |
| Payout | `sent_to_ps` | Передан в ПС | info (azure) |
| Payout | `credited` | Зачислен юзеру | success (green) |
| Payout | `declined` | Отказ | danger (red) |

`TxStatusBadge` is the single source of truth for status → label + color — reuse it everywhere so colors never drift across cabinets.

---

## Sources

This system was reverse-engineered from an attached codebase (read-only, mounted locally):

- **`aggregator-ds/`** — Next.js 14 · Tailwind v3 · shadcn/ui (new-york style) · Radix · CSS variables for theming.
  - `app/globals.css` — the token source of truth (surface/text, accent, feedback, borders, **status semantics**, density vars).
  - `tailwind.config.ts` — maps tokens to Tailwind, defines the compact type scale.
  - `components/ui/*` — themed shadcn primitives: button, badge, card, input, label, table, tabs.
  - `components/domain/*` — domain-specific: `TxStatusBadge`, `PspHealthDot`, `DataValue` + `shortId`.

No Figma file, font binaries, logo, or illustration assets were provided. See **Caveats** at the bottom.

---

## CONTENT FUNDAMENTALS

How copy is written across the cabinets:

- **Bilingual, by layer.** Chrome and structural UI (nav, buttons, table headers, field labels) are in **English**; domain/status values that users recognise operationally are **Russian** (Успех, Отказ, Очередь, Передан в ПС, Зачислен юзеру). Keep this split — don't translate the status vocabulary.
- **Terse and operational.** Labels are nouns or short noun phrases: "Transactions", "Available PSPs", "Settlement", "Routed to you", "Request payout". No marketing voice, no exclamation, no encouragement.
- **Casing.** Sentence case for titles and buttons ("Apply filters", "Run settlement", "Add PSP"). Table headers and micro-labels are **UPPERCASE** with wide tracking ("TIME", "AMOUNT, ₽", "SUCCESS"). Status badges keep their source casing.
- **Neither "I" nor heavy "you".** The tone is impersonal/system-oriented ("14 providers", "312 in queue"). The Merchant/PSP cabinets occasionally address the operator's scope directly ("Providers you can route to", "Routed to you") but stay matter-of-fact.
- **Numbers are king.** Amounts always carry a currency marker (₽) and thousands are space-grouped (`₽ 41 280 940.00`). IDs are shown as short 8-char hex (`9f2ac41d`). Percentages use one decimal (`96.4%`); deltas use `+`/`-` and `pp` for percentage points (`+0.8pp`).
- **No emoji. No exclamation.** Indicators are dots and badges, never emoji. Iconography is line icons only.
- **Vibe:** a Bloomberg-terminal-for-payments feeling — quiet, fast to scan, trustworthy, zero ornament.

---

## VISUAL FOUNDATIONS

**Overall vibe.** Cool, flat, information-dense. The interface recedes so the data reads. Nothing bounces, glows, or gradients.

- **Color.** Cool **slate** neutrals (not warm zinc) on a near-white page with a faint cool tint (`background: 210 20% 99%`). A **single azure accent** (`primary: 222 70% 48%`) reserved for the one primary action per view, active nav, focus rings, and chart bars. Everything else is neutral. Status colors (green/red/amber/azure/grey) appear only in badges, dots, and row tints.
- **Type.** Two faces. **Inter** for all UI (weights 400/500/600). **JetBrains Mono** for all data — IDs, amounts, hashes, addresses — with `tabular-nums` so columns align and digits scan. Compact scale: 14px body, 13px dense cells, 12px captions, 11px uppercase micro-labels; page titles 24px.
- **Spacing & density.** 4px base step, deliberately tight. Table rows are **36px**, controls **32px** (small variant 28px). Generous data, minimal chrome.
- **Backgrounds.** Solid flat fills only — no imagery, no full-bleed photography, no hand-drawn illustration, no repeating texture, **no gradients**. Surfaces are `card` (white) on `background` (faint cool). Table zebra/hover uses `muted` at low opacity.
- **Corner radius.** Small and businesslike: **6px** for cards/inputs/buttons, 4px for inner controls (tab triggers), 2px for tags/checkboxes, full-round only for dots/avatars/switch knobs.
- **Cards.** Flat: 1px hairline border (`border`), 6px radius, at most a `--shadow-sm` (barely-there). No heavy elevation. Card titles 16px/600; descriptions 12px muted.
- **Borders & lines.** Hairline, low-contrast (`border: 214 18% 89%`). Borders — not shadows — do the separating. Inputs use a slightly darker `input` border.
- **Shadows / elevation.** Restrained three-step scale (`--shadow-sm` / `--shadow` / `--shadow-md`), cool-tinted. Used sparingly: active tab lift, switch knob, popovers. The resting UI is flat.
- **Focus & states.** Focus = a 2px azure ring at ~35% opacity with 1px offset (`ring`). Hover: primary buttons darken to 90%, ghost/outline pick up a `muted` fill, table rows tint to `muted/60`. Active/selected nav uses azure text on a 10% azure tint. Press states rely on color, not scale — **no shrink/bounce**.
- **Animation.** Minimal and fast: 80–140ms color/background transitions, the switch knob slides on a standard cubic-bezier. No entrance animations, no parallax, no looping motion. Speed and stability over delight.
- **Transparency & blur.** Used only as token alpha (`muted/50`, `primary/10`, `ring/35`) for tints and rings. No glassmorphism, no backdrop blur.
- **Layout rules.** Fixed 224px sidebar (white card surface, hairline divider) + fixed 52px topbar; scrollable main. Filter bar above every table; pagination footer below. An environment chip ("production") lives top-right.
- **Imagery color vibe.** N/A — the system is imagery-free by design. The only "imagery" is data viz: simple azure column/bar charts, no 3D, no gradients.
- **Dark mode.** A full `.dark` scope exists (neutral graphite `220 6% 7%` surfaces — near-black, no blue cast — with azure `218 75% 60%` reserved for buttons/focus/links), tuned so status soft-backgrounds invert correctly.

---

## ICONOGRAPHY

- **System:** line icons, ~16px, ~2px stroke — matching the shadcn (new-york) default. The source codebase styles icons with `[&_svg]:size-4` (16px) inside buttons, confirming inline SVG line icons rather than an icon font, PNGs, emoji, or unicode glyphs.
- **No icon assets ship in the codebase.** shadcn (new-york) conventionally pairs with **lucide-react**, so this system uses **[Lucide](https://lucide.dev)** via CDN as the canonical icon set — same stroke weight and fill style as the source intent. The UI kits load `lucide@0.460.0` and render icons through `data-lucide` attributes.
  - ⚠️ **Substitution flag:** Lucide is the shadcn-default match, not a binary lifted from the repo (none existed). If your production app standardised on a different icon set, tell me and I'll swap it.
- **Emoji / unicode:** never used as icons. Status is communicated with colored **dots** and **badges**, not glyphs. The only non-icon glyph in use is the `▾` select chevron and `▲/▼/•` KPI trend marks (kept because they're tabular and tiny).
- **Brand marks:** no logo files were provided. The cabinet shell uses a simple monospaced "A" tile as a placeholder brand mark; brand identity in-app is carried by the text label (Aggregator / 1X / Melbet / CardPay RU). See **Caveats**.

---

## Index / manifest

**Root**
- `styles.css` — global entry point (consumers link this). `@import`s only.
- `readme.md` — this guide.
- `SKILL.md` — Agent-Skills-compatible entry for downloaded use.

**`tokens/`** — CSS custom properties, `@import`ed by `styles.css`
- `colors.css` — surface/text, azure accent, feedback, borders, **status semantics** (+ `.dark`).
- `typography.css` — font families, compact type scale, weights, tracking.
- `spacing.css` — radius, 4px spacing scale, density (`--row-height`, `--control-height`), shadows.
- `fonts.css` — Inter + JetBrains Mono (Google Fonts CDN).
- `base.css` — element resets binding tokens to the page.

**`components/`** — reusable React primitives (compiled into the bundle)
- `core/` — **Button**, **IconButton**, **Badge**
- `forms/` — **Input**, **Label**, **Select**, **Checkbox**, **Switch**
- `data/` — **Card** (+ Header/Title/Description/Content), **Table** (+ Header/Body/Row/Head/Cell), **DataValue** (+ `shortId`), **KpiStat**
- `navigation/` — **Tabs**
- `domain/` — **TxStatusBadge** (status single-source-of-truth), **PspHealthDot**

**`foundations/`** — specimen cards for the Design System tab (Colors / Type / Spacing).

**`ui_kits/`** — full-screen, interactive product recreations
- `shared/` — `Shell.jsx` (sidebar + topbar) and `data.js` (mock data) shared by all kits.
- `admin/` — Admin cabinet: Transactions (deposits/payouts tabs + filters), PSPs (health/scoring/enable), Settlement.
- `merchant/` — Merchant cabinet (1X): Dashboard (KPIs, volume chart, top PSPs, recent tx), Available PSPs.
- `psp/` — PSP cabinet (CardPay RU): Overview (KPIs, balance, routed traffic).

---

## Caveats

- **No font binaries** — Inter & JetBrains Mono load from Google Fonts CDN. For an offline/self-hosted build, drop `.woff2` files into `assets/fonts/` and swap `tokens/fonts.css` for local `@font-face`. *(These are the correct faces, not substitutes.)*
- **Icons are Lucide via CDN** — the shadcn-default match, since the repo shipped no icon assets. Flag me if production uses a different set.
- **No logos / brand imagery** — none were provided. The shell uses a text/placeholder brand mark. Send real logos and I'll wire them in.
- **Status copy is Russian** by design (from spec). Chrome is English. Confirm this is the intended split.
