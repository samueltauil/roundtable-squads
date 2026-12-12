<!-- Thanks for contributing! CI validates every plugin.json, roundtable.json and marketplace.json, and checks that marketplace.json is up to date. -->

## What this changes

<!-- The squad or plugin you added or changed, and why. -->

## Type of change

- [ ] New squad
- [ ] Change to an existing squad
- [ ] Other plugin, tooling or docs

## Checklist

- [ ] The plugin is in `plugins/<name>/`, and its `plugin.json` has the same kebab-case `name`.
- [ ] For a squad: `plugin.json` has `"category": "squad"` and the `roundtable-squad` keyword, `roundtable.json` lists the seats, and every seat is an agent in the plugin.
- [ ] I ran `npm run marketplace` and committed `.github/plugin/marketplace.json`.
- [ ] `npm run validate` passes.
- [ ] I updated the squads table in `README.md` if I added, removed or reseated a squad.

<!-- If this closes a proposal issue, add "Closes #<number>". -->
