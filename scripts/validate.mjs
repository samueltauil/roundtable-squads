// Validate every plugin.json and the aggregated marketplace.json against the
// official Copilot plugin schemas, plus repo-level cross-checks.
//
// Usage: node scripts/validate.mjs
// Exits non-zero on any schema violation or cross-check failure.
import { existsSync } from "node:fs";
import { join, relative } from "node:path";
import Ajv from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import {
  paths,
  repoRoot,
  readJson,
  loadPlugins,
  loadExistingMarketplace,
  sourceToRelativePath,
  checkPlan,
} from "./lib/marketplace.mjs";

const rel = (p) => relative(repoRoot, p);

function formatErrors(errors) {
  return (errors ?? [])
    .map((e) => `    - ${e.instancePath || "(root)"} ${e.message}` +
      (e.params && Object.keys(e.params).length
        ? ` (${JSON.stringify(e.params)})`
        : ""))
    .join("\n");
}

function main() {
  const ajv = new Ajv({ allErrors: true, allowUnionTypes: true, strict: false });
  addFormats(ajv);

  const validatePlugin = ajv.compile(readJson(paths.pluginSchema));
  const validateMarketplace = ajv.compile(readJson(paths.marketplaceSchema));

  const errors = [];
  const plugins = loadPlugins();

  // 1. Validate each plugin.json.
  for (const plugin of plugins) {
    if (!validatePlugin(plugin.manifest)) {
      errors.push(
        `✗ ${rel(plugin.manifestPath)} failed schema validation:\n${formatErrors(validatePlugin.errors)}`,
      );
    }
    // Directory name should match the manifest name for predictable sources.
    if (plugin.manifest.name && plugin.manifest.name !== plugin.slug) {
      errors.push(
        `✗ ${rel(plugin.manifestPath)}: manifest name "${plugin.manifest.name}" does not match directory "${plugin.slug}".`,
      );
    }
  }

  // Duplicate plugin names across directories.
  const seen = new Map();
  for (const plugin of plugins) {
    const name = plugin.manifest.name ?? plugin.slug;
    if (seen.has(name)) {
      errors.push(`✗ Duplicate plugin name "${name}" in ${plugin.slug} and ${seen.get(name)}.`);
    } else {
      seen.set(name, plugin.slug);
    }
  }

  // 1b. roundtable seating plans (plugins/<name>/roundtable.json), when present.
  const validatePlan = ajv.compile(readJson(paths.roundtableSchema));
  for (const plugin of plugins) {
    const planPath = join(plugin.dir, "roundtable.json");
    if (!existsSync(planPath)) continue;
    const plan = readJson(planPath);
    if (plan.seats && plan.team) {
      errors.push(`✗ ${rel(planPath)}: has both "seats" and its deprecated alias "team"; keep only "seats".`);
      continue;
    }
    if (!plan.seats && !plan.team) {
      errors.push(`✗ ${rel(planPath)}: missing "seats", the list of agents that take a seat.`);
      continue;
    }
    if (!validatePlan(plan)) {
      errors.push(`✗ ${rel(planPath)} failed schema validation:\n${formatErrors(validatePlan.errors)}`);
      continue;
    }
    for (const msg of checkPlan(plan, plugin.dir)) errors.push(`✗ ${rel(planPath)}: ${msg}`);
  }

  // 2. Validate marketplace.json (if present) and cross-check against plugins.
  const marketplace = loadExistingMarketplace();
  if (!marketplace) {
    errors.push(`✗ Missing ${rel(paths.marketplaceFile)}. Run "npm run marketplace" to generate it.`);
  } else {
    if (!validateMarketplace(marketplace)) {
      errors.push(
        `✗ ${rel(paths.marketplaceFile)} failed schema validation:\n${formatErrors(validateMarketplace.errors)}`,
      );
    }

    const entries = Array.isArray(marketplace.plugins) ? marketplace.plugins : [];
    const entryNames = new Set();

    for (const entry of entries) {
      if (entryNames.has(entry.name)) {
        errors.push(`✗ Duplicate marketplace entry "${entry.name}".`);
      }
      entryNames.add(entry.name);

      const relPath = sourceToRelativePath(entry.source);
      if (relPath !== null) {
        const abs = join(repoRoot, relPath, "plugin.json");
        if (!existsSync(abs)) {
          errors.push(
            `✗ Marketplace entry "${entry.name}" source "${entry.source}" does not resolve to a plugin.json.`,
          );
        }
        const matching = plugins.find((p) => `plugins/${p.slug}` === relPath || p.slug === relPath.replace(/^plugins\//, ""));
        if (matching && matching.manifest.name && matching.manifest.name !== entry.name) {
          errors.push(
            `✗ Marketplace entry "${entry.name}" name differs from plugin manifest "${matching.manifest.name}".`,
          );
        }
      }
    }

    // Every local plugin directory must be listed in the marketplace.
    for (const plugin of plugins) {
      const name = plugin.manifest.name ?? plugin.slug;
      if (!entryNames.has(name)) {
        errors.push(
          `✗ Plugin "${name}" (plugins/${plugin.slug}) is not listed in marketplace.json. Run "npm run marketplace".`,
        );
      }
    }
  }

  if (errors.length > 0) {
    console.error(`\nValidation failed with ${errors.length} error(s):\n`);
    console.error(errors.join("\n\n"));
    console.error("");
    process.exit(1);
  }

  console.log(
    `✓ Validation passed: ${plugins.length} plugin(s) and marketplace.json conform to the official schema, and every roundtable.json seating plan is valid.`,
  );
}

main();
