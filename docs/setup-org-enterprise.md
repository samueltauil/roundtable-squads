# Enterprise / org-wide deployment

You can push a curated set of plugins to **every user** on your organization's
or enterprise's Copilot plan by combining this marketplace with **managed
settings** in your `.github-private` repository.

## How it works

The `.github-private` repository is a special org-level repository GitHub uses to
distribute private configuration across the organization. Placing a
`copilot/managed-settings.json` file there registers this marketplace and
auto-installs the plugins you choose — across Copilot CLI, VS Code (1.122+), and
the cloud agent.

## Setup

1. Publish this repository as your marketplace (e.g., `YOUR_ORG/copilot-plugins`),
   with plugins under `plugins/` and a generated
   `.github/plugin/marketplace.json`.
2. In your org's **`.github-private`** repository, create
   `copilot/managed-settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "my-marketplace": {
      "source": {
        "source": "github",
        "repo": "YOUR_ORG/copilot-plugins"
      }
    }
  },
  "enabledPlugins": {
    "code-review-standards@my-marketplace": true,
    "git-workflow@my-marketplace": true,
    "testing-toolkit@my-marketplace": true
  }
}
```

- `my-marketplace` must match the `name` field in your marketplace's
  `.github/plugin/marketplace.json`.
- Each `enabledPlugins` key is `<plugin-name>@<marketplace-name>`.

3. Commit and push. Every user on the plan receives the marketplace and the
   enabled plugins automatically.

## Per-repository recommendations

For repo-scoped (rather than org-wide) enablement, add
`.github/copilot/settings.json` in the target repository:

```json
{
  "extraKnownMarketplaces": {
    "my-marketplace": {
      "source": { "source": "github", "repo": "YOUR_ORG/copilot-plugins" }
    }
  },
  "enabledPlugins": {
    "my-team-tools@my-marketplace": true
  }
}
```

## Notes

- Managed settings are enforced org-wide; individual users cannot remove
  centrally-enabled plugins.
- Keep the marketplace name stable — changing it breaks the `@marketplace`
  references in every consumer's settings.
- See the official docs on
  [plugin marketplaces](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-marketplace)
  and [finding and installing plugins](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/plugins-finding-installing).
