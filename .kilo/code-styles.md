# Coding Style & Conventions — dsa-w-kanedc

This file is the source of truth for refactoring components and writing new code in this project. Read it before every task.

---

## 1. Directory Structure & Organization

```
src/components/shared/          # Cross-cutting Neon* design-system components (barrel export)
  neon-button/
    neon-button.tsx
  neon-card/
    neon-card.tsx               # Exports NeonCard + NeonCardHeader/Title/Description/Content/Footer
  neon-tabs/
    neon-tabs.tsx               # Thin controlled wrapper around base-ui Tabs
    index.ts                    # Barrel: export NeonTabs + NeonTabsProps
  ...index.ts                   # src/components/shared/index.ts re-exports every Neon*
src/components/ui/              # Base UI / shadcn primitives (NOT Neon*)
  tabs.tsx                      # Tabs, TabsList, TabsTrigger, TabsContent
  button.tsx                    # Reference for cn()/forwardRef style
src/app/courses/[courseId]/     # Feature: course detail page
  page.tsx                      # Client page, renders <CourseTabs />
  components/
    course-tabs/
      course-tabs.tsx           # Container: owns activeTab state, imports tab panels
      constants/index.ts        # ECourseTab enum
      components/               # One folder per tab panel
        problems-tab/problems-tab.tsx
        students-tab/students-tab.tsx
        analytics-tab/analytics-tab.tsx
```

## 2. Neon Component Universal Pattern

Every `Neon*` component in `src/components/shared/` follows this shape (variations noted below):

```tsx
"use client";

import { forwardRef, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
// import { BasePrimitive } from "@/components/ui/primitive";  // only if delegating to base UI

export interface NeonXxxProps extends HTMLAttributes<HTMLDivElement> {
  // domain props (e.g. variant, padding, value, defaultValue, onValueChange)
  variant?: "default" | "elevated";
  padding?: "default" | "compact" | "none";
}

export const NeonXxx = forwardRef<HTMLDivElement, NeonXxxProps>(
  (
    {
      className = "",
      variant = "default",
      padding = "default",
      children,
      ...props
    },
    ref
  ) => {
    // variant/padding class maps (object lookup, not if/else)
    const variantClasses = {
      default: "surface-card",
      elevated: "surface-card-elevated",
    };
    const paddingClasses = {
      default: "p-6",
      compact: "px-4 py-3",
      none: "",
    };

    return (
      <div
        ref={ref}
        className={`${variantClasses[variant]} ${paddingClasses[padding]} ${className}`}
        // OR when using cn():
        // className={cn(variantClasses[variant], paddingClasses[padding], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
NeonXxx.displayName = "NeonXxx";
```

### Universal rules (all Neon components)
1. **`"use client"`** at the top of every Neon component file.
2. **`forwardRef<HTMLElement, NeonXxxProps>`** — always forward a ref typed to the root element type.
3. **`className = ""` default** destructured first, then domain props, then `children`, then `...props`.
4. **`{...props}` spread** at the end of the root element so callers can pass `id`, `style`, `onClick`, etc.
5. **Variant/padding via object class maps** — `const variantClasses = { default: "...", elevated: "..." }` then `variantClasses[variant]`. No if/else chains.
6. **`NeonXxx.displayName = "NeonXxx"`** at the bottom.
7. **Sub-components exported from same file** when applicable (e.g. `NeonCardHeader`, `NeonCardTitle`, `NeonCardDescription`, `NeonCardContent`, `NeonCardFooter` in `neon-card.tsx`).
8. **Barrel export** in `src/components/shared/index.ts` via `export * from "./neon-xxx";`.

### Props type — varies by component
| Component | Props type | Notes |
|-----------|-----------|-------|
| `NeonCard` | `HTMLAttributes<HTMLDivElement>` | plain div, no `onChange` conflict |
| `NeonButton` | `ButtonHTMLAttributes<HTMLButtonElement>` | button element |
| `NeonTabs` | `Omit<HTMLAttributes<HTMLDivElement>, "onChange">` | omits `onChange` because base UI Tabs uses `onValueChange`; `onChange` would conflict |

### `cn()` vs template literals
- `neon-button.tsx` and `neon-tabs.tsx` use **`cn()`** from `@/lib/utils` — **preferred for new/refactored code**.
- `neon-card.tsx` uses **template literals** `` `${variantClasses[variant]} ${paddingClasses[padding]} ${className}` `` — legacy pattern, keep as-is unless refactoring.
- When refactoring, prefer `cn()` for conditional/merged classes.

### Base UI delegation — varies by component
| Component | Delegates to | Import from |
|-----------|-------------|-------------|
| `NeonCard` | `@/components/ui/card` (`Card`, `CardHeader`, etc.) | `@/components/ui/card` |
| `NeonButton` | `@/components/ui/button` (`BaseButton`) | `@/components/ui/button` |
| `NeonTabs` | `@/components/ui/tabs` (`Tabs`, `TabsList`, `TabsTrigger`) | `@/components/ui/tabs` |

**Never** import `@base-ui/react` directly from any Neon component. Go through `@/components/ui/tabs` or `@/components/ui/button`.

---

## 3. Tabs Refactor Rule (CRITICAL — NEVER VIOLATE)

When refactoring `NeonTabs` or any component that uses tabs:

### ✅ DO
- Import `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` from **`@/components/ui/tabs`** ONLY.
- Use **controlled** props: `value` + `onValueChange` (+ optional `defaultValue`).
- Render `<Tabs>` → `<TabsList>` + `<TabsTrigger>`s → `{children}` directly.
- Children of `NeonTabs` are expected to be `<TabsContent>` components supplied by the caller.
- Each tab panel wraps its content in `<TabsContent value={tabId} id="${tabId}-panel">`.
- `TabsContent` handles `role="tabpanel"`, `aria-labelledby`, `hidden`, `id`, `tabIndex`, `inert` automatically — do NOT duplicate them.
- Add `flex-col` to the `Tabs` root `className` so `TabsList` and `{children}` stack vertically (default `flex` is row).
- `TabsTrigger` gets explicit `id="${tab.id}-trigger"` and `aria-controls="${tab.id}-panel"` matching the panel's `id`/`aria-labelledby`.
- Props extend `Omit<HTMLAttributes<HTMLDivElement>, "onChange">` (tabs-specific, because `onChange` conflicts with base UI).

### ❌ NEVER
- **Never import `@base-ui/react` directly** from `neon-tabs.tsx` or any Neon component. Always go through `@/components/ui/tabs`.
- **Never render `{children}` inside a `<div role="tabpanel">`** inside `NeonTabs` — that creates nested `role="tabpanel"` because each child panel is already a `TabsContent`.
- **Never use `defaultTab`/`onChange`** props — replaced by `value`/`onValueChange`.
- **Never manage `activeTab` with `useState` inside `NeonTabs`** — caller is controlled.
- **Never duplicate `role="tabpanel"`, `aria-labelledby`, `hidden`, `style={{display:...}}`** on inner panel divs — `TabsContent` handles all ARIA/visibility.
- **Never forget `flex-col`** on the `Tabs` root — otherwise `TabsList` and panels render side-by-side horizontally.

### Correct minimal tabs structure
```tsx
<Tabs value={value} onValueChange={setValue} className="w-full flex-col">
  <TabsList className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin" aria-label="Tabs">
    {tabs.map((tab) => (
      <TabsTrigger
        key={tab.id}
        value={tab.id}
        id={`${tab.id}-trigger`}
        aria-controls={`${tab.id}-panel`}
        className={cn(
          "flex items-center gap-2 px-4 py-2.5 rounded-[8px] font-sans font-medium text-sm uppercase tracking-[0.03em] transition-all duration-150 whitespace-nowrap",
          value === tab.id ? "tab-active" : "text-text-muted hover:text-text-primary hover:bg-elevated"
        )}
      >
        {tab.icon && <span className="flex-shrink-0">{tab.icon}</span>}
        {tab.label}
      </TabsTrigger>
    ))}
  </TabsList>
  {children} // <TabsContent> components from caller
</Tabs>
```

---

## 4. Tab Panel Component Pattern

Each tab panel is its own file under `course-tabs/components/<name>-tab/<name>-tab.tsx`:

```tsx
"use client";

import { useState, useMemo } from "react";
import { NeonCard, NeonButton, ... } from "@/components/shared";
import { cn } from "@/lib/utils";
import { TabsContent } from "@/components/ui/tabs";
import { ECourseTab } from "../../constants";

export default function ProblemsTab() {
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<string[]>([]);

  const filteredItems = useMemo(() => { ... }, [searchQuery, difficultyFilter]);

  return (
    <TabsContent value={ECourseTab.PROBLEMS.toLowerCase()} id="problems-panel">
      <div className="space-y-4">
        {/* content */}
      </div>
    </TabsContent>
  );
}
```

### Rules for tab panels
1. **`"use client"`** at top.
2. **Own local state** — each tab owns its own `useState`/`useMemo` for filters, search, sort.
3. **Wrap in `<TabsContent value={...} id="...-panel">`** — value must match the tab id passed to `NeonTabs`/`TabsTrigger`.
4. **`id="...-panel"`** must match `aria-controls` on the corresponding `TabsTrigger`.
5. **No `role="tabpanel"`, `aria-labelledby`, `hidden`, `style.display`** on inner divs — `TabsContent` handles all ARIA/visibility.
6. **Import `TabsContent` from `@/components/ui/tabs`** — never `@base-ui/react/tabs`.
7. **Import `ECourseTab` from relative `../../constants`**.

---

## 5. Container Component Pattern (Reference: `course-tabs.tsx`)

The tab container owns the controlled state:

```tsx
"use client";

import { useState } from "react";
import { NeonTabs } from "@/components/shared";
import ProblemsTab from "./components/problems-tab/problems-tab";
import StudentsTab from "./components/students-tab/students-tab";
import AnalyticsTab from "./components/analytics-tab/analytics-tab";
import { ECourseTab } from "./constants";

export default function CourseTabs() {
  const [activeTab, setActiveTab] = useState("problems");

  const tabs = [
    { id: ECourseTab.PROBLEMS.toLowerCase(), label: ECourseTab.PROBLEMS, count: mockProblems.length },
    { id: ECourseTab.STUDENTS.toLowerCase(), label: ECourseTab.STUDENTS, count: mockStudents.length },
    { id: ECourseTab.ANALYTICS.toLowerCase(), label: ECourseTab.ANALYTICS },
  ];

  return (
    <NeonTabs tabs={tabs} value={activeTab} onValueChange={setActiveTab}>
      <ProblemsTab />
      <StudentsTab />
      <AnalyticsTab />
    </NeonTabs>
  );
}
```

### Rules for containers
1. **Owns `activeTab` state** via `useState("problems")`.
2. **Passes `value={activeTab}` + `onValueChange={setActiveTab}`** to `NeonTabs` (NOT `defaultTab`/`onChange`).
3. **Imports tab panels as separate components** under `components/<name>-tab/`.
4. **Tabs array uses `ECourseTab` enum values**, lowercased for `id`/`value`.
5. **`count` optional** on tab items.

---

## 6. Constants Pattern

```ts
export enum ECourseTab {
  PROBLEMS = "Problems",
  STUDENTS = "Students",
  ANALYTICS = "Analytics",
}
```

- Enum names are PascalCase human-readable labels.
- `toLowerCase()` converts to `value`/`id` strings (`"problems"`, `"students"`, `"analytics"`).
- Put feature-specific enums under `<feature>/constants/index.ts`.

---

## 7. Import Conventions

| Source | Import From | Example |
|--------|------------|---------|
| Neon* design components | `@/components/shared` | `import { NeonTabs, NeonCard } from "@/components/shared";` |
| Base UI primitives | `@/components/ui/tabs` | `import { TabsContent } from "@/components/ui/tabs";` |
| Base UI button | `@/components/ui/button` | `import { Button as BaseButton } from "@/components/ui/button";` |
| Utility | `@/lib/utils` | `import { cn } from "@/lib/utils";` |
| Mock data | `@/constants/mock-data` | `import { mockProblems } from "@/constants/mock-data";` |
| Types/enums | Relative paths | `import { ECourseTab } from "./constants";` or `../../constants` |
| Icons | `@/components/ui/avatar` etc. | `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";` |

- **Never** import `@base-ui/react` directly from any component. Go through `@/components/ui/tabs` or `@/components/ui/button`.
- Use `@/components/shared` barrel for Neon* components.

---

## 8. CSS / Tailwind Conventions

- Use `cn()` for conditional classes (preferred for new/refactored code); legacy `neon-card.tsx` uses template literals.
- `flex gap-2` (row), `flex flex-col gap-4` (vertical stack).
- `size-10` when width and height equal.
- `truncate` for `overflow-hidden text-ellipsis whitespace-nowrap`.
- Semantic colors: `bg-background`, `text-muted-foreground`, `var(--neon-green)`, `var(--semantic-soft)`, `var(--warning-soft)`, `bg-recessed`, `text-text-muted`, `text-text-primary`, `bg-canvas-border`.
- `tab-active` class for active tab styling.
- `hover:bg-elevated`, `hover:text-text-primary` for tab hover states.
- `surface-card`, `surface-card-elevated`, `warning-callout` for NeonCard variants.
- `btn-primary`, `btn-secondary`, `btn-outline-accent`, `btn-ghost` for NeonButton variants.
- `size-10` for icon buttons.

---

## 9. Verification Commands (ALWAYS run after changes)

```bash
bunx tsc --noEmit          # TypeScript typecheck — must be clean (no output)
bunx eslint <file>          # ESLint — errors must be zero; warnings acceptable only if pre-existing
```

Run `tsc --noEmit` after touching any `.tsx`/`.ts` file. Run `eslint` on the specific files changed.

---

## 10. Common Mistakes That Broke This Refactor (DO NOT REPEAT)

| Mistake | Consequence | Fix |
|---------|-------------|-----|
| Imported `@base-ui/react/tabs` directly from `neon-tabs.tsx` | Violates project convention | Import from `@/components/ui/tabs` |
| Wrapped `{children}` in `<div role="tabpanel">` inside `NeonTabs` | Nested `role="tabpanel"` — invalid ARIA | Render `{children}` directly; children are `TabsContent` |
| Used `defaultTab`/`onChange` props | Wrong API; caller is controlled | Use `value`/`onValueChange` |
| Managed `activeTab` with `useState` inside `NeonTabs` | Violates controlled pattern | Remove internal state; use props |
| Duplicated `role="tabpanel"`, `aria-labelledby`, `hidden`, `style.display` on panel divs | Redundant/invalid ARIA | `TabsContent` handles all |
| Forgot `flex-col` on `Tabs` root | `TabsList` + panels render side-by-side horizontally | Add `flex-col` to `className` |
| Extra `</div>` causing JSX parse error | TS17002 expected closing tag | Balance tags carefully |
| Applied `Omit<..., "onChange">` to `NeonCard` | Wrong — card has no `onChange` conflict | Card uses plain `HTMLAttributes<HTMLDivElement>` |

---

## 11. ShadcnUI — Required Skill for Any Core Component Work

This project uses **shadcn/ui** as its core component library (`@/components/ui/`). The base UI primitives (`Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `Button`, etc.) are shadcn components.

### Skill file
**.agents\skills\shadcn\SKILL.md** — read this before **every** task that involves:
- Refactoring any component that uses shadcn core components (e.g. `NeonTabs`, `NeonButton`, `NeonCard`)
- Building new components that compose shadcn primitives
- Using `npx shadcn@latest` CLI (`add`, `init`, `apply`, `search`, `docs`, `view`, `preset`)
- Applying a DESIGN.md / brand spec to shadcn/ui
- Updating components via `--dry-run` / `--diff`

### Mandatory workflow for shadcn tasks
1. **Read `.agents\skills\shadcn\SKILL.md` first** — before writing any code.
2. **Get project context** — run `npx shadcn@latest info` to read `aliases`, `isRSC`, `tailwindVersion`, `base`, `iconLibrary`, `resolvedPaths`, `packageManager`, `preset`.
3. **Check installed components first** — don't import or re-add components that already exist in `src/components/ui/`.
4. **Run `npx shadcn@latest docs <component>`** and fetch the URLs before creating, fixing, debugging, or using any component.
5. **Use existing components first** — `npx shadcn@latest search` before writing custom markup.
6. **Compose, don't reinvent** — compose shadcn primitives instead of hand-rolled `div`s.
7. **Use built-in variants** — `variant="outline"`, `size="sm"`, etc., before custom styles.
8. **Use semantic colors** — `bg-primary`, `text-muted-foreground` — never raw values like `bg-blue-500`.
9. **Follow Critical Rules** from the skill: `className` for layout not styling, no `space-x-*`/`space-y-*`, use `size-*` for equal dimensions, use `truncate`, no manual `dark:` overrides, use `cn()`, `TabsTrigger` inside `TabsList`, `Avatar` needs `AvatarFallback`, etc.
10. **Never fetch raw files from GitHub manually** — always use the shadcn CLI (`--dry-run`, `--diff`).

### Example shadcn usage in this project
```tsx
import { TabsContent } from "@/components/ui/tabs";
import { Button as BaseButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";
```

---

## 12. If Asked to Refactor `NeonCard` (Example)

Follow the universal Neon pattern (section 2), delegating to shadcn `Card` from `@/components/ui/card`:

1. Keep `"use client"`, `forwardRef<HTMLDivElement, NeonCardProps>`, `className = ""`, `...props` spread, `displayName`.
2. Import `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` from `@/components/ui/card` (NOT `@base-ui/react`).
3. Delegate root element to shadcn `<BaseCard size={size} className={cn(...)} {...props}>`.
4. Delegate each sub-component (`NeonCardHeader` → `BaseCardHeader`, etc.) to its shadcn counterpart.
5. Keep variant/padding object class maps (`surface-card`, `surface-card-elevated`, `warning-callout`, `p-6`, `px-4 py-3`, `none`).
6. Add `size?: "default" | "sm"` prop and pass it to `<BaseCard size={size}>`.
7. Props: `HTMLAttributes<HTMLDivElement>` + `variant?` + `padding?` + `size?` (no `onChange` omit needed).
8. Prefer `cn()` over template literals when merging classes.
9. Export from `src/components/shared/index.ts` via `export * from "./neon-card";`.
10. Run `bunx tsc --noEmit` and `bunx eslint` after changes.
11. **Watch for shadcn default styling that conflicts** — shadcn `Card` includes `ring-1 ring-foreground/10` which adds an extra ring/border. If your Neon component previously had no ring, add `ring-0` to neutralize it before your custom classes (which come later in `cn()` and override shadcn defaults).

---

End of coding style guide. Read this before every refactor or new component task.