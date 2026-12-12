# Copilot Plugin Marketplace Template

A **template repository** for standing up and maintaining a **centralized,
organization-wide GitHub Copilot plugin marketplace**. Fork it (or click **Use
this template**) to give your org a single, governed source for Copilot
**agents, skills, hooks, MCP servers, and extensions** — packaged as installable
plugins that every team can standardize on.

It is designed to be used directly, or as the implementation behind an org's
[`.github-private`](docs/setup-org-enterprise.md) repository for org-wide
plugin standardization and distribution.

> Inspired by and modeled on [samueltauil/copilot-plugins](https://github.com/samueltauil/copilot-plugins),
> a working reference marketplace.

## What you get

- **Official-schema validation** — `plugin.json` and `marketplace.json` are
  validated against JSON Schemas grounded on the
  [official GitHub plugin reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference).
- **Auto-aggregated marketplace** — `marketplace.json` is generated from each
  plugin's manifest, so the catalog never drifts from what's in `plugins/`.
- **CI enforcement** — a PR workflow validates every change and fails if
  `marketplace.json` is out of sync.
- **Contribution flow** — a [**"Propose a new plugin" issue form**](.github/ISSUE_TEMPLATE/new-plugin.yml),
  a PR template with a contributor checklist, and automatic PR validation.

## Repository layout

```
.github/
  ISSUE_TEMPLATE/new-plugin.yml   # propose a new plugin
  plugin/marketplace.json         # aggregated marketplace manifest (generated)
  workflows/validate-marketplace.yml
  PULL_REQUEST_TEMPLATE.md
schemas/                          # official plugin.json + marketplace.json schemas
scripts/                          # validate.mjs + generate-marketplace.mjs
plugins/                          # one directory per plugin (each with plugin.json)
docs/                             # setup + contribution guides
```

## Use this template

1. Click **Use this template** (or fork), then clone your new repo.
2. Edit `.github/plugin/marketplace.json` top-level `name` and `owner` to match
   your organization. (The `plugins` array is regenerated automatically.)
3. Add plugins under `plugins/` (see [contributing a plugin](docs/contributing-a-plugin.md)).

## Tooling

```bash
npm install              # install validator dependencies (ajv, ajv-formats)
npm run validate         # validate all plugin.json + marketplace.json
npm run marketplace      # regenerate .github/plugin/marketplace.json from plugins/
npm run marketplace:check # verify marketplace.json is in sync (used in CI)
```

See [docs/validation.md](docs/validation.md) for a full breakdown of every check.

## Contributing & validation

New plugins can be proposed two ways:

- **Open an issue** with the **"Propose a new plugin"** form
  ([.github/ISSUE_TEMPLATE/new-plugin.yml](.github/ISSUE_TEMPLATE/new-plugin.yml)),
  which collects the plugin name, description, category, components, source, and a
  submission checklist. New → Issues → *Propose a new plugin* in the GitHub UI.
- **Open a pull request** directly, adding `plugins/<name>/plugin.json` and
  regenerating `marketplace.json`. The
  [PR template](.github/PULL_REQUEST_TEMPLATE.md) provides the checklist.

Every PR that touches plugins, schemas, or scripts is validated automatically by
[`.github/workflows/validate-marketplace.yml`](.github/workflows/validate-marketplace.yml),
which runs schema validation, repository cross-checks, and the `marketplace.json`
sync check. **How validation works** is documented in full in
[docs/validation.md](docs/validation.md); the step-by-step author guide is in
[docs/contributing-a-plugin.md](docs/contributing-a-plugin.md).

## Consuming the marketplace

Once your repo has plugins, teams add it as a marketplace:

**Copilot CLI**

```bash
copilot plugin marketplace add YOUR_ORG/YOUR_REPO
copilot plugin marketplace browse my-marketplace
copilot plugin install my-plugin@my-marketplace
```

**VS Code** — add it to the `chat.plugins.marketplaces` setting:

```json
{ "chat.plugins.marketplaces": ["YOUR_ORG/YOUR_REPO"] }
```

**Org-wide auto-install** — see [docs/setup-org-enterprise.md](docs/setup-org-enterprise.md)
for the `.github-private/copilot/managed-settings.json` approach.

More: [CLI setup](docs/setup-cli.md) · [VS Code setup](docs/setup-vscode.md) ·
[Enterprise / org-wide](docs/setup-org-enterprise.md).

## Why this exists

A marketplace only standardizes anything if people actually add it, and adoption
lives or dies on how easy it is to maintain and consume. This template removes
the maintenance friction: contributors just drop a plugin directory in, and CI
keeps the catalog valid and in sync. Combined with `.github-private` managed
settings, an org can push a curated set of Copilot plugins to every user across
CLI, VS Code, and the cloud agent.

## Documentation

- [Contributing a plugin](docs/contributing-a-plugin.md) — add a plugin and open a PR.
- [How validation works](docs/validation.md) — every schema rule, cross-check, and the sync check.
- [Setup: Copilot CLI](docs/setup-cli.md)
- [Setup: VS Code](docs/setup-vscode.md)
- [Setup: Enterprise / org-wide](docs/setup-org-enterprise.md)

## Official GitHub documentation

- [About Copilot plugins](https://docs.github.com/en/copilot/concepts/agents/about-plugins)
- [Finding and installing plugins](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-finding-installing)
- [Creating plugins](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-creating)
- [Plugin marketplaces](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-marketplace)
- [Plugin reference (manifest schema)](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference)

## License

MIT
