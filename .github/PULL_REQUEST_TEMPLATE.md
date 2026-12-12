<!--
Thanks for contributing to the Copilot plugin marketplace!
Please complete the checklist below. CI validates plugin.json + marketplace.json
against the official schema and checks that marketplace.json is in sync.
-->

## What does this PR do?

<!-- Briefly describe the plugin(s) added or changed. -->

## Type of change

- [ ] New plugin
- [ ] Update to an existing plugin
- [ ] Tooling / docs / other

## Checklist

- [ ] Added/updated `plugins/<plugin-name>/plugin.json` (kebab-case name matching the directory).
- [ ] Plugin components (skills, agents, hooks, MCP servers, etc.) are included under the plugin directory.
- [ ] Ran `npm run marketplace` to regenerate `.github/plugin/marketplace.json` and committed the result.
- [ ] Ran `npm run validate` locally and it passes.
- [ ] For a roundtable squad: added `roundtable.json`, every seat is an agent in the plugin, and `"category": "squad"` is set (see [contributing a squad](../docs/contributing-a-squad.md)).
- [ ] Updated documentation if applicable.

<!-- Closes #<issue-number> if this addresses a "Propose a new plugin" issue. -->
