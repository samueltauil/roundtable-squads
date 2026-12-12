# Validation

Two commands check every change, locally and in CI:

| Command | What it does |
|---|---|
| `npm run validate` | Checks every `plugin.json`, every `roundtable.json` and `marketplace.json` against their schemas, plus the cross-checks below. |
| `npm run marketplace:check` | Checks that the committed `marketplace.json` matches what the generator would write. |

`npm run marketplace` regenerates `marketplace.json` instead of checking it. All three scripts live in [`scripts/`](../scripts).

When a check fails, the script prints one line per problem, starting with `✗`, and exits with an error.

## Plugin and marketplace schemas

[`schemas/plugin.schema.json`](../schemas/plugin.schema.json) and [`schemas/marketplace.schema.json`](../schemas/marketplace.schema.json) follow the [official Copilot plugin reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference). Both reject fields the reference doesn't define, so manifests stay readable by every Copilot client.

For `plugin.json`, that means:

- `name` is required, kebab-case and at most 64 characters;
- `description` is at most 1,024 characters and `version` looks like semver;
- `author` is `{ name, email?, url? }`;
- `homepage`, `repository`, `license`, `keywords`, `category` and `tags` are optional;
- component fields (`agents`, `skills`, `commands`, `hooks`, `extensions`, `mcpServers`, `lspServers`) take the documented shapes.

`marketplace.json` needs a `name`, an `owner` and a `plugins` list, and each entry needs a `name` and a `source`.

## Seating plans

Each `roundtable.json` is checked against [`schemas/roundtable.schema.json`](../schemas/roundtable.schema.json) and then:

- every seat's `agent` has a matching `agents/<agent>.agent.md` in the same plugin;
- there are 2 to 7 seats, using `seats` or the older `team`, but not both;
- at most two seats hold a veto;
- at most one seat has each duty (`edge-cases`, `readiness`);
- no two seats share a nick.

## Cross-checks

- Each plugin's folder name matches its `name`, and no two plugins share a name.
- `marketplace.json` exists, and no plugin appears in it twice.
- Every local `source` points to a folder with a `plugin.json`, and the entry's name matches that plugin.
- Every folder in `plugins/` is listed in `marketplace.json`.

## The sync check

`npm run marketplace:check` builds the catalog in memory from `plugins/*/plugin.json` and compares it with the committed file. If you changed a plugin's description and forgot to regenerate, it fails and asks you to run `npm run marketplace`.

The generator keeps the top-level `name`, `owner` and `metadata` and rewrites only the `plugins` list, sorted by folder name.

## In CI

[`.github/workflows/validate-marketplace.yml`](../.github/workflows/validate-marketplace.yml) runs `npm ci`, `npm run validate` and `npm run marketplace:check`. It runs on pull requests that touch `plugins/`, `.github/plugin/`, `schemas/`, `scripts/` or the package files, on pushes to `main` that touch the first four, and on demand. A red check means one of the failures above; the log shows the `✗` line.
