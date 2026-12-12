# Contributing a plugin

There are two ways to contribute a plugin:

- **Propose it with an issue** — open a *Propose a new plugin* issue using the
  [issue form](../.github/ISSUE_TEMPLATE/new-plugin.yml) (New → Issues → *Propose
  a new plugin*). Good when you want a maintainer to add it, or to discuss first.
- **Open a pull request** with the plugin yourself, following the steps below.

This marketplace aggregates plugins from the `plugins/` directory. Adding a
plugin is three steps: create the directory, write a `plugin.json`, and
regenerate the marketplace manifest.

## 1. Create the plugin directory

Create `plugins/<plugin-name>/`, where `<plugin-name>` is **kebab-case**
(letters, numbers, hyphens only; max 64 chars). The directory name **must match**
the `name` in `plugin.json`.

```
plugins/
  my-team-tools/
    plugin.json
    skills/
      my-skill/
        SKILL.md
    agents/
      my-agent.agent.md
```

## 2. Write `plugin.json`

At minimum a plugin needs a `name`. Recommended fields for a good catalog entry:

```json
{
  "name": "my-team-tools",
  "description": "Skills and agents for standardizing our team's workflow.",
  "version": "1.0.0",
  "author": { "name": "Your Team" },
  "license": "MIT",
  "keywords": ["workflow", "standards"],
  "category": "development",
  "tags": ["team", "standards"]
}
```

You can also declare component paths (`agents`, `skills`, `commands`, `hooks`,
`mcpServers`, `lspServers`, `extensions`). If omitted, the CLI uses default
conventions (`agents/`, `skills/`). See the
[official plugin reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference)
for the full manifest schema.

### Skills

Each skill lives in its own directory with a `SKILL.md` file that has YAML
frontmatter (`name`, `description`) followed by markdown instructions:

```markdown
---
name: my-skill
description: What this skill does and when Copilot should use it.
---

# My skill

Instructions for the model...
```

## 3. Regenerate and validate

```bash
npm install            # first time only
npm run marketplace    # regenerate .github/plugin/marketplace.json
npm run validate       # validate everything against the official schema
```

Commit both your plugin directory **and** the updated
`.github/plugin/marketplace.json`.

## 4. Open a pull request

The [PR template](../.github/PULL_REQUEST_TEMPLATE.md) includes a checklist.
CI runs `npm run validate` and `npm run marketplace:check` on your PR — it fails
if the manifest is invalid or if `marketplace.json` is out of sync.

> Prefer proposing first? Open a
> [new-plugin issue](../.github/ISSUE_TEMPLATE/new-plugin.yml) instead.

## What the validator checks

- Every `plugins/*/plugin.json` conforms to the official plugin schema.
- `marketplace.json` conforms to the official marketplace schema.
- Directory names match manifest names; no duplicate plugin names.
- Every marketplace entry `source` resolves to a real plugin directory.
- Every plugin directory is listed in `marketplace.json`.

For the complete breakdown of every schema rule, cross-check, and the sync
check — and how each one fails — see [validation.md](validation.md).
