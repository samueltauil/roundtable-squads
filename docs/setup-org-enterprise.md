# Roll out to an organization

You can give every Copilot user in an enterprise this marketplace, and install chosen squads for them, with managed settings in a `.github-private` repository. The settings apply to Copilot CLI, VS Code (1.122 or later) and the Copilot cloud agent.

## Enterprise-wide

1. In one organization of your enterprise, create a `.github-private` repository (see [creating a `.github-private` repository](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-enterprise/manage-agents/create-github-private-repo)).
2. Have an enterprise administrator select that organization under **AI controls → Agents → Configuration source**.
3. In that repository's default branch, create `copilot/managed-settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "roundtable-squads": {
      "source": { "source": "github", "repo": "samueltauil/roundtable-squads" }
    }
  },
  "enabledPlugins": {
    "product-squad@roundtable-squads": true,
    "secure-launch@roundtable-squads": true
  }
}
```

- The key under `extraKnownMarketplaces` must match the `name` in `.github/plugin/marketplace.json`, which is `roundtable-squads`.
- Each `enabledPlugins` key is `<plugin>@<marketplace>`.

Commit and push. Every user on the enterprise's Copilot plan gets the marketplace and the enabled squads, and can't remove squads that are enabled this way.

If you publish your own fork, point `repo` at it and keep the marketplace name stable: renaming it breaks every `@roundtable-squads` reference.

## One repository

To recommend squads for a single repository instead, put the same settings in that repository's `.github/copilot/settings.json`.

## More

- [Plugin marketplaces](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-marketplace)
- [Finding and installing plugins](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-finding-installing)
