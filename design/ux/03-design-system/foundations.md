# Design System Foundations

## Purpose

This document defines the visual and spatial primitives of the GreenGrass design system — spacing, color, typography, grid, elevation, iconography, and motion. These foundations produce every component and screen in the platform.

Since 2026-12-20 the foundations carry one look, the Onda Corta base: cool neutrals (warm until 2026-12-27), the Red Hat type family, harder corners and flat cards. It is the same for every client. Each client paints it in its own colours with a *skin*, which sets the primary colour, the brand strip at the top of the sidebar and nothing else. The foundations define the *rules* and the base; the skin defines the client's colours. See `theming-strategy.md` for how skins work. The decisions behind the base (Pablo, 2026-12-20; the neutrals, 2026-12-27) are in the platform's plan, `Onda-Corta/Greengrass` → `docs/plans/onda-corta-skin-v1.md`.

## Design Tokens

All foundational values are expressed as design tokens — named, reusable values that can be overridden per theme. Tokens are implemented as CSS custom properties (variables) and referenced by name, never as raw values.

```css
/* Never this: */
padding: 16px;
color: #2563eb;

/* Always this: */
padding: var(--space-4);
color: var(--color-primary);
```

This indirection is what makes per-tenant theming possible without changing component code.

### Adding a Token

When a design needs a value the tokens can't express, the token is added here, at the source, and never as a raw value in a component, a module's stylesheet or a copy of the design system (Pablo, 2026-12-19). Look at the scale first: a new token is for a value no existing step reaches. Name it on the scale, as the next step of its family in the family's unit (`--radius-2xl` after `--radius-xl`), or as a role token (`--brand-field`) when the value has one job. Add it to `site-wf/assets/tokens.css` with its dark, high-contrast and reduced-motion values where the family has them, show it in a `site-wf` sample, and add its line to the family's table in this document. A component reads it only after the platform has re-copied the design system. A client's skin can't add a token.

---

## Spacing

### Scale

An 8px base unit with a geometric scale. Every spatial value in the system — padding, margin, gap, component sizing — uses this scale.

| Token | Value | Use |
|-------|-------|-----|
| `--space-0` | 0px | Reset, collapsed states |
| `--space-px` | 1px | Borders, dividers |
| `--space-0.5` | 2px | Tight inline spacing |
| `--space-1` | 4px | Icon padding, badge spacing |
| `--space-2` | 8px | Compact internal padding, small gaps |
| `--space-3` | 12px | Default inline gap, list item padding |
| `--space-4` | 16px | Standard component padding, card padding |
| `--space-5` | 20px | Comfortable section padding |
| `--space-6` | 24px | Section gaps, form field spacing |
| `--space-8` | 32px | Large section gaps |
| `--space-10` | 40px | Page section spacing |
| `--space-12` | 48px | Major layout gaps |
| `--space-16` | 64px | Page margins (desktop) |
| `--space-20` | 80px | Large layout spacing |
| `--space-24` | 96px | Maximum component height reference |

### Usage Guidelines

- **Component internal padding:** `--space-3` (compact) or `--space-4` (standard)
- **Space between form fields:** `--space-6`
- **Space between sections:** `--space-8` or `--space-10`
- **Card padding:** `--space-4` (mobile) or `--space-6` (desktop)
- **Page margin (mobile):** `--space-4`
- **Page margin (desktop):** `--space-8` to `--space-16`

### Touch Targets

Minimum touch target size on mobile: **44x44px** (WCAG 2.1 AA). This is a hard floor — no interactive element can be smaller.

In field mode, touch targets increase to **48x48px** minimum. Field mode is designed for one-handed use in difficult conditions — larger targets reduce errors.

---

## Color

### Color Architecture

The color system has three layers:

1. **Primitive palette** — raw color values (hex codes). Not used directly in components. The neutrals are tokens of their own (below); the status and chart colours are written as hex in the semantic tokens.
2. **Semantic tokens** — named colors that describe their *purpose*, not their *hue*. These are what components reference.
3. **Skins** — a client's colours, which set the primary tokens and the brand tokens for light and for dark (`theming-strategy.md`).

### Neutrals

Twelve steps, from white to a near-black. Surfaces, text, borders, disabled states and info read them. Since 2026-12-27 they are cool (Pablo: away from the beige and the warm darks; they were warm from 2026-12-20). Steps 50 to 600 are a steel blue-grey at the lightness the warm steps had; steps 700 to 950 are pure grey, and deeper than the warm charcoal was. Light mode is tinted, then, and dark mode's surfaces are not, while dark mode's text (steps 100, 300 and 500) keeps the steel tint. Dark mode is never pure black: its darkest surface is `#080808`.

| Token | Value | Read by |
|-------|-------|---------|
| `--neutral-0` | `#FFFFFF` | Surface, raised surface (light); inverse text (light) |
| `--neutral-50` | `#F4F5F7` | Sunken surface (light) |
| `--neutral-100` | `#EAEDEF` | Disabled and info backgrounds (light); text (dark) |
| `--neutral-200` | `#DCE0E4` | Borders (light) |
| `--neutral-300` | `#B7BEC6` | Secondary text and info (dark) |
| `--neutral-400` | `#949EA8` | — (the hue the light control outlines are taken from) |
| `--neutral-500` | `#7E8A96` | Disabled text, the offline sync dot; tertiary text (dark) |
| `--neutral-600` | `#596470` | Secondary text and info (light) |
| `--neutral-700` | `#2B2B2B` | Borders (dark) |
| `--neutral-800` | `#191919` | Raised surface, disabled and info backgrounds (dark) |
| `--neutral-900` | `#101010` | Surface (dark) |
| `--neutral-950` | `#080808` | Text (light); sunken surface and inverse text (dark) |

Three roles sit off the scale because no step passes WCAG AA for them on every surface: light tertiary text (`#66727E`), light control outlines (`#848F9B`) and dark control outlines (`#656565`). Each light one is its nearest step's hue, darkened just enough to pass; the dark outline is a pure grey, as the dark surfaces are (Color Accessibility, below). Dark tertiary text was off the scale until 2026-12-27; on the deeper surfaces `--neutral-500` passes as it is.

### Semantic Color Tokens

| Token | Purpose | Default Value | Notes |
|-------|---------|--------------|-------|
| **Surface** | | | |
| `--color-surface` | Page/app background | `#FFFFFF` (`--neutral-0`) | |
| `--color-surface-raised` | Cards, panels, modals | `#FFFFFF` (`--neutral-0`) | Differentiated by its border (`--elevation-1` is none since 2026-12-20) |
| `--color-surface-sunken` | Inset areas, input backgrounds | `#F4F5F7` (`--neutral-50`) | Was `#f8fafc` until 2026-12-20, then warm until 2026-12-27 |
| `--color-surface-overlay` | Modal/drawer backdrops | `rgba(0,0,0,0.5)` | |
| **Text** | | | |
| `--color-text` | Primary text | `#080808` (`--neutral-950`) | Was `#0f172a` until 2026-12-20 |
| `--color-text-secondary` | Secondary/helper text | `#596470` (`--neutral-600`) | Was `#475569` until 2026-12-20 |
| `--color-text-tertiary` | Placeholder, disabled text | `#66727E` | Was `#94a3b8` until 2026-12-19 (2.56:1), then `#64748b`, then warm; since 2026-12-27 cool, 4.51:1 or more on every surface |
| `--color-text-inverse` | Text on dark backgrounds | `#FFFFFF` (`--neutral-0`) | |
| `--color-text-link` | Links | `--color-primary` | |
| **Primary** | | | |
| `--color-primary` | Primary actions, active states | `#C81E28` | Set by the client's skin. The default is the Demo skin's Rojo Demo (was `#2563eb` until 2026-12-20) |
| `--color-primary-hover` | Primary hover state | `#9A0B18` | Skin |
| `--color-primary-active` | Primary pressed state; the current nav item's text (light) | `#6D020C` | Skin |
| `--color-primary-subtle` | Primary backgrounds, badges, the current nav item's fill | `#FFF4F3` | Skin |
| `--color-on-primary` | Text on primary | `#FFFFFF` | Skin; the skin must hold 4.5:1 on primary, hover and active |
| **Brand strip** | | | |
| `--brand-field` | The brand strip's ground (`Layout/BrandStrip`) | `#C81E28` | New 2026-12-20. Skin (`field`) |
| `--brand-on-field` | The organization's name and its one-colour logo on the strip | `#FFFFFF` | New 2026-12-20. Skin (`on-field`); 4.5:1 on the field |
| `--brand-mark` | The Onda Corta round mark on the strip | `#FFFFFF` | New 2026-12-20. Skin (`mark`); 3:1 on the field |
| **Status** | | | |
| `--color-success` | Success states, confirmations | `#15803d` | Was `#16a34a` until 2026-12-19 (3.3:1); now 4.5:1 or more as text |
| `--color-success-subtle` | Success backgrounds | `#f0fdf4` | |
| `--color-warning` | Warnings, attention needed | `#b45309` | Was `#d97706` until 2026-12-19 (3.2:1); now 4.5:1 or more as text |
| `--color-warning-subtle` | Warning backgrounds | `#fffbeb` | |
| `--color-error` | Errors, destructive actions | `#d42525` | Was `#dc2626` until 2026-12-19 (4.4:1 on its subtle background) |
| `--color-error-subtle` | Error backgrounds | `#fef2f2` | |
| `--color-info` | Informational | `#596470` (`--neutral-600`) | Neutral since 2026-12-20, because blue is a party's colour (was `#2563eb`) |
| `--color-info-subtle` | Info backgrounds | `#EAEDEF` (`--neutral-100`) | Was `#eff6ff` until 2026-12-20 |
| **Interactive** | | | |
| `--color-border` | Default borders | `#DCE0E4` (`--neutral-200`) | Was `#e2e8f0` until 2026-12-20 |
| `--color-border-strong` | Emphasized borders | `#848F9B` | Was `#cbd5e1` until 2026-12-19 (1.5:1), then `#8391a6`, then warm; since 2026-12-27 cool, 3.02:1 or more on every surface |
| `--color-border-focus` | Focus rings | `--color-primary` | |
| `--color-input-border` | Form input borders | `#848F9B` | Was `#cbd5e1` until 2026-12-19 (1.5:1), then `#8391a6`, then warm; since 2026-12-27 cool, 3.02:1 or more on every surface |
| `--color-disabled` | Disabled backgrounds | `#EAEDEF` (`--neutral-100`) | |
| `--color-disabled-text` | Disabled text | `#7E8A96` (`--neutral-500`) | Disabled controls are exempt from WCAG 1.4.3 |
| `--color-skeleton` | Loading placeholders (`.skel`) | `#EAEDEF` (`--neutral-100`) | New 2026-12-21. Until then `.skel` read `--color-disabled`, which in dark mode is the raised surface's own colour, so the bars vanished on a card or a panel. Dark `#3C3C3C`: 1.59:1 on the raised surface, 1.72:1 on the surface. A shape that holds a place, not a control, so no 3:1 target |
| **Sync/Connectivity** | | | |
| `--color-sync-connected` | Online/synced | `#16a34a` | Green dot |
| `--color-sync-stale` | Connected but stale | `#d97706` | Amber |
| `--color-sync-offline` | Offline | `#7E8A96` (`--neutral-500`) | Grey |
| `--color-sync-error` | Sync error | `#dc2626` | Red |
| **Data Visualization** | | | |
| `--color-chart-1` through `--color-chart-8` | Chart series | Sequential palette | Distinguishable in colorblind simulations |

### Color Accessibility

- **Text contrast:** All text meets WCAG 2.1 AA minimum — 4.5:1 for normal text, 3:1 for large text (18px+ or 14px+ bold).
- **UI component contrast:** Interactive elements (buttons, inputs, icons) meet 3:1 against adjacent colors.
- **No color-only encoding:** Every piece of information conveyed by color is also conveyed by text, icon, or pattern. A red badge also has "Error" text. A green dot also has "Connected" text (or tooltip).
- **Colorblind safety:** The data visualization palette is tested against deuteranopia, protanopia, and tritanopia simulations. Status colors (success/warning/error) use hue + luminance differentiation, not hue alone.
- **Dark mode:** All tokens have dark mode equivalents. See `theming-strategy.md`.
- **Checked by script:** every text and outline token is measured against the three surfaces in both modes (WCAG 2.x relative luminance) whenever its value changes. On 2026-12-27, with the cool neutrals, the tightest pairs were light tertiary text on the sunken surface (4.51:1), light control outlines on the sunken surface (3.02:1) and dark control outlines on the raised surface (3.02:1).

### High Contrast Mode

For users who need maximum contrast (setting in accessibility preferences):
- All borders become `2px solid` instead of `1px solid`
- Text colors collapse to two values: primary text (`#000000`) and secondary text (`#333333`)
- Background colors collapse to `#ffffff` and `#f5f5f5`
- Focus rings become `3px solid` with offset
- All subtle background colors become more pronounced

---

## Typography

### Font Stack

```css
--font-sans: 'Red Hat Text', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
             'Helvetica Neue', Arial, 'Noto Sans', sans-serif,
             'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji';
--font-display: 'Red Hat Display', var(--font-sans);
--font-mono: 'Red Hat Mono', ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas,
             'DejaVu Sans Mono', monospace;
```

**The Red Hat family (Pablo, 2026-12-20).** Red Hat Text sets the interface, Red Hat Display the headings (it is drawn for 20 px and up; `wf.css` gives it to page, module and widget headings, metrics and `.t-xl` upward, tracked at −0.02em), and Red Hat Mono code and addresses. The files are the upstream variable fonts, unmodified, self-hosted beside `tokens.css` in `site-wf/assets/fonts/` with their licence (SIL Open Font License 1.1, Reserved Font Name "Red Hat"). Subsetting would make them smaller but would modify files whose name is reserved, so they ship whole. No request leaves the origin for a font. The three upright files weigh about 108 KB together; the italics load only where italic text is drawn. `font-display: swap` shows the system font until they arrive.

The system stack stays behind them. Red Hat covers Latin, so Thai, Devanagari and Arabic text still falls through to the system fonts, as the paragraphs below describe.

REVISIT: ADR-011 (§ System font stack, no custom fonts) and the paragraphs below still give the reasons for loading no web font. The base replaces that choice in the design system; ADR-011 itself is unchanged.

*Kept so the reversal is visible:*

**Why system fonts:** Zero font loading. No network requests, no FOIT/FOUT, no layout shift. The text renders instantly with the font the device already has — critical for low-end phones on slow connections where a custom font download adds seconds to first contentful paint. System fonts also have the best native script support: San Francisco on Apple, Segoe UI on Windows, Roboto on Android, and Noto Sans as a broad Unicode fallback covering Latin, Thai, Hindi, Arabic, and Portuguese diacritics natively.

**No custom fonts, no Google Fonts dependency.** This is a deliberate constraint. Every device in our target markets ships with a high-quality system sans-serif that's optimized for that device's screen. Loading a web font to override it trades performance for brand control — and there's no brand yet. If a brand typeface is adopted later, it can be added to the front of the stack without changing any component code.

**Script coverage:** System font stacks handle multi-script rendering natively. `system-ui` on Android resolves to Roboto for Latin and Noto Sans Thai/Devanagari/Arabic for those scripts. On iOS, San Francisco delegates to platform-appropriate fonts per script. No language-specific font overrides are needed — the OS handles it.

### Type Scale

A modular scale based on a 1.25 ratio (major third), anchored at 16px body text.

| Token | Size | Line Height | Weight | Use |
|-------|------|-------------|--------|-----|
| `--text-xs` | 12px | 16px | 400 | Badges, captions, timestamps |
| `--text-sm` | 14px | 20px | 400 | Helper text, secondary labels, table cells |
| `--text-base` | 16px | 24px | 400 | Body text, form inputs, list items |
| `--text-lg` | 18px | 28px | 500 | Emphasized body, card titles |
| `--text-xl` | 20px | 28px | 600 | Section headings, dialog titles |
| `--text-2xl` | 24px | 32px | 600 | Page titles, dashboard widget headers |
| `--text-3xl` | 30px | 36px | 700 | Major headings |
| `--text-4xl` | 36px | 40px | 700 | Dashboard hero metrics |
| `--text-5xl` | 48px | 48px | 700 | Fundraising thermometer total, election night results |
| `--text-6xl` | 60px | 60px | 700 | Display (new 2026-12-20) |
| `--text-7xl` | 72px | 72px | 700 | Display (new 2026-12-20) |
| `--text-8xl` | 96px | 96px | 700 | Display (new 2026-12-20) |

### Font Weights

| Token | Weight | Use |
|-------|--------|-----|
| `--font-normal` | 400 | Body text, most content |
| `--font-medium` | 500 | Emphasized text, navigation items, form labels |
| `--font-semibold` | 600 | Headings, button text, card titles |
| `--font-bold` | 700 | Major headings, hero metrics |

### Typography Rules

- **Line length:** Maximum 75 characters per line for body text (readability). On desktop, content areas constrain width; on mobile, full-width is acceptable at mobile font sizes.
- **Paragraph spacing:** `--space-4` between paragraphs.
- **Heading spacing:** `--space-8` above headings, `--space-3` below (more space above to separate from previous content, less below to connect with following content).
- **No text smaller than 12px.** Even for captions and timestamps, 12px is the floor. On low-resolution mobile screens, smaller text is unreadable.
- **Field mode type sizes:** Body text in field mode is `--text-lg` (18px) minimum. Form labels are `--text-base` (16px). Response option buttons use `--text-lg`. Larger than standard because field volunteers may be reading in poor conditions.

---

## Grid

### Desktop Layout Grid

```
┌──────────────────────────────────────────────────────────────┐
│  Sidebar (240px / 64px)  │  Content (fluid)                  │
│                          │                                    │
│                          │  ┌──────────────────────────────┐ │
│                          │  │  12-column grid               │ │
│                          │  │  Column gap: --space-6 (24px) │ │
│                          │  │  Max width: 1280px            │ │
│                          │  │  Margin: auto (centered)      │ │
│                          │  └──────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
```

- **Sidebar width:** 240px expanded, 64px collapsed (persisted preference)
- **Content area:** Fluid, fills remaining space
- **Content grid:** 12 columns within the content area
- **Column gap:** `--space-6` (24px)
- **Content max-width:** 1280px (centered in the content area when viewport exceeds this)
- **Content padding:** `--space-8` on each side

### Mobile Layout Grid

```
┌──────────────────────────────┐
│  Full-width content           │
│                               │
│  4-column grid                │
│  Column gap: --space-4 (16px) │
│  Page margin: --space-4 (16px)│
│                               │
└──────────────────────────────┘
```

- **No sidebar** — full-width content
- **4 columns** within the content area
- **Column gap:** `--space-4` (16px)
- **Page margin:** `--space-4` (16px) on each side

### Tablet Grid

- **8 columns**
- **Column gap:** `--space-4` (16px)
- **Sidebar:** collapsed by default, expandable as overlay

### Common Layout Patterns

| Pattern | Desktop Columns | Tablet | Mobile |
|---------|----------------|--------|--------|
| Full-width content | 12 | 8 | 4 |
| Content + sidebar detail | 8 + 4 | 5 + 3 | Stacked (full + full) |
| Two-column form | 6 + 6 | 4 + 4 | Stacked |
| Three-column dashboard | 4 + 4 + 4 | 4 + 4 (third wraps) | Stacked |
| Settings page | 3 (nav) + 9 (content) | Full (tabs instead of nav) | Full |

### Loose Panels

Core's sidebar is a *loose panel*: a raised surface with a hairline edge and `--radius-2xl` corners, standing on the sunken surface, which is called the *ground*. The ground shows for `--panel-gap` between a panel and the window's edge, between two panels, and under the last one. On a phone the tab bar is a loose panel too. **Decided** (Pablo, 2026-12-21) for the design system; the decisions are in the platform's plan, `Onda-Corta/Greengrass` → `docs/plans/core-panels-v1.md`.

**The module has no panel. Decided** (Pablo, 2026-12-22), in two rules:

1. **The module's header is a small title on the ground**, with no surface and no rule under it: the module's section and a chevron, the module's name with its badges, and its description (`Layout/ModuleHeader`). The page under it draws no title and no breadcrumb of its own.
2. **The module's content stands on the ground**, in line with the header's text and `--panel-gap` apart. Every panel in it takes the loose panel's corners, `--radius-2xl`: cards, the split view, banners, a tool's own bordered boxes.

The module scrolls as one piece, header and footer included, from the window's top edge to its bottom edge (on a phone, to the tab bar), so nothing cuts its content but the window. *Kept so the reversal is visible:* from 2026-12-21 to 2026-12-22 the module was itself a loose panel, with its header and its content inside (the platform plan's decision 1), and cards took `--radius-lg`.

| Token | Value | Use |
|-------|-------|-----|
| `--panel-gap` | 16px; 8px under 768px | The ground around a loose panel |

- **A panel is as tall as its content.** It ends after its last row and its foot, and the ground shows under it. A tool that lays itself out to the height (the Monitor's day grid) takes what the window leaves instead, down to its own minimum; under that, the module scrolls.
- **Flat beside another panel.** A loose panel next to another is edged by `--color-border` and has no shadow. One that sits over another, as the open sidebar does over the module from 768 to 1023 px with the scrim under it, takes `--elevation-3`.

---

## Elevation

Elevation (shadow depth) communicates layering — what's on top of what.

| Token | Shadow | Use |
|-------|--------|-----|
| `--elevation-0` | none | Flat elements, table rows |
| `--elevation-1` | none | Cards, raised surfaces. Was `0 1px 2px rgba(0,0,0,0.05)` until 2026-12-20: in the base, cards and the sidebar sit flat, edged by `--color-border`, in both modes |
| `--elevation-2` | `0 2px 4px rgba(0,0,0,0.1)` | Dropdowns, popovers |
| `--elevation-3` | `0 4px 8px rgba(0,0,0,0.1)` | Modals, drawers, floating panels |
| `--elevation-4` | `0 8px 16px rgba(0,0,0,0.15)` | Toasts, snackbars |

### Rules

- **Cards** use `--elevation-1`. On hover (if interactive), they gain `--elevation-2`.
- **Dropdowns and popovers** use `--elevation-2`.
- **Modals and drawers** use `--elevation-3`.
- **Toasts** use `--elevation-4` (highest — they float above everything).
- **Sidebar** uses `--elevation-1` on desktop. On mobile (as overlay), `--elevation-3`.
- **No elevation stacking** — if a modal contains a dropdown, the dropdown uses `--elevation-3` (same as modal, but rendered above via z-index), not `--elevation-5`.

---

## Borders and Radius

| Token | Value | Use |
|-------|-------|-----|
| `--radius-none` | 0px | No rounding (table cells, some inputs) |
| `--radius-sm` | 2px | Badges, tags, small elements (4px until 2026-12-20) |
| `--radius-md` | 4px | Buttons, inputs (6px until 2026-12-20) |
| `--radius-lg` | 6px | Modals, drawers (8px until 2026-12-20; cards too until 2026-12-22) |
| `--radius-xl` | 8px | Dialog boxes, floating panels (12px until 2026-12-20) |
| `--radius-2xl` | 16px | A panel that stands free of its container, with the module's ground around it; first use, the Builder flow's sliding panel (new; Pablo, 2026-12-19: 16, not 24). Since 2026-12-21, every loose panel (Grid § Loose Panels). Since 2026-12-22, every panel on the ground: cards, the split view, banners |
| `--radius-full` | 9999px | Avatars, pill badges, circular buttons |

### Rules

- **Buttons:** `--radius-md`
- **Input fields:** `--radius-md`
- **Cards and every other panel on the ground:** `--radius-2xl` (Pablo, 2026-12-22; `--radius-lg` until then)
- **Modals:** `--radius-xl` (top corners only on mobile bottom sheets)
- **Loose panels:** `--radius-2xl`
- **Avatars:** `--radius-full`
- **Tags/badges:** `--radius-sm`

---

## Iconography

### Icon System

- **Icon library:** Lucide Icons (open-source, MIT license, consistent 24px grid, 1000+ icons). Self-hosted, no external dependency.
- **Default size:** 20px (within a 24px bounding box for touch target padding)
- **Stroke width:** 1.5px (matches the Inter font's visual weight at body sizes)

<!-- REVISIT: the stroke weight is justified as matching "the Inter font's visual weight",
but this document and ADR-011 both reject Inter in favour of the system font stack. -->

### Icon Sizes

| Token | Size | Use |
|-------|------|-----|
| `--icon-xs` | 14px | Inline with small text, badge icons |
| `--icon-sm` | 16px | Inline with body text, form field icons |
| `--icon-md` | 20px | Navigation items, button icons, list item icons |
| `--icon-lg` | 24px | Section headers, standalone icons |
| `--icon-xl` | 32px | Feature icons, empty state illustrations |
| `--icon-2xl` | 48px | Hero illustrations, onboarding |

### Icon Rules

- **Directional icons mirror in RTL.** Arrows, chevrons, and directional indicators flip horizontally in RTL mode. Non-directional icons (checkmarks, stars, etc.) do not flip. The icon component handles this via CSS logical property awareness.
- **Color follows text.** Icons inherit the color of adjacent text by default. Override only for status indicators (green checkmarks, red errors).
- **No decorative icons.** Every icon conveys meaning or aids navigation. Icons are paired with text labels (except in icon-only buttons, which require a tooltip/aria-label).
- **Field mode icons:** Minimum `--icon-lg` (24px). Most action icons use `--icon-xl` (32px) for easier tapping.

---

## Motion

### Transition Defaults

| Token | Duration | Easing | Use |
|-------|----------|--------|-----|
| `--duration-fast` | 100ms | ease-out | Hover states, focus rings |
| `--duration-normal` | 200ms | ease-in-out | Tab switches; the detail panel and the notification drawer opening and closing |
| `--duration-slow` | 300ms | ease-in-out | Modal open/close, drawer slide |
| `--duration-slower` | 500ms | ease-in-out | Page transitions, large element animations |
| `--duration-panel` | 600ms | `--easing-panel` | A loose panel that travels its own width: the sidebar narrowing to the rail, the Builder's crossing panel |
| `--duration-menu` | 520ms | `--easing-panel` | The principals panel, the account's rows, the phone's navigation |
| `--duration-fold` | 280ms | `--easing-panel` | A sidebar section folding and unfolding |

The last three durations and `--easing-panel`, `cubic-bezier(.6, 0, .2, 1)`, are **Decided** (Pablo, 2026-12-21) for Core's loose panels, at the values he judged in the prototypes: at 500ms the Builder's crossing panel read as abrupt, and the curve, which brakes for longer than it takes to start, is the one he approved there. Until that date panels opened and closed on `--duration-normal`; the detail panel and the notification drawer still do (`navigation-shell.md` § Interaction Specifications). The three are 0ms under reduced motion, as every duration is, and fall to `--duration-fast` in field mode, as `--duration-normal` and `--duration-slow` do. The tokens run in the sample `site-wf/shell/motion-tokens.html`.

### Motion Rules

- **Respect `prefers-reduced-motion`.** When the user's OS is set to reduce motion, all transitions are instant (duration: 0ms). This is not optional — it's an accessibility requirement.
- **No bouncing, no spring physics.** Motion is functional, not playful. Elements move to communicate state changes (panel opening, item added/removed, loading), not to entertain.
- **Transforms, not wipes.** Things translate, rotate or change opacity, and a box changes size continuously. Nothing is revealed or hidden by a clip: a panel that crosses another pushes it along, and the only edges that cut anything are the window's and a panel's own. **Decided** (Pablo, 2026-12-21), with the two rules below.
- **A panel is as tall as its content** (Grid § Loose Panels). When its content changes, its height follows continuously.
- **A coloured strip never changes size abruptly.** The brand strip keeps its height when the sidebar narrows to the rail. A band of colour that has to change size does it continuously, on the clock of whatever moves it.
- **Field mode: minimal motion.** In field mode, transitions are reduced to `--duration-fast` or eliminated. Volunteers are moving quickly — the UI should keep up.
- **Loading indicators:** Subtle pulse or rotation, not complex animations. The sync icon rotates; skeleton loaders pulse. That's the extent of animated loading states.
- **No entrance animations on page load.** Content appears immediately. Staggered entrance animations waste time and slow perceived performance — the opposite of what low-end devices need.

---

## Z-Index Scale

A constrained z-index scale to prevent z-index wars:

| Token | Value | Use |
|-------|-------|-----|
| `--z-base` | 0 | Default content |
| `--z-raised` | 10 | Sticky headers, floating action buttons |
| `--z-dropdown` | 20 | Dropdowns, popovers, tooltips |
| `--z-sidebar` | 30 | Sidebar (when overlaying content on mobile) |
| `--z-modal` | 40 | Modals, drawers |
| `--z-toast` | 50 | Toast notifications |
| `--z-overlay` | 60 | Modal backdrops |
| `--z-panic` | 100 | Panic button lock screen (always on top) |

---

## Density

The design system supports two density modes to accommodate different contexts:

| Mode | Use | Differences |
|------|-----|-------------|
| **Default** | Mobile, field mode, volunteer-facing | Larger touch targets (44px+), more spacing, larger text |
| **Compact** | Desktop admin, data-heavy screens | Smaller row heights (36px), tighter spacing, data tables fit more on screen |

Density is not user-configurable — it's determined by the device and context:
- **Mobile:** always default density
- **Field mode:** always default density
- **Desktop:** compact density for list views and data tables, default density for forms and content areas

---

## Open Questions

1. **Icon customization.** Should tenants be able to customize the icon set (e.g., replacing the default "person" icon with a culturally appropriate alternative)? Low priority but relevant for global south contexts.

2. **Print styles.** Should the design system include print-specific tokens? Some screens may be printed (compliance reports, year-end statements, event check-in sheets). Print tokens would strip color, adjust spacing for paper, and use serif fonts for readability.

<!-- Resolved 2026-12-20: the default palette was generic (blue primary, slate neutrals) until the Onda Corta base replaced it with warm neutrals and the Demo skin's red. The neutrals went cool on 2026-12-27. -->
<!-- REVISIT: The data visualization color palette (chart-1 through chart-8) needs finalization with a colorblind-safe sequential and categorical palette. Consider using established palettes like ColorBrewer or Tableau's. -->
