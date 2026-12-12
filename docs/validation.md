# How validation works

Every change to a plugin or the marketplace is checked automatically. This page
documents exactly what runs, in what order, and how each check can fail.

## The two commands

| Command | Script | Purpose |
| ------- | ------ | ------- |
| `npm run validate` | `scripts/validate.mjs` | Validate all `plugin.json` files and `marketplace.json` against the official schema, plus repo-level cross-checks. |
| `npm run marketplace:check` | `scripts/generate-marketplace.mjs --check` | Verify the committed `marketplace.json` is byte-for-byte identical to what the generator would produce (the **sync check**). |

`npm run marketplace` (no `--check`) regenerates the file instead of checking it.

Both `validate` and `marketplace:check` run in CI on every pull request via
[`.github/workflows/validate-marketplace.yml`](../.github/workflows/validate-marketplace.yml),
and you can run them locally at any time.

## Schema validation (official reference)

Validation uses [AJV](https://ajv.js.org/) with JSON Schemas that encode the
[official GitHub Copilot plugin manifest reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference):

- [`schemas/plugin.schema.json`](../schemas/plugin.schema.json) — the `plugin.json` manifest.
- [`schemas/marketplace.schema.json`](../schemas/marketplace.schema.json) — the `marketplace.json` manifest.

Both schemas use `"additionalProperties": false`, so any field **not** in the
official spec is rejected. This keeps manifests from drifting away from what the
Copilot clients actually understand.

### What the plugin schema enforces

- `name` is **required**, kebab-case (`^[a-z0-9]+(-[a-z0-9]+)*$`), max 64 chars.
- `description` max 1024 chars; `version` must be semver-shaped.
- `author` is `{ name* , email?, url? }` with a valid email/URL format.
- Optional metadata: `homepage`, `repository`, `license`, `keywords[]`,
  `category`, `tags[]`.
- Component fields (`agents`, `skills`, `commands`, `hooks`, `extensions`,
  `mcpServers`, `lspServers`) accept the documented string / array / object shapes.

### What the marketplace schema enforces

- Required top-level: `name` (kebab-case, max 64), `owner` (`{ name*, email? }`),
  and `plugins[]`.
- Optional `metadata` (`{ description?, version?, pluginRoot? }`).
- Each plugin entry requires `name` and `source`; all other entry fields are
  optional and typed per the official spec.

## Cross-checks (beyond the schema)

After schema validation, `scripts/validate.mjs` runs repository-level checks that
a schema alone cannot express:

1. **Directory ↔ manifest name match** — `plugins/<dir>/plugin.json` must have
   `name` equal to `<dir>`, so `source` paths are predictable.
2. **No duplicate plugin names** across plugin directories.
3. **No duplicate marketplace entries** — each entry `name` appears once.
4. **Source resolves** — every entry whose `source` is a local relative path must
   point at a directory that actually contains a `plugin.json`.
5. **Entry name matches its plugin** — a marketplace entry's `name` must equal the
   `name` in the plugin it points to.
6. **Every plugin is listed** — each `plugins/*` directory must have a matching
   entry in `marketplace.json` (nothing silently omitted from the catalog).
7. **`marketplace.json` exists** — a missing file is an error (run
   `npm run marketplace`).

On failure the script prints one line per problem (prefixed `✗`) and exits
non-zero. On success it prints a summary of how many plugins passed.

## The sync check

`npm run marketplace:check` regenerates the marketplace document **in memory**
from the current `plugins/*/plugin.json` files and compares it to the committed
`.github/plugin/marketplace.json`. If they differ — for example you edited a
plugin's description but forgot to regenerate — it fails and tells you to run
`npm run marketplace` and commit the result.

The generator preserves the top-level `name`, `owner`, and `metadata` from the
existing file, and rewrites only the `plugins` array (deterministically ordered),
so your org identity is never overwritten.

## Running locally

```bash
npm install            # first time only
npm run validate       # schema + cross-checks
npm run marketplace    # regenerate marketplace.json
npm run marketplace:check   # confirm it is in sync
```

## In CI

The workflow triggers on pull requests (and pushes to `main`) that touch
`plugins/**`, `.github/plugin/**`, `schemas/**`, `scripts/**`, or the package
manifests. It runs `npm ci`, then `npm run validate`, then
`npm run marketplace:check`. A red check on a PR means one of the failures above
— read the log for the exact `✗` line.
