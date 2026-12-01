---
name: filter-x
description: Build a GET API route for an entity under src/app/api/<entity>/route.ts. Arg: entityName.
---

# filter-x skill

Argument: `<entityName>`.

## Goal

Create a `GET` route at `src/app/api/<entity>/route.ts` that lists entities via `<Model>.findX`, following the `users` route pattern exactly.

## Agents (run in order)

1. **Analyse** — read:
   - `src/db/index.ts` (dbModels helper).
   - Entity files: constants (projection enum, query params), types, model.
   - Existing route handlers for conventions (imports, error responses, logging).
   - `next.config.ts` for `cacheComponents` (affects `runtime` export).

2. **Plan & implement** — create route with this structure:
   - Export only `GET`.
   - No `any`.
   - If `cacheComponents` is not enabled, add `export const runtime = "nodejs"` (mongodb needs Node). If enabled, omit it.
   - `TODO(auth)` comment as first statement inside `try`.
   - Step 1: projection required, allow-listed subset (exclude Credentials); never echo valid keys; never accept field list.
   - Step 2: parse filters:
     - `ids`: comma-split, trim, filter Boolean; validate each with `/^[a-f0-9]{24}$/i`; cap 100; return 400 on failure.
     - `email`: trim; empty becomes absent; normalization in builder.
   - Step 3: refuse empty request → 400 `{ error: "provide ids or email" }`.
   - Step 4: read via `dbModels().models.<entity>.findX({ ..., projection })`; return `{ data }`.
   - Catch: log with `console.error`, return 500 `{ error: "internal server error" }`; never return error.message.
   - Add query param enum to entity constants if missing (IDS, EMAIL, PROJECTION). Don't add `all`.

3. **Type check & debug** — run `bunx tsc --noEmit`. Read tests if provided. Fix errors.

4. **Review** — verify:
   - Only GET exported.
   - No DB call on 400 paths.
   - Projection key passed, not resolved fields.
   - Generic 500, no leaked messages.
   - Report route path, DB/error helpers reused, conflicts.

## Quality checklist

- All validation before DB access.
- `ids` cap enforced.
- Malformed id regex (not `ObjectId.isValid`).
- Empty request rejected.
- Credentials never exposed.
- tsc passes; prettier formatted.

## Output

Report route path, helpers reused, and any conflict with existing conventions.
