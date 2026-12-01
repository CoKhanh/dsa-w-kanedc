---
name: entity
description: Add a new MongoDB entity under src/db/entities/<name> following repo conventions. Args: entity name and a TypeScript schema definition.
---

# Entity skill

Arguments: `<entityName>` (PascalCase or camelCase) and a TypeScript schema (e.g. `Student = { name: string; age: number }`).

## Goal

Create a complete entity folder `src/db/entities/<name>/` matching the established `users` entity pattern exactly, so future entities are consistent in structure, naming, and rules.

## Agents (run in order)

1. **Analyse** — inspect repo conventions:
   - `src/db/index.ts` (MongoDB helper, `getModels`, `dbModels`).
   - Existing entities under `src/db/entities/` (constants, types, schema, errors, repository, model, utils).
   - Import style (path aliases `@/`, relative within entity), formatting (prettier).
   - Reusable helpers in `_shared/` (`toObjectId`, `resolveProjection`); reuse, don't duplicate.
   - Note conflicts with existing patterns in final report.

2. **Plan & implement** — create all required files. Convert TS schema types to MongoDB `$jsonSchema`:
   - `string` → `{ bsonType: "string" }` (add minLength/maxLength when implied)
   - `number` → `{ bsonType: "int" }` or `"double"` as appropriate
   - `boolean` → `{ bsonType: "bool" }`
   - `Date` → `{ bsonType: "date" }`
   - `ObjectId` → `{ bsonType: "objectId" }`
   - Always include `_id`, `created_at`, `updated_at` timestamps.

   Required files:
   - `constants.ts`: collection name constant, projection key enum, projection registry with `satisfies Record<...>`.
   - `types.ts`: document type, base filters, find filters, match filters, params, create/update params. Build filter types up from shared base; no Omit.
   - `schema.ts`: `$jsonSchema` validator + idempotent `setup<Name>Collection(db)` (create or collMod + unique index).
   - `errors.ts`: conflict error class.
   - `repository.ts`: interface only.
   - `model.ts`: class implementing interface; `import "server-only"` if available.
   - `utils/build-<name>-match-query.ts`: single filter builder with validation/throw.
   - `utils/hash-password.ts` only if entity has password (use scrypt, no deps).
   - `_shared/` helpers if missing.

   Rules:
   - Use async/await everywhere; no `any`.
   - Never swallow errors; throw.
   - Normalize email (trim + lower) if present; unique index.
   - Password stored as hash only; hashing inside write methods.
   - `resolveProjection` with `Object.hasOwn`.
   - `updateXById`: drop undefined; throw if nothing left; return matchedCount > 0.
   - `deleteXById`: hard delete; return deletedCount > 0.
   - Register model in `getModels` in `src/db/index.ts`.

3. **Type check & debug** — run `bunx tsc --noEmit`. Read test files if provided. Fix all type errors. Ensure imports resolve.

4. **Review** — verify:
   - All required files present and match template.
   - No raw Filter params on public methods.
   - No `any`, no swallowed errors.
   - Collection setup exported; caller location noted.
   - Report files created, helpers reused, conflicts.

## Quality checklist

- Projection registry exhaustive via `satisfies`.
- `password` only in Credentials projection.
- Builder throws on empty filter and on conflicting id/ids.
- `all` override only in list method, not point lookup.
- tsc passes with zero errors.
- Format with prettier.

## Output

Report files created, helpers reused, where `setup<Name>Collection(db)` should be called, and any conflicts with existing patterns.
