# Contributing a plugin

Every squad in this marketplace is a Copilot plugin. This page covers the plugin basics; for a squad, follow [contributing a squad](contributing-a-squad.md), which builds on it.

You can contribute in two ways:

- Open a pull request with the plugin, following the steps below.
- [Propose it with an issue](https://github.com/samueltauil/roundtable-squads/issues/new?template=new-plugin.yml) if you'd like to discuss it first or want a maintainer to add it.

## 1. Create the plugin folder

Create `plugins/<plugin-name>/`. The name is kebab-case (lowercase letters, numbers and hyphens, up to 64 characters) and must match the `name` in `plugin.json`.

```text
plugins/
  my-plugin/
    plugin.json
    agents/
      my-agent.agent.md
    skills/
      my-skill/
        SKILL.md
```

## 2. Write `plugin.json`

Only `name` is required, but a good catalog entry has more:

```json
{
  "name": "my-plugin",
  "description": "What the plugin is for, in one sentence.",
  "version": "1.0.0",
  "author": { "name": "Your Name" },
  "license": "MIT",
  "keywords": ["workflow"],
  "category": "development"
}
```

Copilot finds agents in `agents/` and skills in `skills/` by default. You can point elsewhere, or add commands, hooks, MCP servers, LSP servers and extensions, with the component fields described in the [official plugin reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference). Fields that aren't in the reference fail validation.

## 3. Add skills and agents

A skill is a folder with a `SKILL.md`: YAML front matter with `name` and `description`, then Markdown instructions.

```markdown
---
name: my-skill
description: What this skill does and when Copilot should use it.
---

# My skill

Instructions for the model.
```

An agent is a `<name>.agent.md` file with the same kind of front matter.

## 4. Regenerate the catalog and validate

```bash
npm install            # first time only
npm run marketplace    # regenerate .github/plugin/marketplace.json
npm run validate
```

Never edit `marketplace.json` by hand; it's generated from the `plugin.json` files.

## 5. Open a pull request

Commit the plugin folder and the regenerated `.github/plugin/marketplace.json`, then open a pull request and fill in the checklist. CI fails if a manifest is invalid or the catalog is out of date; [validation](validation.md) explains each check.
