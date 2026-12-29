# Component Inventory

## Purpose

This document catalogs the component categories, naming conventions, and state definitions for the GreenGrass design system. It bridges the gap between the design foundations (tokens, spacing, color) and the actual UI elements built from them.

This is not a component library — it's an inventory of what needs to be built. Implementation details (Svelte component APIs, prop definitions) come during development. This document ensures the design system covers every pattern identified in the pattern catalog (pattern-catalog.md) with a consistent component vocabulary.

## Naming Conventions

### Component Names

Components use PascalCase, prefixed by category:

```
Category/ComponentName
```

Examples: `Button/Primary`, `Form/TextInput`, `Layout/Sidebar`, `Data/Table`.

### Variant Naming

Variants use descriptive suffixes:

```
Button/Primary
Button/Secondary
Button/Ghost
Button/Danger
```

### State Naming

States follow a standard vocabulary:

| State | Description |
|-------|-------------|
| `default` | Normal resting state |
| `hover` | Mouse over (desktop only) |
| `focus` | Keyboard focus (visible focus ring) |
| `active` | Being pressed/clicked |
| `disabled` | Non-interactive, greyed out |
| `loading` | Waiting for async operation |
| `error` | Validation failure or error state |
| `selected` | Currently selected (in a list, toggle, etc.) |
| `expanded` | Collapsible element is open |
| `collapsed` | Collapsible element is closed |
| `offline` | Feature unavailable due to connectivity |
| `empty` | No data to display |

---

## Component Categories

### 1. Primitives

The lowest-level building blocks. Used inside other components, rarely used directly in page layouts.

| Component | Description | States |
|-----------|-------------|--------|
| `Icon` | Renders Lucide icons at standard sizes. Handles RTL mirroring for directional icons. | default |
| `Badge` | Small label for counts, statuses, tags. | default, variants: status (success/warning/error/info), count, tag, live (`.badge-live`: two dots in the primary colour and the word, no status colour; 2026-12-20) |
| `Avatar` | User/org photo or initials. Circular. | default, sizes: sm/md/lg/xl |
| `Divider` | Horizontal or vertical separator line. | default, with-label |
| `Spinner` | Loading indicator. Respects reduced-motion. | default |
| `Skeleton` | Placeholder for loading content. | text, circle, rectangle |
| `Tooltip` | Contextual text on hover/tap. | default |
| `VisuallyHidden` | Screen-reader-only text. | default |

### 2. Typography

Text rendering components with built-in semantic HTML and token application.

| Component | Description | Variants |
|-----------|-------------|----------|
| `Heading` | h1-h6 with appropriate token sizing. | level: 1-6 |
| `Text` | Body text with size/weight/color variants. | size: xs/sm/base/lg, weight: normal/medium/semibold |
| `Label` | Form field labels. Associates with input via `for`. | default, required |
| `HelpText` | Below-field explanatory text. | default, error |
| `Link` | Anchor text with appropriate color and underline behavior. | default, external |
| `Code` | Inline or block code with monospace font. | inline, block |
| `Timestamp` | Relative time display ("2 min ago"). Auto-updates. | default |

### 3. Buttons

Interactive elements that trigger actions.

| Component | Description | States |
|-----------|-------------|--------|
| `Button/Primary` | Main CTA. Filled background with primary color. | default, hover, focus, active, disabled, loading |
| `Button/Secondary` | Secondary action. Outlined style. | same |
| `Button/Ghost` | Tertiary action. Text-only, no background. | same |
| `Button/Danger` | Destructive action. Red styling. Requires confirmation for critical actions. | same |
| `Button/Icon` | Icon-only button. Requires aria-label. | same |
| `Button/Group` | Horizontal group of related buttons. | default |
| `Button/FloatingAction` | Mobile FAB for primary actions. | default, expanded (with sub-actions) |
| `Button/FieldAction` | Large touch target button for field mode. Minimum 48px height. | default, active, disabled |

### 4. Forms

Data input components.

| Component | Description | States |
|-----------|-------------|--------|
| `Form/TextInput` | Single-line text input. | default, focus, error, disabled, with-icon, with-clear |
| `Form/TextArea` | Multi-line text input. Auto-grows. | default, focus, error, disabled |
| `Form/Select` | Single-selection dropdown. | default, focus, error, disabled, open |
| `Form/MultiSelect` | Multi-selection with chips. | same |
| `Form/Checkbox` | Boolean toggle (checked/unchecked). | default, checked, indeterminate, disabled |
| `Form/Radio` | Single selection from options. | default, selected, disabled |
| `Form/Toggle` | On/off switch. | default, on, disabled |
| `Form/DatePicker` | Date selection (calendar popup). | default, focus, error, range |
| `Form/TimePicker` | Time selection. | default, focus, error |
| `Form/NumberInput` | Numeric input with increment/decrement. | default, focus, error, disabled |
| `Form/CurrencyInput` | Currency-formatted input with symbol. | default, focus, error |
| `Form/PhoneInput` | Phone number with country code selector. | default, focus, error |
| `Form/FileUpload` | File selection with drag-and-drop. | default, dragging, uploading, complete, error |
| `Form/ColorPicker` | Color selection (for brand customization). | default, open |
| `Form/SearchInput` | Text input with search icon and clear button. | default, focus, loading, with-results |
| `Form/FieldGroup` | Groups related form fields with a label. Collapsible. | default, expanded, collapsed |

### 5. Layout

Structural components that organize page content.

| Component | Description | Notes |
|-----------|-------------|-------|
| `Layout/Shell` | The top-level app shell (header + sidebar + content). | Role-adaptive sidebar. See navigation-model.md. Superseded by `Layout/AppFrame` for Core's frame (2026-12-21); kept until consumers switch, and the corpus's wireframes still draw it (`.app`, `.hdr`, `.sb`). |
| `Layout/FieldShell` | Field mode shell (field header + task content + actions). | Full-screen takeover. |
| `Layout/PortalShell` | Supporter portal shell (minimal header + content). | Simplified navigation. |
| `Layout/WizardShell` | Wizard shell (progress header + step content + nav). | Replaces sidebar with steps. |
| `Layout/Page` | Page wrapper with title, breadcrumbs, and action area. | |
| `Layout/Section` | Content section with optional heading and divider. | |
| `Layout/Card` | Raised content container. | elevation-1 (none in the Onda Corta base: the card is edged by its border), hover: elevation-2. A panel on the ground, so `--radius-2xl` corners (Pablo, 2026-12-22; `--radius-lg` until then). |
| `Layout/Grid` | CSS grid wrapper with responsive column count. | 4/8/12 columns |
| `Layout/Stack` | Vertical stack with consistent gap. | gap: space-2 through space-8 |
| `Layout/Cluster` | Horizontal flex with wrapping and consistent gap. | |
| `Layout/SplitView` | Two-pane resizable layout (list + detail). | Desktop only. First built for the app frame's Strategy modules as `.split-view` in `site-wf/assets/wf.css`; see `/wf/shell/split-view`. Rows are a title and an optional note (two lines at most), can sit under folding group headers, and the chosen row carries `aria-current`. Under 768 px one pane shows at a time, with a link back to the list. REVISIT: that first version has a fixed split (list 4/12, detail 8/12), not a resizable one. A panel on the ground: `--radius-2xl` corners since 2026-12-22. |
| `Layout/DetailPanel` | Slide-out right panel for contextual detail. | Dismissable, resizable. |
| `Layout/ModuleHeader` | The header of a module of the app frame: a small title on the ground, with no surface and no rule under it (Pablo, 2026-12-22). Three lines at most: the module's section and a chevron, the module's name with its badges, and its one-sentence description (or the tool's address, where the frame shows one). The frame's actions sit at its end. The page under it draws no title and no breadcrumb of its own. | Its lines start at the top and it keeps the height of the three even when a module has no description, so the name and the content start at the same height in every module. It scrolls with the module's content. On a phone: section, name and badges, icon-only actions. Until 2026-12-22 it was a bar with the panel's surface and a rule under it. `.module-head` and `.module-head-crumb` in `site-wf/assets/wf.css`; see `/wf/shell/module-header`. |
| `Layout/ModuleToolbar` | A module's own controls, in one row under its header: its tabs at the start, its tools at the end. | In the frame it stands on the ground like the header, with no surface and no inline padding, so the tabs line up under the module's name; the hairline under the tabs stays (2026-12-22). A module with no controls of its own draws none. `.module-toolbar`. |
| `Layout/ModuleFooter` | The signature at the foot of every page of the app frame, after the module's content: «Hecho en el archipiélago de Puerto Rico 🇵🇷». Every module carries it, as every module carries its header, and so do the frame's own pages and the sign-in pages. | The rule: one line, verbatim and untranslated in every language, never fixed to the viewport, nothing drawn below it. A module framed inside another page draws none, since the frame already has one. The flag is the emoji, so it reads as "flag: Puerto Rico" to a screen reader. In the frame it stands on the ground with no rule above it (2026-12-22). `.module-foot` in `site-wf/assets/wf.css`; see `/wf/shell/module-header`. |
| `Layout/BrandStrip` | The strip at the top of the sidebar in the client's colours: the Onda Corta round mark (the button that switches pack within the client), the organization's logo, its name in two lines, and the collapse button. Added with the Onda Corta base (2026-12-20). | Reads `--brand-field`, `--brand-on-field`, `--brand-mark` and `--brand-logo`, which the client's skin sets. As tall as the module header beside it and never under `--header-height`, so their bottom edges share one line; on a phone, `--header-height`. The logo box is 36 px: a one-colour SVG drawn as a mask in the name's colour with no tile (`.is-mark`, address in `--brand-logo`). Without a logo of its own the strip draws Core's: the Onda Corta mark, the token's default (`site-wf/assets/brand/onda-corta.svg`, 2026-12-22), on the Demo red when there is no skin either. A full-colour logo, or an initial, goes in neutral ink on a white tile, never in the strip's colour. The mark is drawn at 14 px; its button runs the strip's full height and widens to `--touch-target-min` under a coarse pointer. `.brand-strip` in `site-wf/assets/wf.css`; see `/wf/shell/brand-strip`. Without the collapse button (core-panels, 2026-12-21): the strip of the one-layer `Navigation/Sidebar` (`.sidebar-strip`, the logo inside a `.brand-link`) is 71 px tall in both states; on the fold the round mark and the name fade and the logo slides to the rail's centre. With one principal the mark is drawn and is not a control. The strip with the collapse button is superseded by it (2026-12-21); kept until consumers switch. |
| `Layout/Panel` | The loose panel: a raised surface edged by a hairline, with `--radius-2xl` corners, set on the ground `--panel-gap` from everything. Added for Core's loose panels (2026-12-21). | As tall as its content, unless it is a tool's panel that fills the height. No shadow beside another panel; `--elevation-3` when it sits over one (`.is-over`). `Layout/Card` is a panel of a page's content and shares its corners since 2026-12-22. `.loose-panel` in `site-wf/assets/wf.css`; see `/wf/shell/desktop`. |
| `Layout/AppFrame` | Core's frame: the ground, the sidebar as a loose panel, the module standing on the ground with no panel of its own (Pablo, 2026-12-22), and the three numbers that move them (the sidebar's fold, the principals panel, the account; on a phone, the navigation). Added for Core's loose panels (2026-12-21). | The states are attributes on `.frame`: `data-sidebar`, `data-open`, `data-nav`. The module is one scrolling piece from the window's top edge to its bottom edge, header and footer included; its page has no padding and sets its blocks `--panel-gap` apart. On the fold the module's content moves by a transform. From 768 to 1023 px the open sidebar goes over the module with today's scrim. A tool that lays itself out to the height takes what the window leaves (`.is-fill`). A second arrangement for a tool made of panels (`.is-panels`): the header on the ground, as everywhere, and the tool's panels under it, which scroll instead of the module. Until 2026-12-22 the module was a loose panel (`.frame-module-ground`, removed). Durations are 0 under reduced motion; without `@property` each state changes at once. `.frame` in `site-wf/assets/wf.css`; see `/wf/shell/desktop` and `/wf/shell/desktop-panels`. |
| `Layout/Cross` | The crossing stage: a first view, a loose panel that changes sides, and a second view, side by side as one strip. On the cross the strip slides by the first view's width plus the gap, so the first view leaves by the inline-start edge as the second enters from the other, and the panel ends where the first view was. First built for the Builder (`Onda-Corta/Greengrass` → `docs/plans/core-panels-v1.md`, decisions 11, 13, 14, 20 and 22, 2026-12-21). | One number, `--x` on `.cross`, on `--duration-panel` and `--easing-panel`. A push, never a wipe: only the stage's own edge cuts anything. The panel is as tall as its content at every instant, because each part of it that changes height is a `calc()` of `--x`; its head and foot hold a before and an after layer whose opacities sum to 1. The stage takes its height from the page (a tool that fills the height gives it the available height). Under 768 px the three are screens that push on the same clock (`--v`), and before the cross the panel is a sheet that rises from the stage's foot (`--s`, `--duration-menu`); crossing from that sheet runs its exit and the push together, in `--duration-panel`. Flips under `dir="rtl"`. Without `@property` the states change at once. `.cross` in `site-wf/assets/wf.css`; see `/wf/shell/cross` and `/wf/shell/motion`. |

### 6. Navigation

Components that help users move through the application.

| Component | Description | Notes |
|-----------|-------------|-------|
| `Nav/Sidebar` | Desktop sidebar with role-adaptive sections. | Collapsible, grouped items. Superseded by `Navigation/Sidebar` (2026-12-21); kept until consumers switch (`.sb`, `.rail-item`, `.flyout`). |
| `Nav/SidebarItem` | Individual navigation item in sidebar. | default, active, with-badge, disabled (offline) |
| `Nav/SidebarSection` | Collapsible group header in sidebar. | expanded, collapsed |
| `Nav/BottomTabBar` | Mobile bottom navigation. Role-adaptive tabs. | In Core's frame it is drawn inside `Navigation/TabBar`, as a loose panel (2026-12-21). |
| `Nav/BottomTab` | Individual tab in the bottom bar. | default, active, with-badge |
| `Nav/Breadcrumb` | Breadcrumb trail for deep navigation. | |
| `Nav/Pagination` | Page navigation for lists. | |
| `Nav/StepIndicator` | Wizard/process step indicator. | pending, active, complete, error |
| `Nav/StepTrack` | Where a person is in a long guided flow, what is done, what waits and how much is left: a bar per chapter and one circle per step of the current chapter, with a labelled button that leaves. Added for Brand DNA's onboarding (2026-12-26). | done, to confirm, left for later, untouched, current: each has its own mark (solid; a ring with a dot; a ring with a dash; an empty ring; 4 px larger, underlined and in the primary colour), never colour alone. It isn't `Nav/StepIndicator`: that one's 32 px dots carry a label each and can't hold 75 steps, so it stays as it is for short processes. The top row holds the step («Paso 22 de 75»), the place in its chapter, the four counts, a note when the count will grow, and «Salir», always with its word and always at the row's end. The circles aren't controls: the map is one image with one sentence for a screen reader. It answers to its own width with a container query, and nothing in it moves. The form is the same at every width; a narrower track drops the other chapters' counts, then their names. The other chapters' marks aren't drawn, so the flow needs a list of its steps that shows each one's state. Its action bar is `.wz-foot` with `.step-foot`: «Anterior» at the start, skip and confirm at the end, stuck to the foot of what scrolls. `.step-track` in `site-wf/assets/wf.css`; see `/wf/shell/step-track`. **The panel's header (2026-12-29, Pablo's board):** a flow may instead draw each step as one panel (`.step-panel`) whose first row (`.step-head`) is all the navigation: «Sesión activa» and the step; a dot per section, with the section the person is in opened into its steps (two sizes; a tint is done, larger and in the full colour is the current one, the outline alone is not done, and a section with something left is half filled); and the controls, always in this order: «Cancelar», «Grabar y salir», «Saltar», «Grabar y seguir». No labels, counts, bars or action bar. Each dot is a link to its step, or to its section's first one, named for a screen reader, at least 24 px wide and a touch target tall under a coarse pointer. The dots take a row of their own under 1,320 px of panel, so they are in the same place on every step. Brand DNA's onboarding uses it on every step; the track above stays for the flow's list of steps. See `/wf/shell/step-panel`. |
| `Nav/Tabs` | Horizontal tab bar for content sections. | |
| `Nav/Tab` | Individual tab. | default, active, disabled |
| `Navigation/Sidebar` | Core's sidebar as one loose panel that narrows from 272 to 64 px: the brand strip, the sections, and `Navigation/SidebarFoot`. Added for Core's loose panels (2026-12-21). | One number drives it (`--sidebar-fold`: 0 open, 1 rail), and its width, the rows' widths, the section heads' heights and the foot's height are each a `calc()` of it, so the panel's height follows. The rail is the same markup at the other end: every icon stays where it is and the labels fade, on `--duration-panel`. The rail shows the 15 module icons with section rules; each names itself in a tooltip (`.tooltip`) on hover and focus, and on a short screen the rail scrolls. Sections fold on `--duration-fold`: each row rises to the first row's place and fades. `.sidebar` in `site-wf/assets/wf.css`; see `/wf/shell/desktop` and `/wf/shell/desktop-collapsed`. |
| `Navigation/SidebarFoot` | The sidebar's foot: the account button, the collapse button beside it, and the account's rows, which unfold above the button. Added for Core's loose panels (2026-12-21). | The account has no panel: its rows rise out of the button on `--duration-menu`, the foot grows by their height and the navigation gives up the same height. The button cuts the name at about 18 characters; the full name is the first row, a title and not a control, and the button's tooltip. On the rail the collapse button slides under the avatar. `.sidebar-foot`. |
| `Navigation/PrincipalPanel` | The principals picker's groups (organization, candidacies, committees, brands) in a loose panel that enters from the inline-start edge. Added for Core's loose panels (2026-12-21). | Opened by the round mark, or by the logo on the rail. It moves the sidebar and the module toward the inline end by its own width, on `--duration-menu`. With one principal there is no panel: the mark is drawn and is not a control. `.principals` in `site-wf/assets/wf.css`; see `/wf/shell/desktop?open=principal`. |
| `Navigation/TabBar` | On a phone, the tab bar as a loose panel at the foot of the screen: four modules and «Más». Added for Core's loose panels (2026-12-21). | `--panel-gap` from the edges and from the module. «Más» brings the navigation in from the inline-start edge as a loose panel and moves the module toward the inline end, leaving a strip of it; the tab bar stays, with «Más» marked. `.tabbar-panel` around `.tabbar`; see `/wf/shell/mobile-more` and `/wf/shell/mobile-tabs`. |

### 7. Data Display

Components for presenting data.

| Component | Description | States |
|-----------|-------------|--------|
| `Data/Table` | Full-featured data table with sorting, selection, and actions. | default, loading, empty, error |
| `Data/TableRow` | Table row. | default, selected, hover, expanded (detail row) |
| `Data/List` | Vertical list of items (mobile-friendly alternative to table). | default, loading, empty |
| `Data/ListItem` | Individual list item. Tappable. | default, selected, with-actions |
| `Data/CardGrid` | Grid of cards (dashboard widgets, search results). | default, loading, empty |
| `Data/MetricCard` | Single KPI display (value + label + trend). | default, loading, positive-trend, negative-trend |
| `Data/Thermometer` | Goal progress bar. | default, with-label, complete |
| `Data/Chart` | Wrapper for chart components (line, bar, pie). | default, loading, empty, error |
| `Data/Timeline` | Chronological event list (activity feeds). | default, loading |
| `Data/TimelineItem` | Individual timeline entry. | default |
| `Data/EmptyState` | No-data placeholder with message and CTA. | per-context content |
| `Data/KeyValue` | Label-value pair for detail views. | default, inline, stacked |

### 8. Feedback

Components that communicate system status and user feedback.

| Component | Description | Notes |
|-----------|-------------|-------|
| `Feedback/Toast` | Transient notification at bottom (desktop) or top (mobile). | success, error, warning, info |
| `Feedback/Alert` | Persistent inline alert banner. | success, error, warning, info, dismissable |
| `Feedback/ProgressBar` | Determinate or indeterminate progress. | default, indeterminate |
| `Feedback/SyncIndicator` | Connectivity/sync status display. | connected, stale, syncing, offline, error |
| `Feedback/FieldSyncIndicator` | Enlarged sync display for field mode. | same states, larger |
| `Feedback/OfflineBadge` | Small badge indicating a feature is offline-unavailable. | default |
| `Feedback/FreshnessIndicator` | Data age display ("Last updated: 2 hours ago"). | current, stale, warning |

### 9. Overlays

Components that appear above the main content layer.

| Component | Description | Notes |
|-----------|-------------|-------|
| `Overlay/Modal` | Centered dialog. Focus-trapped. | sizes: sm/md/lg |
| `Overlay/Drawer` | Slide-out panel from edge. | direction: left/right, sizes: sm/md/lg |
| `Overlay/BottomSheet` | Mobile bottom sheet (slides up). | sizes: half/full |
| `Overlay/Dropdown` | Positioned below trigger element. | with-search option |
| `Overlay/Popover` | Positioned near trigger with arrow. | |
| `Overlay/ConfirmDialog` | Modal with confirm/cancel for destructive actions. | default, danger |
| `Overlay/NotificationDrawer` | Notification center slide-out. | |
| `Overlay/CommandPalette` | Search-everything overlay (Cmd+K). | |
| `Overlay/PanelSheet` | A sheet that rises from a loose panel's foot, inside the panel, over its rows: the Builder's «Añadir piezas». | One number, `--sh` on the panel (`.panel-sheet-host[data-panel-sheet="open"]`), on `--duration-menu` and `--easing-panel`. The sheet translates up from under the foot; the panel's edge is the only one that cuts it, and a scrim inside the panel covers what it leaves. A short panel grows continuously to the sheet's height, which the page measures once into `--panel-sheet-h`. `.panel-sheet` in `site-wf/assets/wf.css`; see `/wf/shell/cross`. |

### 10. Messaging

Components specific to the messaging system.

| Component | Description | Notes |
|-----------|-------------|-------|
| `Messaging/ConversationList` | List of conversations with preview. | default, filtered |
| `Messaging/ConversationItem` | Single conversation in the list. | default, unread, selected, muted |
| `Messaging/MessageBubble` | Individual message in a thread. | sent, received, system |
| `Messaging/MessageComposer` | Text input with send button and attachments. | default, with-attachments |
| `Messaging/ThreadIndicator` | Inline indicator that a message has a thread. | default, with-count |
| `Messaging/EncryptionBadge` | E2E encryption status indicator. | encrypted, unencrypted |
| `Messaging/VoiceMessage` | Voice message player (field contexts only). | default, playing |

### 11. Field Mode

Components specific to the field mode interface.

| Component | Description | Notes |
|-----------|-------------|-------|
| `Field/ShiftHeader` | Field mode header bar (sync, timer, recording indicator). | |
| `Field/TaskNav` | Previous/Next navigation with position counter. | |
| `Field/DoorCard` | Voter information card for canvassing. | default, visited, skipped |
| `Field/ResponseForm` | Script-driven response capture. | single-select, multi-select, text |
| `Field/ResponseOption` | Large tappable button for response options. | default, selected |
| `Field/MapView` | Offline-capable map for walk list visualization. | |
| `Field/WalkListItem` | Item in the walk list. | pending, complete, skipped, not-home |
| `Field/PanicButton` | Lock/panic button. Always accessible. | default |
| `Field/ShiftTimer` | Elapsed shift time display. | running, paused |
| `Field/EndShiftButton` | End shift action with confirmation. | default |

### 12. Dashboard

Components for dashboard widgets and metrics.

| Component | Description | Notes |
|-----------|-------------|-------|
| `Dashboard/WidgetGrid` | Responsive grid container for dashboard widgets. | |
| `Dashboard/Widget` | Base widget wrapper (title, content, action area). | default, loading, error, empty |
| `Dashboard/AlertWidget` | Widget showing items needing attention. | with-count, priority-sorted |
| `Dashboard/ActivityFeed` | Recent activity stream widget. | |
| `Dashboard/GoalProgress` | Fundraising/field goal thermometer widget. | |
| `Dashboard/MapWidget` | Embedded map visualization widget. | |
| `Dashboard/ElectionDayBanner` | "Election Day Active" persistent banner. | active, countdown |

### 13. Specialized

Components for specific features with unique interaction patterns.

| Component | Description | Notes |
|-----------|-------------|-------|
| `Special/CheckInTool` | Fast check-in interface with search and QR. | |
| `Special/CheckInItem` | Individual check-in list item. | pending, checked-in, absent |
| `Special/ApprovalCard` | Approval queue item with preview and actions. | pending, approved, rejected |
| `Special/ComparisonView` | Side-by-side record comparison (dedup). | |
| `Special/MergeControl` | Per-field merge decision (keep left/right/both). | |
| `Special/PipelineColumn` | Kanban column in pipeline views. | |
| `Special/PipelineCard` | Draggable card in pipeline views. | |
| `Special/ImportMapper` | Column mapping interface for data import. | |
| `Special/FilterBar` | Active filter display with chips and clear action. | |
| `Special/FilterPanel` | Full-screen filter configuration (mobile). | |
| `Special/SavedFilterSelector` | Dropdown for selecting saved filters. | |
| `Special/RideRequestCard` | GOTV ride request display. | pending, assigned, complete |
| `Special/IssueReportForm` | Poll watcher issue reporting (offline-capable). | |

---

## Component Composition Patterns

### Compound Components

Some UI patterns are composed of multiple components working together:

| Pattern | Components |
|---------|------------|
| **List View** | `Layout/Page` + `Special/FilterBar` + `Data/Table` (desktop) or `Data/List` (mobile) + `Nav/Pagination` + `Data/EmptyState` |
| **Detail View** | `Layout/Page` + `Layout/Card` + `Data/KeyValue` + `Nav/Tabs` + `Data/Timeline` |
| **Form Page** | `Layout/Page` + `Form/FieldGroup` (multiple) + `Button/Primary` + `Button/Secondary` |
| **Dashboard** | `Layout/Page` + `Dashboard/WidgetGrid` + `Dashboard/Widget` (multiple) |
| **Split View** | `Layout/SplitView` + `Data/List` (left) + `Layout/DetailPanel` (right) |
| **Wizard** | `Layout/WizardShell` + `Nav/StepIndicator` + step-specific content + `Button/Primary` + `Button/Secondary` |

### Slot Pattern

Components that accept child content use a slot pattern:

```
Layout/Card
  └── [slot: default] → any content
  └── [slot: header] → title + actions
  └── [slot: footer] → footer content
```

This composability means fewer specialized components and more flexible reuse.

---

## Component Count Summary

| Category | Count | Notes |
|----------|-------|-------|
| Primitives | 8 | Foundation elements |
| Typography | 7 | Text rendering |
| Buttons | 8 | Interactive triggers |
| Forms | 16 | Data input |
| Layout | 19 | Structure |
| Navigation | 15 | Movement |
| Data Display | 12 | Data presentation |
| Feedback | 7 | Status communication |
| Overlays | 9 | Layered elements |
| Messaging | 7 | Chat-specific |
| Field Mode | 10 | Field-specific |
| Dashboard | 7 | Dashboard-specific |
| Specialized | 13 | Feature-specific |
| **Total** | **~138** | |

Approximately **138 components** compose the entire design system. This is a moderately large system — comparable to mature design systems like Carbon (IBM) or Polaris (Shopify), reflecting the platform's breadth.

---

## Open Questions

1. **Component documentation.** Should each component have a dedicated documentation page (like Storybook stories) from day one, or document as components are built? Storybook-first ensures components are well-tested in isolation but adds development overhead.

2. **Animation components.** Should the design system include transition wrapper components (FadeIn, SlideUp) or handle all motion through CSS classes? Component-based transitions are more explicit but add to the component count.

3. **Chart library.** Which chart library should the `Data/Chart` component wrap? Options include Chart.js (lightweight, canvas-based), D3 (powerful, SVG-based, heavier), or a Svelte-native option like LayerCake. The choice affects bundle size and customization depth.

<!-- REVISIT: Component APIs (prop definitions, event signatures, slot contracts) are deferred to implementation. This inventory defines *what* exists; the implementation defines *how* each component works. -->
