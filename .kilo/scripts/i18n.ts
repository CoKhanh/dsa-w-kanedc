/// <reference types="node" />
/**
 * Deterministic helpers for /i18n and /i18n-batch — the catalog work no agent
 * should do by hand (merging, sorting, structure checks, ICU parsing, picking
 * the keys to translate) plus a phase timer for the report.
 *
 *   bun .kilo/scripts/i18n.ts <command> …
 *
 *   merge <catalog> <fragment.json…>        deep-merge new keys, sort; fails on
 *                                           a collision, never overwrites
 *   validate-icu <catalog> [--keys a.b,c.d] parse messages with formatjs
 *   todo <source> <target> [--base <ref>]   keys to translate / drop (JSON)
 *   apply <source> <target> <fragment.json> write translations, drop keys the
 *                                           source no longer has, source order
 *   parity <source> <target>                same key paths + order, no empty
 *                                           values, same ICU arguments,
 *                                           selectors, `#` and tags per key
 *   slice <catalog> <Namespace[.path]…>     print only these subtrees
 *   glossary <term…>                        existing en → ja for each term,
 *                                           across every messages/en.json
 *   time start|mark|report <file> [label]   phase timer
 *
 * Fragments are nested JSON rooted at the top-level namespace, e.g.
 * `{"NavUser":{"menuItem":{"logOut":"Log out"}}}`. Every command exits 1 on a
 * problem, printing one line per problem.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
// Hoisted from next-intl's dependency; this script is never bundled.
import {
  parse,
  TYPE,
  type MessageFormatElement,
} from "@formatjs/icu-messageformat-parser";

type Catalog = { [key: string]: Catalog | string };

const ROOT = execFileSync("git", ["rev-parse", "--show-toplevel"], {
  encoding: "utf8",
}).trim();

const isObject = (value: unknown): value is Catalog =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const readCatalog = (file: string): Catalog =>
  JSON.parse(readFileSync(file, "utf8")) as Catalog;

/** A→Z at every level, case-insensitive — the order /i18n step 4 defines. */
const sortCatalog = (catalog: Catalog): Catalog =>
  Object.fromEntries(
    Object.keys(catalog)
      .sort((a, b) => a.localeCompare(b, "en"))
      .map((key) => {
        const value = catalog[key]!;
        return [key, isObject(value) ? sortCatalog(value) : value];
      })
  );

const writeCatalog = (file: string, catalog: Catalog) =>
  writeFileSync(file, `${JSON.stringify(catalog, null, 2)}\n`);

/** Leaf paths in file order, joined with ".". */
function flatten(catalog: Catalog, prefix = ""): Map<string, string> {
  const leaves = new Map<string, string>();
  for (const [key, value] of Object.entries(catalog)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (isObject(value)) {
      for (const [p, v] of flatten(value, path)) leaves.set(p, v);
    } else {
      leaves.set(path, value);
    }
  }
  return leaves;
}

function setPath(catalog: Catalog, path: string, value: string) {
  const keys = path.split(".");
  let node = catalog;
  for (const key of keys.slice(0, -1)) {
    if (!isObject(node[key])) node[key] = {};
    node = node[key] as Catalog;
  }
  node[keys.at(-1)!] = value;
}

/** The file at `ref`, or {} when it didn't exist there (a new catalog). */
function readAtRef(file: string, ref: string): Catalog {
  try {
    const content = execFileSync(
      "git",
      ["show", `${ref}:${relative(ROOT, resolve(file))}`],
      { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }
    );
    return JSON.parse(content) as Catalog;
  } catch {
    return {};
  }
}

function fail(problems: string[], ok: string) {
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  console.log(ok);
}

const flag = (args: string[], name: string) => {
  const index = args.indexOf(name);
  if (index === -1) return undefined;
  const value = args[index + 1];
  args.splice(index, 2);
  return value;
};

// ---------------------------------------------------------------------------

function merge([catalogFile, ...fragmentFiles]: string[]) {
  if (!catalogFile || !fragmentFiles.length) usage();
  const catalog = readCatalog(catalogFile);
  const problems: string[] = [];
  const origin = new Map<string, string>();
  let added = 0;

  const mergeInto = (
    target: Catalog,
    source: Catalog,
    prefix: string,
    from: string
  ) => {
    for (const [key, value] of Object.entries(source)) {
      const path = prefix ? `${prefix}.${key}` : key;
      const current = target[key];
      if (current === undefined) {
        target[key] = value;
        const leaves = isObject(value)
          ? [...flatten(value, path).keys()]
          : [path];
        for (const leaf of leaves) origin.set(leaf, from);
        added += leaves.length;
      } else if (isObject(current) && isObject(value)) {
        mergeInto(current, value, path, from);
      } else if (current !== value) {
        const owner = origin.get(path) ?? "the catalog";
        problems.push(
          `collision ${path}: ${JSON.stringify(current)} (${owner}) vs ${JSON.stringify(value)} (${from})`
        );
      }
    }
  };

  for (const file of fragmentFiles) {
    mergeInto(catalog, readCatalog(file), "", basename(file));
  }
  if (problems.length) fail(problems, "");
  writeCatalog(catalogFile, sortCatalog(catalog));
  console.log(`merged ${added} new key(s) into ${catalogFile}, sorted`);
}

function parseMessage(message: string) {
  return parse(message, { requiresOtherClause: true });
}

function validateIcu(args: string[]) {
  const keys = flag(args, "--keys")?.split(",");
  const [catalogFile] = args;
  if (!catalogFile) usage();
  const leaves = flatten(readCatalog(catalogFile));
  const problems: string[] = [];
  for (const path of keys ?? leaves.keys()) {
    const message = leaves.get(path);
    if (message === undefined) {
      problems.push(`missing ${path}`);
      continue;
    }
    try {
      parseMessage(message);
    } catch (error) {
      problems.push(
        `invalid ${path}: ${(error as Error).message} — ${JSON.stringify(message)}`
      );
    }
  }
  fail(problems, `${keys?.length ?? leaves.size} message(s) parse`);
}

/** /i18n step 6's rules: what the translator must write and what goes. */
function todo(args: string[]) {
  const base = flag(args, "--base") ?? "main";
  const [sourceFile, targetFile] = args;
  if (!sourceFile || !targetFile) usage();
  const source = flatten(readCatalog(sourceFile));
  const target = flatten(readCatalog(targetFile));
  const baseSource = flatten(readAtRef(sourceFile, base));
  const baseTarget = flatten(readAtRef(targetFile, base));

  const translate: Record<string, string> = {};
  for (const [path, english] of source) {
    const translation = target.get(path);
    const missing = !translation?.trim();
    // English changed on this branch but the translation didn't follow.
    const stale =
      baseSource.has(path) &&
      baseSource.get(path) !== english &&
      baseTarget.get(path) === translation;
    if (missing || stale) translate[path] = english;
  }
  const drop = [...target.keys()].filter((path) => !source.has(path));
  console.log(JSON.stringify({ translate, drop }, null, 2));
}

/**
 * Writes the fragment's translations, then rebuilds the target in the
 * source's key order — which also drops every key the source no longer has.
 */
function apply([sourceFile, targetFile, fragmentFile]: string[]) {
  if (!sourceFile || !targetFile || !fragmentFile) usage();
  const source = flatten(readCatalog(sourceFile));
  const target = flatten(readCatalog(targetFile));
  const fragment = flatten(readCatalog(fragmentFile));
  const problems = [...fragment.keys()]
    .filter((path) => !source.has(path))
    .map((path) => `not in source: ${path}`);
  if (problems.length) fail(problems, "");

  for (const [path, value] of fragment) target.set(path, value);
  const rebuilt: Catalog = {};
  for (const path of source.keys()) {
    const value = target.get(path);
    if (value !== undefined) setPath(rebuilt, path, value);
  }
  const dropped = [...target.keys()].filter((path) => !source.has(path));
  writeCatalog(targetFile, rebuilt);
  console.log(
    `wrote ${fragment.size} translation(s) to ${targetFile}` +
      (dropped.length ? `; dropped ${dropped.join(", ")}` : "")
  );
}

/** What a translation must keep: arguments, selectors, `#`, tags. */
function signature(elements: MessageFormatElement[], out = new Set<string>()) {
  for (const element of elements) {
    switch (element.type) {
      case TYPE.argument:
        out.add(`{${element.value}}`);
        break;
      case TYPE.number:
      case TYPE.date:
      case TYPE.time:
        out.add(`{${element.value}, ${TYPE[element.type]}}`);
        break;
      case TYPE.select:
      case TYPE.plural: {
        const kind = element.type === TYPE.select ? "select" : "plural";
        const options = Object.keys(element.options).sort().join("|");
        out.add(`{${element.value}, ${kind}, ${options}}`);
        for (const option of Object.values(element.options))
          signature(option.value, out);
        break;
      }
      case TYPE.pound:
        out.add("#");
        break;
      case TYPE.tag:
        out.add(`<${element.value}>`);
        signature(element.children, out);
        break;
    }
  }
  return out;
}

function parity([sourceFile, targetFile]: string[]) {
  if (!sourceFile || !targetFile) usage();
  const source = flatten(readCatalog(sourceFile));
  const target = flatten(readCatalog(targetFile));
  const problems: string[] = [];

  for (const path of source.keys())
    if (!target.has(path)) problems.push(`missing in target: ${path}`);
  for (const path of target.keys())
    if (!source.has(path)) problems.push(`extra in target: ${path}`);
  const shared = [...source.keys()].filter((path) => target.has(path));
  const targetOrder = [...target.keys()].filter((path) => source.has(path));
  const firstOff = shared.findIndex((path, i) => targetOrder[i] !== path);
  if (firstOff !== -1)
    problems.push(`order differs from source at ${shared[firstOff]}`);

  for (const path of shared) {
    const translation = target.get(path)!;
    if (!translation.trim()) {
      problems.push(`empty: ${path}`);
      continue;
    }
    let expected: Set<string>;
    let actual: Set<string>;
    try {
      expected = signature(parseMessage(source.get(path)!));
    } catch {
      continue; // validate-icu reports broken English
    }
    try {
      actual = signature(parseMessage(translation));
    } catch (error) {
      problems.push(`invalid ICU ${path}: ${(error as Error).message}`);
      continue;
    }
    const lost = [...expected].filter((part) => !actual.has(part));
    const gained = [...actual].filter((part) => !expected.has(part));
    if (lost.length || gained.length) {
      problems.push(
        `ICU mismatch ${path}:` +
          (lost.length ? ` missing ${lost.join(" ")}` : "") +
          (gained.length ? ` unexpected ${gained.join(" ")}` : "")
      );
    }
  }
  fail(problems, `parity OK: ${source.size} key(s)`);
}

function slice([catalogFile, ...paths]: string[]) {
  if (!catalogFile || !paths.length) usage();
  const catalog = readCatalog(catalogFile);
  const out: Catalog = {};
  for (const path of paths) {
    let node: Catalog | string | undefined = catalog;
    for (const key of path.split("."))
      node = isObject(node) ? node[key] : undefined;
    if (node === undefined) {
      console.error(`(none) ${path}`);
      continue;
    }
    const keys = path.split(".");
    let parent = out;
    for (const key of keys.slice(0, -1)) {
      if (!isObject(parent[key])) parent[key] = {};
      parent = parent[key] as Catalog;
    }
    parent[keys.at(-1)!] = node;
  }
  console.log(JSON.stringify(out, null, 2));
}

/** Every `apps/*` / `packages/*` catalog pair, so terms stay consistent. */
function catalogPairs() {
  return ["apps", "packages"].flatMap((group) =>
    readdirSync(join(ROOT, group))
      .map((name) => join(ROOT, group, name, "messages"))
      .filter((dir) => existsSync(join(dir, "en.json")))
      .map((dir) => ({
        label: relative(ROOT, dirname(dir)),
        en: flatten(readCatalog(join(dir, "en.json"))),
        ja: existsSync(join(dir, "ja.json"))
          ? flatten(readCatalog(join(dir, "ja.json")))
          : new Map<string, string>(),
      }))
  );
}

function glossary(args: string[]) {
  const limit = Number(flag(args, "--limit") ?? 12);
  if (!args.length) usage();
  const pairs = catalogPairs();
  for (const term of args) {
    const needle = term.toLowerCase();
    // One row per distinct en → ja pair, so a repeated label doesn't crowd
    // out the other renderings of the term.
    const rows = new Map<string, { en: string; ja: string; keys: string[] }>();
    for (const { label, en, ja } of pairs) {
      for (const [path, value] of en) {
        if (!value.toLowerCase().includes(needle)) continue;
        const translation = ja.get(path) ?? "(no ja)";
        const id = `${value}\0${translation}`;
        const row = rows.get(id) ?? { en: value, ja: translation, keys: [] };
        row.keys.push(`${label} ${path}`);
        rows.set(id, row);
      }
    }
    const hits = [...rows.values()]
      // Short messages first: they're the term itself, not a sentence.
      .sort((a, b) => a.en.length - b.en.length)
      .map(
        ({ en, ja, keys }) =>
          `  ${en} | ${ja} | ${keys[0]}${keys.length > 1 ? ` (+${keys.length - 1} more)` : ""}`
      );
    console.log(`${term} (${hits.length} distinct)`);
    console.log(hits.slice(0, limit).join("\n") || "  —");
  }
}

// ---------------------------------------------------------------------------

type Times = { start: number; marks: { label: string; at: number }[] };

const formatDuration = (ms: number) => {
  const seconds = Math.round(ms / 1000);
  return `${Math.floor(seconds / 60)}m ${String(seconds % 60).padStart(2, "0")}s`;
};

function time([action, file, ...labelParts]: string[]) {
  if (!file) usage();
  const label = labelParts.join(" ");
  if (action === "start") {
    writeFileSync(file, JSON.stringify({ start: Date.now(), marks: [] }));
    console.log(`timer started: ${file}`);
    return;
  }
  if (!existsSync(file)) {
    console.error(`no timer at ${file} — run "time start" first`);
    process.exit(1);
  }
  const times = JSON.parse(readFileSync(file, "utf8")) as Times;
  if (action === "mark") {
    if (!label) usage();
    times.marks.push({ label, at: Date.now() });
    writeFileSync(file, JSON.stringify(times));
    console.log(
      `${label}: ${formatDuration(Date.now() - times.start)} elapsed`
    );
    return;
  }
  if (action !== "report") usage();
  const end = times.marks.at(-1)?.at ?? Date.now();
  console.log(`Total processing time: ${formatDuration(end - times.start)}\n`);
  console.log("| Phase | Duration | Ended at |");
  console.log("| --- | --- | --- |");
  let previous = times.start;
  for (const { label: phase, at } of times.marks) {
    console.log(
      `| ${phase} | ${formatDuration(at - previous)} | +${formatDuration(at - times.start)} |`
    );
    previous = at;
  }
}

// ---------------------------------------------------------------------------

function usage(): never {
  const header = readFileSync(new URL(import.meta.url), "utf8").match(
    /\/\*\*([\s\S]*?)\*\//
  )![1]!;
  console.error(header.replace(/^ \* ?/gm, ""));
  process.exit(2);
}

const [command, ...rest] = process.argv.slice(2);
const commands: Record<string, (args: string[]) => void> = {
  merge,
  "validate-icu": validateIcu,
  todo,
  apply,
  parity,
  slice,
  glossary,
  time,
};
const run = command ? commands[command] : undefined;
if (!run) usage();
run(rest);
