// Shared helpers for the marketplace tooling (validation + generation).
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
export const repoRoot = resolve(here, "..", "..");

export const paths = {
  schemasDir: join(repoRoot, "schemas"),
  pluginSchema: join(repoRoot, "schemas", "plugin.schema.json"),
  marketplaceSchema: join(repoRoot, "schemas", "marketplace.schema.json"),
  roundtableSchema: join(repoRoot, "schemas", "roundtable.schema.json"),
  pluginsDir: join(repoRoot, "plugins"),
  marketplaceFile: join(repoRoot, ".github", "plugin", "marketplace.json"),
};

export function readJson(path) {
  const raw = readFileSync(path, "utf8");
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new Error(`Invalid JSON in ${path}: ${err.message}`);
  }
}

// Discover every plugins/<name>/plugin.json directory.
export function discoverPluginDirs() {
  if (!existsSync(paths.pluginsDir)) return [];
  return readdirSync(paths.pluginsDir)
    .filter((entry) => {
      const dir = join(paths.pluginsDir, entry);
      return statSync(dir).isDirectory() && existsSync(join(dir, "plugin.json"));
    })
    .sort()
    .map((entry) => ({
      slug: entry,
      dir: join(paths.pluginsDir, entry),
      manifestPath: join(paths.pluginsDir, entry, "plugin.json"),
    }));
}

// Load discovered plugins together with their parsed manifests.
export function loadPlugins() {
  return discoverPluginDirs().map((p) => ({
    ...p,
    manifest: readJson(p.manifestPath),
  }));
}

// Normalize a marketplace entry `source` to a repo-relative path, or null if
// the source is not a local relative path (e.g., a GitHub/URL source object).
export function sourceToRelativePath(source) {
  if (typeof source === "string") {
    if (source.startsWith("./")) return source.slice(2);
    if (source.startsWith("/") || /^[a-z]+:\/\//i.test(source)) return null;
    return source;
  }
  return null;
}

// Fields copied from a plugin.json into its marketplace entry.
const ENTRY_FIELDS = [
  "description",
  "version",
  "author",
  "homepage",
  "repository",
  "license",
  "keywords",
  "category",
  "tags",
];

// Build a single marketplace plugin entry from a plugin manifest.
export function buildEntry(plugin) {
  const entry = {
    name: plugin.manifest.name ?? plugin.slug,
    source: `./plugins/${plugin.slug}`,
  };
  for (const field of ENTRY_FIELDS) {
    if (plugin.manifest[field] !== undefined) entry[field] = plugin.manifest[field];
  }
  return entry;
}

// Aggregate all plugins into a marketplace document, preserving top-level
// name/owner/metadata from an existing marketplace.json when present.
export function buildMarketplace(existing) {
  const plugins = loadPlugins().map(buildEntry);
  const base = existing ?? {};
  return {
    name: base.name ?? "my-marketplace",
    owner: base.owner ?? { name: "Your Organization" },
    ...(base.metadata ? { metadata: base.metadata } : {}),
    plugins,
  };
}

export function loadExistingMarketplace() {
  return existsSync(paths.marketplaceFile) ? readJson(paths.marketplaceFile) : null;
}

// Rules the JSON schema can't express for a roundtable.json seating plan. Returns error messages.
export function checkPlan(plan, pluginDir) {
  const errors = [];
  // `team` is the deprecated name for `seats`.
  const seats = plan.seats ?? plan.team;
  for (const seat of seats) {
    if (!existsSync(join(pluginDir, "agents", `${seat.agent}.agent.md`))) {
      errors.push(`seat "${seat.agent}" has no agents/${seat.agent}.agent.md in this plugin.`);
    }
  }
  const vetoes = seats.filter((s) => s.veto).length;
  if (vetoes > 2) errors.push(`${vetoes} seats hold a veto; at most two may.`);
  for (const duty of ["edge-cases", "readiness"]) {
    if (seats.filter((s) => s.duty === duty).length > 1) errors.push(`more than one seat has the "${duty}" duty.`);
  }
  const nicks = seats.map((s) => (s.nick ?? s.agent).toLowerCase());
  const dup = nicks.find((n, i) => nicks.indexOf(n) !== i);
  if (dup) errors.push(`two seats share the nick "${dup}".`);
  return errors;
}
