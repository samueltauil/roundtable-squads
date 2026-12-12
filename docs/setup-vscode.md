# Set up VS Code

VS Code finds Copilot plugins in the marketplaces listed in the `chat.plugins.marketplaces` setting. Plugins must be enabled (`chat.plugins.enabled`), which your organization's admin may control.

## Add the marketplace

Use whichever is easiest:

- **Command Palette**: run **Chat: Manage Plugin Marketplaces**, select **Add Marketplace...** and enter `samueltauil/roundtable-squads`.
- **Settings UI**: search for `chat.plugins.marketplaces`, choose **Add Item** and enter `samueltauil/roundtable-squads`.
- **settings.json**:

  ```json
  { "chat.plugins.marketplaces": ["samueltauil/roundtable-squads"] }
  ```

A marketplace reference can also be a git URL or a local `file://` path. To recommend the marketplace for one repository, see [one repository](setup-org-enterprise.md#one-repository).

## Install a squad

Open **Customize** from the Chat side panel, search the **Browse** page for a squad, and select **Install**.

To install squads for everyone in an organization, see [rolling out to an organization](setup-org-enterprise.md).
