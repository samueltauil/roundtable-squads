# Setup: Copilot CLI

Add and use this marketplace from the GitHub Copilot CLI.

## Add the marketplace

```bash
copilot plugin marketplace add YOUR_ORG/YOUR_REPO
```

You can also point at a local checkout:

```bash
copilot plugin marketplace add /path/to/your/marketplace
```

## Browse and install

```bash
copilot plugin marketplace browse my-marketplace   # name from marketplace.json
copilot plugin install my-plugin@my-marketplace
```

Or in an interactive session:

```
/plugin marketplace add YOUR_ORG/YOUR_REPO
/plugin marketplace browse my-marketplace
/plugin install my-plugin@my-marketplace
```

## Manage installed plugins

```bash
copilot plugin list                    # view installed plugins
copilot plugin update my-plugin        # update one
copilot plugin update --all            # update all
copilot plugin disable my-plugin       # disable without removing
copilot plugin enable my-plugin        # re-enable
copilot plugin uninstall my-plugin     # remove
```

See the [official CLI plugin reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference).
