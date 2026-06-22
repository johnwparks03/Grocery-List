# Handoff: "Pantry" Grocery List Redesign

## Overview
A warm, friendly visual redesign of the mobile grocery-list app. It keeps the **exact same data model, routes, and behavior** that already exist in the repo — this is a **restyle + light restructure**, not new functionality. Three screens are covered: **List**, **Stores**, **Categories**.

The defining moves vs. the current UI:
- Warm **cream canvas** + **soft white cards** instead of flat gray/white.
- **Olive green** primary (`#6b8e3e`) replacing the current bright green (`#16a34a`).
- On the **List** screen, each category becomes its own **rounded card** (rather than a full-bleed section with a sticky gray header).
- **Stores** rows gain a **monogram tile**; **Categories** rows gain a **color dot** that visually keys back to the List's category headers.
- Add-item / add-row bars use a **pill input + round olive "+" button**.

## About the Design Files
The files in this bundle are **design references created in HTML** — prototypes that show the intended look and layout. They are **not** production code to paste in. Your task is to **recreate these designs in the existing React + Vite + Tailwind v4 codebase**, reusing its established components, hooks, and Tailwind `@theme` token system.

The repo this targets: `johnwparks03/Grocery-List` (branch `master`). The design was built directly from that source, so component names and props below match what's already there.

Bundled files:
- `Pantry App — All Screens.dc.html` — the chosen direction, all three screens side by side. **This is the source of truth.**
- `Grocery List Directions (3 directions).dc.html` — the earlier 3-way exploration (Garden / Pantry / Crisp). Reference only; **Pantry was selected**.

> These `.dc.html` files are self-contained and open in any browser. They are static mockups — checkboxes, buttons, and rename/delete states are shown as visual states, not wired up.

## Fidelity
**High-fidelity.** Final colors, typography, spacing, radii, and shadows are specified below with exact values. Recreate pixel-faithfully using the codebase's existing Tailwind tokens and component structure. All values are mobile (≈390px-wide viewport).

---

## Design Tokens

Update the `@theme` block in **`src/index.css`**. The redesign is mostly a token swap plus a few new tokens. Suggested mapping:

| Token | Current | New (Pantry) | Used for |
|---|---|---|---|
| `--color-primary` | `#16a34a` | `#6b8e3e` | Active pills, check fills, add buttons, active nav |
| `--color-primary-dark` | `#15803d` | `#5a7a32` | Pressed states |
| `--color-surface` | `#ffffff` | `#fffdf9` | Cards |
| `--color-surface-alt` | `#f3f4f6` | `#f7f1e7` | App background (cream) |
| `--color-text` | `#111827` | `#3f3325` | Primary text (warm brown) |
| `--color-text-muted` | `#6b7280` | `#8a7a63` | Secondary text |
| `--color-border` | `#e5e7eb` | `#e7dcc7` | Card borders, dividers |
| `--color-danger` | `#ef4444` | `#c0573a` | Delete (warm terracotta-red) |

New tokens to add:
```css
--color-eyebrow: #a98d5f;     /* uppercase section labels above titles */
--color-tag-bg: #f1e7d5;      /* store-tag pill background */
--color-tag-text: #a98d5f;    /* store-tag pill text */
--color-faint: #b3a182;       /* counts, placeholder, struck-through items */
--color-divider: #f1e9da;     /* hairline divider inside cards */
--color-accent-warm: #cf8b4a; /* secondary category accent (e.g. Dairy dot) */
```

**Category dot palette** (used on Categories rows + List card headers — store as data or a lookup keyed by category):
`Produce #6b8e3e` · `Dairy #cf8b4a` · `Bakery #b9743f` · `Meat & Fish #a86b8e` · `Pantry #c8a23c` · `Frozen #5b9aa0`

**Store monogram tints** (Stores rows — tint bg + text, cycle if more stores):
`#eef2e3 / #6b8e3e` · `#f5ece0 / #cf8b4a` · `#e9eef4 / #5b7da6`

### Spacing / radius / shadow
- Screen horizontal padding: `22px` for headers, `18px` for card gutters.
- Card radius: **22px**. Add-bar pill + input radius: **999px**. Monogram tile / inline-edit field radius: **12px**. Checkbox radius: **8px**.
- Card shadow: `0 6px 18px -8px rgba(95,75,40,0.25)`.
- Row vertical padding: `11–14px`. Divider: `1px` solid `--color-divider`, inset `18px` left/right.

### Typography
System font stack (unchanged from `src/index.css`): `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`.

| Element | Size | Weight | Color | Notes |
|---|---|---|---|---|
| Screen title | 30px | 700 | `--color-text` | `letter-spacing: -0.02em` |
| Eyebrow label | 13px | 600 | `--color-eyebrow` | uppercase, `letter-spacing: 0.04em` |
| Subtitle / count | 14px | 400 | `--color-text-muted` | under title |
| Card header (category name) | 16px | 700 | `--color-text` | |
| List item / row label | 16px | 600 (rows) / 400 (items) | `--color-text` | |
| Store tag pill | 11px | 600 | `--color-tag-text` | bg `--color-tag-bg`, padding `3px 10px`, radius 999px |
| Count / faint | 13px | 400 | `--color-faint` | |
| Nav label | 11px | 600 | active `--color-primary`, else `#bdaa8b` | |

Purchased / completed item: text color `--color-faint` + `line-through`.

---

## Screens / Views

### 1. List  (`src/pages/GroceryListPage.tsx`)
**Purpose:** the active shopping list; check items off, filter by store.

**Layout (top → bottom):**
1. **Header** — eyebrow (`SATURDAY · WEEKLY RUN` — this is decorative; use a real day/label or drop it), title `My Pantry List`, count subtitle `4 of 12 gathered`.
2. **Store filter bar** — horizontal scroll of pills. Active = solid olive (`--color-primary`) with cream text; inactive = white card with `--color-border`, muted text. (Maps to existing `StoreFilterBar.tsx` — restyle only.)
3. **Category cards** — *this is the main structural change.* Each category renders as a rounded white card (`CategoryGroup.tsx`):
   - Card header row: color dot (14px… use 10px here) keyed to category color + category name (16/700) + item count, right-aligned, faint.
   - Item rows (`GroceryItemRow.tsx`): square checkbox (24px, radius 8px, 2px border `#d8cbb0`; checked = olive fill + white check) · item name (flex-1) · optional **store tag pill** on the right.
4. **Fixed bottom add bar** (`AddItemForm.tsx`): pill input `Add to your list…` + 50px round olive button with a white `+`. Sits above the nav, cream translucent background (`rgba(247,241,231,0.94)` + `backdrop-filter: blur(8px)`).
5. **Bottom nav** (`BottomNav.tsx`): List / Stores / Categories, active = olive.

**Notes:** The current code also renders a "Purchased (n)" section with a "Clear all" button — keep that; style its header like a faint card header and its rows like completed items. (Not re-drawn in the Pantry mock but should carry the same treatment.)

### 2. Stores  (`src/pages/StoresPage.tsx` + `StoreList.tsx` / `StoreForm.tsx`)
**Purpose:** manage the stores you shop at (rename, delete, add).

**Layout:** header (eyebrow `WHERE YOU SHOP`, title `Stores`, subtitle `Manage the stores you shop at`) → one rounded white card containing store rows separated by inset hairline dividers → fixed bottom add bar (`New store name…` + round olive `+`) → bottom nav (Stores active).

**Row (default):** monogram tile (38px, radius 12px, tinted bg+text from palette, first letter) · store name (16/600) · edit (pencil) icon · delete (trash) icon. Icons stroke `#c5b596`; on hover, pencil → primary, trash → danger.

**Row (rename mode)** — shown on the "Trader Joe's" row in the mock: the name is replaced by an inline text field (radius 12px, 2px olive border, bg `#fbf6ee`) and a solid olive **Save** button. Matches the existing `editingId` state in `StoreList.tsx` (input + onBlur/Enter to save). Restyle the existing input; don't change the logic.

### 3. Categories  (`src/pages/CategoriesPage.tsx` + `CategoryList.tsx` / `CategoryForm.tsx`)
**Purpose:** organize items by section (rename, delete, add).

**Layout:** header (eyebrow `AISLE ORDER`, title `Categories`, subtitle `Organize items by section`) → one rounded white card of category rows with inset dividers → fixed bottom add bar (`New category name…`) → bottom nav (Categories active).

**Row (default):** **color dot** (14px circle, category color from palette) · category name (16/600) · edit + delete icons. The dot color is the same value used for that category's header on the List screen — this is the visual link between the two screens.

**Row (delete-confirm mode)** — shown on the "Bakery" row in the mock: row gets a soft warm highlight (`#fbf1ea`, radius 14px) and shows a solid **Delete** (`--color-danger`, white text) + a neutral **Cancel** (`#f3ece1` bg, muted text). Matches the existing `confirmDeleteId` state in `CategoryList.tsx`.

---

## Interactions & Behavior
All behavior already exists in the repo — **preserve it**, only the presentation changes.
- **Toggle item:** tap checkbox → `togglePurchased(id)`; checked items move to Purchased section, get strike-through + faint color.
- **Add item/store/category:** type in bottom bar, tap `+` (or Enter) → existing `addItem` / `addStore` / `addCategory`. Disabled (`opacity:0.4`) when input empty — keep.
- **Store filter:** tap pill → `setActiveStoreId`; `All` shows store tags on items, a specific store hides them (existing `showStore` logic).
- **Rename:** tap pencil → inline edit field (olive border), save on blur/Enter (`StoreList`/`CategoryList` `editingId`).
- **Delete:** tap trash → inline Delete/Cancel confirm (`confirmDeleteId`), Delete calls `onDelete`.
- **Clear purchased:** `clearPurchased()` from the Purchased header.
- **Transitions:** keep them subtle — `transition-colors` on pills/checkboxes/icons (≈150ms). Card press can use a gentle scale/opacity if desired; not required.

## State Management
No new state. Existing hooks/state are sufficient:
- `useStores()`, `useCategories()`, `useGroceryItems(activeStoreId)` (with `groupedByCategory()`, `addItem`, `togglePurchased`, `deleteItem`, `clearPurchased`).
- Local component state: `activeStoreId` (page), `editingId`/`editName`/`confirmDeleteId` (list components), form input strings.
- **One optional data addition:** a stable **color per category** (for the dot). Either add a `color` column to the `categories` table, or derive deterministically from category name/sort_order against the palette above. Derivation needs no migration.

## Dark mode
`src/index.css` currently defines a `prefers-color-scheme: dark` block. The Pantry palette is light/warm; either (a) drop the dark block for now, or (b) define a warm-dark variant later. Flag with the user before investing — not covered by these mocks.

## Assets
- **Icons:** all inline stroke SVGs (checkmark, plus, pencil, trash, list/stores/categories nav). The nav + pencil/trash paths are identical to those already in `BottomNav.tsx`, `StoreList.tsx`, `GroceryItemRow.tsx` — reuse them.
- **No raster images, fonts, or logos.** Monograms are the store's first letter; category dots are solid colors. Nothing to download.

## Files
In this bundle:
- `Pantry App — All Screens.dc.html` — chosen design, all three screens (source of truth).
- `Grocery List Directions (3 directions).dc.html` — earlier exploration (reference).

In the target repo (files to modify):
- `src/index.css` — token swap + new tokens.
- `src/pages/GroceryListPage.tsx`, `src/components/grocery/{CategoryGroup,GroceryItemRow,AddItemForm,StoreFilterBar}.tsx`
- `src/pages/StoresPage.tsx`, `src/components/stores/{StoreList,StoreForm}.tsx`
- `src/pages/CategoriesPage.tsx`, `src/components/categories/{CategoryList,CategoryForm}.tsx`
- `src/components/layout/BottomNav.tsx`
