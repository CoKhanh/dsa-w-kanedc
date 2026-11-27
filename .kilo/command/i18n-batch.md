---
description: Localize several files at once — same rules as /i18n, but the per-file work (extract, switch to t(), tests) runs in parallel agents and the catalog merge, translation and review run once for the whole batch
argument-hint: "<file> <file> … (space- or newline-separated .ts/.tsx paths; a folder expands to its non-test .tsx files)"
---

Localize these files: "$ARGUMENTS"

Do not commit. **`.kilo/commands/i18n.md` is the rulebook**: its steps 1–3 (which strings, ICU, key naming), 5 (switching to `t()`), 6 (translation prompts) and 7 (tests) apply unchanged. This command only changes the order of work, so that nothing two files share (the catalogs, a shared hook, an enum namespace) is written by two agents at once.

`$I18N` means `bun .kilo/scripts/i18n.ts`, run from the repo root (see `/i18n`). `<work>` is `<scratchpad>/i18n-batch/`.

**Timer.** First, run `$I18N time start <work>/times.json`. After each step marked ⏱ below, run `$I18N time mark <work>/times.json "<label>"`.

## 0. Resolve inputs (you, serially)

- Split the arguments on whitespace/newlines. A folder expands to its `.ts`/`.tsx` files, excluding `*.test.*`, `*.stories.*`, `index.ts` and type-only files. Drop paths that don't exist and list them in the report. If nothing is left, ask for paths and stop.
- For each file, find its catalog (the nearest `messages/en.json`, as in `/i18n` step 0) and group the files by catalog. A file whose app/package has no catalog is skipped and reported — don't create a catalog.
- Skip files with no user-facing text (after reading them) and say so in the report.
- Don't read whole catalogs. Use `$I18N slice <catalog> <Namespace…>` for the namespaces these files will use, and `grep` the catalog for their English strings.
- **Batch size:** up to 8 files per wave. A longer list runs in several waves of phase 1. Phases 2 to 5 still run once at the end.

## 1. Extract and switch, one agent per file (parallel)

Launch one `general-purpose` agent per file **in a single message**, so they run concurrently. Give each one:

- the file;
- its catalog path;
- the namespace you chose for it, using `/i18n` step 3. Decide the namespaces up front, so two files that render on the same page share one page namespace with different component keys;
- the `$I18N slice` output for that namespace, so the agent doesn't read the whole catalog.

Prompt:

> Localize `<file>` following `.kilo/commands/i18n.md` steps 1, 2, 3 and 5 (read that file first), with namespace `<namespace>`. Repo: `<repo root>`.
>
> **You may edit only `<file>`.** Do NOT edit any `messages/*.json`, test, hook, constants or other file — other agents are editing those catalogs in parallel.
>
> 1. Switch `<file>` to `t()` / `getTranslations` / `t.rich` with the keys you choose. Run prettier on it.
> 2. Write the English keys you need to `<work>/<slug>.json`, as a nested JSON object rooted at the top-level namespace, e.g. `{"StoryEpisodesPage":{"episodesList":{"button":{"cancel":"Cancel"}}}}`. Include only new keys. If an existing catalog key already has the exact English and meaning, reuse it in code and leave it out of the JSON.
> 3. If the file needs something outside it, **don't build it — describe it** in your report under "Shared changes", with the exact code. Examples:
>    - a label map to turn into a `*_MESSAGE_KEYS` map;
>    - a new label hook like `useOrgRoleLabel`;
>    - an enum namespace such as `CharacterType.label.*`;
>    - a constant that changes from `label` to `messageKey`.
>
>    Reuse existing hooks first (`useEpisodeTitle`, `useLanguageLabel`, `useCharacterTypeLabel`, `useAuditionStatusLabel`, …). Grep `hooks/` and `packages/shared/src/hooks`.
>
> 4. From the repo root, run the pre-commit i18n check on your file: `node packages/eslint-config/scripts/check-i18n-lint-scope.js <file>`. It must list **no hard-coded strings** — Zod messages, returned `{ error / message }` and copy constants count (`/i18n` step 1). A "not in the scope" line is expected: don't edit `i18n-lint-scope.js` — put the entry it prints under "Shared changes".
>
> **Report**:
>
> - how long you took: run `date +%s` first and last, and report the difference;
> - a table of line, English, key and ICU message;
> - the JSON path you wrote;
> - shared changes needed, if any;
> - strings outside this file;
> - skipped strings worth a second look;
> - any identity fixes, i.e. places where a translated string was also used as a key or in a comparison.

⏱ after each wave: `1 Extract (wave <n>)`

## 2. Merge (you, serially)

1. **Shared changes:** apply every agent's "Shared changes" yourself, deduplicating proposals that ask for the same hook or namespace. Write their keys to a fragment `<work>/shared-<catalog>.json` for the right catalog (an enum namespace may belong in `packages/shared/messages`); don't edit catalogs by hand. If a proposal conflicts with another, or needs a decision, ask the user before continuing.
2. **Merge:** `$I18N merge <catalog> <every fragment for that catalog>` — one call per catalog. It deep-merges, sorts and never overwrites. On a **collision** it changes nothing and prints the path and both fragments: rename one key to a more specific content name, update that file's `t()` call to match, and run it again.
3. **Validate the ICU:** `$I18N validate-icu <catalog> --keys <the new key paths>`.
4. **Scope entries:** add every file's entry from the agents' reports to its workspace's `files` in `packages/eslint-config/i18n-lint-scope.js`, in A→Z order. When every source file in a folder now passes the check, add the folder glob `<dir>/**/*.{ts,tsx}` instead of one entry per file.

⏱ `2 Merge`

## 3 ‖ 4. Translate and test at the same time

Tests only need the keys to exist, and the English keys exist after phase 2. So in **one message**, launch the phase-4 test agents **in the background** (`run_in_background: true`), then run phase 3 in the foreground. When both are done: ⏱ `3+4 Translate ‖ tests (overlapped)`.

### 3. Translate the whole batch (one translator, then one reviewer, per target locale)

Run `$I18N todo <catalog> <target>` for each catalog pair to get the keys to translate and drop. Build one context bundle for the whole batch, as in `/i18n` step 6: per key, the file:line, element, snippet, what fills each `{argument}`, plus glossary output. Group the keys by file.

Then run **one** translator agent and **one** native-speaker reviewer agent for the whole batch, both in the foreground, with the prompts from `/i18n` step 6. Catalogs in different packages share the same agents: give them one fragment path per catalog, `<work>/<locale>-<catalog slug>.json`. Several target locales → one translator/reviewer pair per locale, launched in parallel.

Afterwards, for each catalog pair: `$I18N apply <catalog> <target> <fragment>`, then `$I18N parity <catalog> <target>`. Fix structure only, never wording.

When phase 3 finishes, note the time (`$I18N time mark <work>/times.json "3 Translate + review"`).

### 4. Tests, one agent per file (background, parallel with phase 3)

Launch one `general-purpose` agent per localized file, all **in a single message**, in the background. Prompt:

> Write or update the tests for `<file>`, following `.kilo/commands/i18n.md` step 7 (read it first). Repo: `<repo root>`. The English catalog already contains this file's keys:
> `<key list with en values>`.
>
> **The translations are being written while you work.** Assert English text as literals. For each target locale, assert the value from the real catalog instead of a literal: `const tJa = createTestTranslator("ja", "<Namespace>")` from `@/lib/i18n/test-messages/test-messages`, then e.g. `screen.getByText(tJa("button.save"))`. It throws on a missing key, so the test still fails if the component stops using the catalog or the key is missing. Don't run the target-locale tests: they fail until the translations land, and the main agent runs them afterwards.
>
> - Edit only `<file>`'s test file(s), plus any existing test that renders `<file>` and now needs `messages` on its provider. Do not edit `<file>`, the catalogs or any shared file. If a test reveals a bug in `<file>`, report it instead of fixing it.
> - Use realistic fixtures, `describe` groups, the real catalogs (`TEST_MESSAGES`, or `test-server-translations` for server code), and mocks only for external services and heavy children.
> - Run the mutation check from step 7, then restore `<file>` exactly. Confirm the restore with `cmp` against a copy saved in `<scratchpad>`.
> - Run the file's English tests (`bunx vitest run --project unit <paths> -t "<English describe name>"` from the app), then `bunx eslint --max-warnings 0` and `bunx prettier --check` on the files you touched.
>
> **Report:**
>
> - how long you took (`date +%s` first and last);
> - the tests added and updated, with pass/fail;
> - the mutation-check result;
> - any bug found in `<file>`.

When the agents finish, fix any bug they report in a source file yourself; phase 5 re-runs the tests.

## 5. Verify once (you)

- Run `bunx tsc --noEmit -p . --incremental --tsBuildInfoFile <scratchpad>/tsc-<app or package>.tsbuildinfo; echo tsc=$?` once in each touched app/package. Don't pipe it, so the exit code is real.
- Run `bunx prettier --check` on every touched catalog.
- Run the pre-commit i18n check on every localized file at once: `node packages/eslint-config/scripts/check-i18n-lint-scope.js <files…>`. It must exit 0 — no hard-coded text left, and every file covered by the scope.
- Re-run every touched test file together in one vitest run per app, now with every locale. This is the first run of the target-locale tests.
- `git status` must show only the batch's files, catalogs, tests and `i18n-lint-scope.js`. Format with `prettier --write <exact paths>` only, never a computed or directory-wide list.

⏱ `5 Verify`

## 6. Report

- **Processing time first:**
  - paste the output of `$I18N time report <work>/times.json` (`Total processing time: Xm Ys` plus the per-phase table), followed by `<n> files · <n> keys · <locales>`;
  - under the overlapped row, list the phase-3 time and the slowest test agent's self-reported time. The overlapped row's duration is the wall-clock time actually spent; the difference from their sum is the time saved.
- **Summary:** a table of file, namespace, keys added, tests and result.
- **One strings table for the whole batch:** file, line, English, key, translations and reviewer verdict, with CHANGED and QUESTION rows first.
- **English differences** from the old hard-coded text: each grammar fix (old → new), from every agent's report. Anything else is a bug to fix before reporting.
- **Shared changes applied:** hooks, key maps, enum namespaces, `i18n-lint-scope.js` entries. Also note any key collisions you renamed.
- **Skipped files and strings:** skipped paths, with the reason; strings outside these files (candidates for the next batch); skipped strings worth a second look.
- **Open questions** from the agents, and the reminder that this is an AI draft that needs a human native-speaker review before release.
