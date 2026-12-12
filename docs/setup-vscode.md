# Set up VS Code

VS Code finds Copilot plugins in the marketplaces listed in the `chat.plugins.marketplaces` setting. Plugins must be enabled (`chat.plugins.enabled`), which your organization's admin may control.

## Add the marketplace

Use whichever is easiest:

- **Command Palette**: run **Chat: Add Plugin Marketplace** and enter `samueltauil/roundtable-squads`. The same action is in the **Agent Plugins** view's title menu as **Add Marketplace...**.
- **Settings UI**: search for `chat.plugins.marketplaces`, choose **Add Item** and enter `samueltauil/roundtable-squads`.
- **settings.json**:

  ```json
  { "chat.plugins.marketplaces": ["samueltauil/roundtable-squads"] }
  ```

A marketplace reference can also be a git URL or a local `file://` path. To recommend the marketplace for one repository, put the setting in that repository's `.github/copilot/settings.json`.

## Install a squad

Open the Extensions view, search for `@agentPlugins`, and install a squad from the list.

To install squads for everyone in an organization, see [rolling out to an organization](setup-org-enterprise.md).
