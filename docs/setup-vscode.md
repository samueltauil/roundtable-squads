# Setup: VS Code

VS Code discovers Copilot plugins from marketplaces listed in the
`chat.plugins.marketplaces` setting.

## Option 1 — Add Plugin Marketplace command

Open the Command Palette and run **`Chat: Add Plugin Marketplace`**, then paste
your marketplace reference (an `owner/repo` shorthand, a git URL, or a local
`file://` path). The command validates the reference, skips duplicates, and
writes it to your user settings. The same action also appears in the **Agent
Plugins** view title menu (`Add Marketplace...`) and the `+` menu on the Agents
window plugin list.

## Option 2 — Settings UI

1. Ensure `chat.plugins.enabled` is enabled by your org admin.
2. Open Settings and search for `chat.plugins.marketplaces` (under
   **Chat > Plugins: Marketplaces**).
3. Use **Add Item** and enter your marketplace reference.

## Option 3 — settings.json

```json
{
  "chat.plugins.marketplaces": ["YOUR_ORG/YOUR_REPO"]
}
```

For per-project recommendations, use a workspace-level
`.github/copilot/settings.json` instead.

## Install plugins

Open the Extensions view, search `@agentPlugins`, and install plugins from your
marketplace.

For org-wide auto-install without any per-user setup, see
[setup-org-enterprise.md](setup-org-enterprise.md).
