# UI Design System Specification (Agent Context)

This specification documents the visual system, layout architecture, and component patterns across the application so a coding agent can replicate the UI accurately.

---

## 1. Layout Structure

The application uses a **detached dark-dashboard shell** floating over a subtle wireframe grid canvas.

- **Viewport Canvas:** Full-screen dark background with a faint repeating square grid pattern (`~28px × 28px` cells) and `16px` outer padding around the shell.
- **Left Navigation Rail (Sidebar):**
  - Fixed width (`56px–64px`), full height minus outer margins, detached floating card (`16px` border radius).
  - Top slot: Brand logo mark (three glowing vertical green bars/pills).
  - Middle/Upper slot: Vertically stacked icon-only navigation links (`24px–28px` vertical gap).
- **Top Header Bar:**
  - Detached floating horizontal bar (`60px–64px` height, `16px` border radius) spanning the remaining width to the right of the sidebar (`16px` gap).
  - Left cluster: Status/role pill badge + Page Title (`H1`).
  - Right cluster: Optional primary action button, user email or repository context label, and a `32px` circular gradient avatar.
- **Main Content Area:**
  - Positioned directly below the header (`16px` vertical gap), filling the remaining width.
  - Uses page-specific CSS Grid or Flexbox layouts (2-column equal split, 70/30 asymmetric split, or stacked full-width toolbar + table).

---

## 2. Color Scheme

The palette pairs deep obsidian/charcoal surfaces with **neon mint green** (structural/active/positive) and **electric orchid magenta** (primary CTAs/highlights).

| Token Role                      | Hex / Value                              | Usage                                                                       |
| :------------------------------ | :--------------------------------------- | :-------------------------------------------------------------------------- |
| **Canvas Background**           | `#070908`                                | Outer app background                                                        |
| **Canvas Grid Lines**           | `rgba(74, 222, 128, 0.05)`               | Subtle `1px` background wireframe grid                                      |
| **Surface (Card / Shell)**      | `#111312`                                | Sidebar, header, main content cards                                         |
| **Recessed Surface (Input)**    | `#0A0C0B`                                | Text inputs, textareas, select dropdowns                                    |
| **Elevated / Hover Surface**    | `#181B1A`                                | Table row hover, nested info cards, filter tags                             |
| **Border (Default)**            | `#222624`                                | `1px solid` card, shell, and divider borders                                |
| **Border (Input / Control)**    | `#2C322F`                                | Input borders, secondary button borders                                     |
| **Primary Accent (Neon Green)** | `#4ADE80`                                | Section headers, slider fills/thumbs, checked boxes, active icons, totals   |
| **Primary Accent Tint**         | `rgba(74, 222, 128, 0.12)`               | Selected row background, green badge backgrounds                            |
| **Secondary Accent (Magenta)**  | `#EC7BF5`                                | Primary CTA fills, import panel border, points text, outline action buttons |
| **Secondary Accent Tint**       | `rgba(236, 123, 245, 0.08)`              | Auto-fail callout box background                                            |
| **Text Primary**                | `#F3F4F6`                                | Page titles, input values, primary table text                               |
| **Text Secondary**              | `#8A918D`                                | Field labels, table column headers, helper text                             |
| **Text Muted**                  | `#5C6360`                                | Placeholders, timestamps, disabled/cancel labels                            |
| **Semantic: Easy**              | `#4ADE80` on `rgba(74, 222, 128, 0.15)`  | `EASY` difficulty badge                                                     |
| **Semantic: Medium**            | `#FACC15` on `rgba(250, 204, 21, 0.15)`  | `MEDIUM` difficulty badge                                                   |
| **Semantic: Hard / Penalty**    | `#F87171` on `rgba(248, 113, 113, 0.15)` | `HARD` difficulty badge, late penalty value (`-10% / day`)                  |

---

## 3. Typography

Use a **clean geometric sans-serif** (`Inter`, `Geist`, or `Plus Jakarta Sans`) for UI text paired with a **monospace font** (`JetBrains Mono` or `Geist Mono`) for technical metadata, badges, IDs, and numerical points.

| Element                              | Font Family      | Size        | Weight           | Casing / Tracking     |
| :----------------------------------- | :--------------- | :---------- | :--------------- | :-------------------- |
| **Page Title (`H1`)**                | Sans-serif       | `24px–28px` | `700` (Bold)     | Title Case, `-0.02em` |
| **Section Heading**                  | Monospace / Sans | `12px–13px` | `700` (Bold)     | `UPPERCASE`, `0.06em` |
| **Field / Column Label**             | Sans / Mono      | `10px–11px` | `600` (SemiBold) | `UPPERCASE`, `0.06em` |
| **Table Row Title**                  | Sans-serif       | `14px–15px` | `600` (SemiBold) | Title Case            |
| **Body / Input Text**                | Sans-serif       | `13px–14px` | `400–500`        | Normal                |
| **IDs & Points (`#042`, `250 pts`)** | Monospace        | `13px–15px` | `600–700`        | Normal / tabular-nums |
| **Buttons & Badges**                 | Sans / Mono      | `10px–12px` | `700` (Bold)     | `UPPERCASE`, `0.05em` |

---

## 4. Component Styles

- **Cards & Containers:** Background `#111312`, `1px solid #222624`, `14px–16px` border radius, `20px–24px` padding. Special highlight panels (like `IMPORT TO COURSE`) use a `1px solid #EC7BF5` border.
- **Primary Button:** Solid `#EC7BF5` background, `#090B0A` bold uppercase text, `8px` radius, `10px 20px` padding (full-width inside drawers, auto-width in headers/footers).
- **Secondary / Outline Buttons:**
  - Neutral variant (`DISCARD CHANGES`): Transparent/dark `#141716` fill, `1px solid #3A403D`, `#9CA3AF` uppercase text, `8px` radius.
  - Accent outline variant (`ADD TO COURSE`): Transparent fill, `1px solid #EC7BF5`, `#F3F4F6` uppercase text, `6px` radius, compact `6px 12px` padding.
  - Ghost/Text variant (`CANCEL`): No border/fill, `#8A918D` uppercase bold text.
- **Text Inputs, Selects & Textareas:** Recessed `#0A0C0B` fill, `1px solid #262B28`, `8px` radius, `10px 14px` padding, `#F3F4F6` text. Search inputs include a left-aligned `16px` magnifying glass icon and `#5C6360` placeholder.
- **Range Sliders:** `5px` height rounded track (`#383E3B` remaining, `#4ADE80` active fill) with a `14px` solid `#4ADE80` circular thumb. Value label displayed inline to the right.
- **Checkboxes:** `16px × 16px` square (`4px` radius). Unchecked: transparent with `1px solid #4B524E`. Checked: solid `#4ADE80` fill with dark checkmark.
- **Tables & Lists:**
  - Full-width inside a card, no vertical borders, `1px solid #1C201E` horizontal dividers.
  - Row height `52px–58px`; hover state `#181B1A`; selected state `#122319` (subtle dark green tint).
- **Badges & Filter Pills:**
  - Status/Difficulty/Topic badges: Rectangular (`4px` radius), `3px 8px` padding, uppercase `10px–11px` text, tinted background.
  - Course filter chips: Pill-shaped (`9999px` radius), `6px 14px` padding; active state gets `1px solid #4ADE80` border and green-tinted fill.

---

## 5. Spacing, Sizing & Elevation

- **Outer Shell Margin & Grid Gutter:** `16px` consistently between viewport edges, sidebar, header, and content cards.
- **Card Internal Padding:** `24px` on form/panel cards; `16px 24px` on compact toolbars and footer action bars.
- **Vertical Form Rhythm:** `16px–20px` between stacked form fields; `6px–8px` between a field label and its input.
- **Border Radius Scale:**
  - Shell & Cards: `14px–16px`
  - Inputs, Buttons & Inner Callouts: `8px`
  - Badges, Checkboxes & Small Action Buttons: `4px–6px`
  - Avatars & Filter Pills: `9999px` (full circle/pill)
- **Shadows & Elevation:** Primarily flat, relying on surface luminance contrast and `1px` borders rather than heavy drop shadows. Reserve soft outer glow (`0 0 12px rgba(74, 222, 128, 0.5)`) strictly for the brand logo mark and optional hover states on primary neon CTAs.

---

## 6. Icon Usage

- **Style:** Minimalist `1.5px` stroke-width outline icons (e.g., Lucide Icons: `Home`, `Code2`, `Calendar`, `Settings`, `Users`, `Search`).
- **Size:** `20px × 20px` in the left sidebar rail; `16px × 16px` inside search bars and inline controls.
- **Color States:** Inactive `#6B7280` / `#7A827E`; active state highlighted in primary accent (`#4ADE80` or `#EC7BF5`).
- **Brand Mark:** Custom geometric icon at the top of the sidebar—three vertical neon-green rounded rectangles grouped horizontally with a subtle green glow.

---

## 7. Responsive Behavior

The designs depict a desktop viewport (`~1280px–1440px` wide). To make the implementation responsive while preserving the aesthetic:

- **`>= 1280px` (Desktop):** Render the full multi-column grids and side-by-side drawers exactly as designed.
- **`768px – 1279px` (Tablet):** Collapse 2-column form cards (`GENERAL_INFO` / `GRADING_POLICY`) into a single vertical stack; allow the `Global Problem Bank` table to scroll horizontally; convert the `IMPORT TO COURSE` side panel into a slide-over drawer.
- **`< 768px` (Mobile):** Convert the left icon rail into a bottom navigation bar or collapsible top drawer; stack header items vertically and wrap filter pills.

---

## 8. Unique Page-Specific UI Patterns

- **Course Management (`course-management.png`):**
  - **2-over-1 Card Grid + Sticky Footer Bar:** Equal 50/50 top cards (`GENERAL_INFO`, `GRADING_POLICY`), full-width `SUBMISSION_LOGIC` card underneath, and a detached bottom action bar displaying sync status (`Last synchronized: 2 minutes ago`) on the left with `DISCARD CHANGES` and `SAVE CONFIGURATION` on the right.
  - **Dashed Warning Callout (`AUTO-FAIL THRESHOLD`):** Nested box inside `GRADING_POLICY` featuring a `1px dashed #EC7BF5` border, subtle purple-tinted background, helper copy, and a compact square numeric input (`48px × 44px`) outlined in magenta.
- **Problem Bank Explorer (`app-problems-bank-add-to-course-action.png`):**
  - **Split Master-Detail Import View (~70% / 30%):** Left card displays a searchable checklist of problems with active filter chips (`PYTHON`, `DYNAMIC PROGRAMMING`) in the top-right header; selecting checkboxes highlights rows in dark green tint (`#122319`).
  - **Magenta-Framed Configuration Drawer (`IMPORT TO COURSE`):** Right panel outlined in `#EC7BF5` showing selected count (`2 SELECTED`), target course card, module/due-date dropdowns, side-by-side `POINTS PER PROBLEM` input + live neon-green `TOTAL WEIGHT` calculation (`100 pts`), a bulleted `REVIEW SELECTION` summary, and pinned bottom `CONFIRM IMPORT` / `CANCEL` actions.
- **Global Problem Bank (`app-problems-bank.png`):**
  - **Combined Search + Course Filter Toolbar:** Full-width horizontal bar containing a search input on the left, a vertical `1px` divider, and horizontally scrollable pill filters (`All Courses`, `DSA-204`, `ALG-101`, `SYS-302`, `MATH-440`).
  - **6-Column Data Table:** Structured columns (`ID`, `PROBLEM TITLE`, `TOPIC TAGS`, `DIFFICULTY`, `POINTS`, `ACTION`) featuring monospace IDs, multi-tag gray pills, semantic difficulty badges, bold magenta point values (`250 pts`), and magenta-outlined `ADD TO COURSE` buttons per row, plus a header-level `+ CREATE PROBLEM` CTA.
