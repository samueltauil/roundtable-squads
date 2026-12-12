# Set up Copilot CLI

Each squad is a Copilot plugin, so you can install it in Copilot CLI and use its agents and skills directly. The seating plan, `roundtable.json`, is only read by roundtable.

## Add the marketplace

```bash
copilot plugin marketplace add samueltauil/roundtable-squads
```

To try local changes, add a clone instead:

```bash
copilot plugin marketplace add /path/to/roundtable-squads
```

## Browse and install

```bash
copilot plugin marketplace browse roundtable-squads
copilot plugin install data-privacy@roundtable-squads
```

The same commands work in an interactive session as `/plugin marketplace add ...`, `/plugin marketplace browse ...` and `/plugin install ...`.

## Manage installed plugins

```bash
copilot plugin list                       # installed plugins
copilot plugin update data-privacy        # update one
copilot plugin update --all               # update all
copilot plugin disable data-privacy       # turn off without removing
copilot plugin enable data-privacy        # turn back on
copilot plugin uninstall data-privacy     # remove
```

See the [official CLI plugin reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference) for more.
