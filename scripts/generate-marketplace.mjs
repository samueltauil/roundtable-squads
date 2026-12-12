// Aggregate every plugins/<name>/plugin.json into .github/plugin/marketplace.json.
//
// Usage:
//   node scripts/generate-marketplace.mjs          Write marketplace.json
//   node scripts/generate-marketplace.mjs --check   Verify it is in sync (CI); exits non-zero if not
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, relative } from "node:path";
import {
  paths,
  repoRoot,
  buildMarketplace,
  loadExistingMarketplace,
} from "./lib/marketplace.mjs";

const rel = (p) => relative(repoRoot, p);

function serialize(doc) {
  return JSON.stringify(doc, null, 2) + "\n";
}

function main() {
  const check = process.argv.includes("--check");
  const existing = loadExistingMarketplace();
  const generated = serialize(buildMarketplace(existing));

  if (check) {
    const current = existing !== null ? serialize(existing) : null;
    if (current !== generated) {
      console.error(
        `✗ ${rel(paths.marketplaceFile)} is out of date.\n` +
          `  Run "npm run marketplace" and commit the result.`,
      );
      process.exit(1);
    }
    console.log(`✓ ${rel(paths.marketplaceFile)} is in sync with plugins/.`);
    return;
  }

  mkdirSync(dirname(paths.marketplaceFile), { recursive: true });
  writeFileSync(paths.marketplaceFile, generated);
  const count = buildMarketplace(existing).plugins.length;
  console.log(`✓ Wrote ${rel(paths.marketplaceFile)} with ${count} plugin(s).`);
}

main();
