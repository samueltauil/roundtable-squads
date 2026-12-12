# roundtable squads

The squads for [roundtable](https://github.com/samueltauil/roundtable). In roundtable, a squad of Copilot agents debates a task or GitHub issue live in IRC, agrees on an MVP with owners, and writes a spec for a person to approve.

Each squad is packaged as a GitHub Copilot plugin, and this repository is the marketplace that distributes them. It's the default marketplace in roundtable. A squad's plugin holds:

- its members, as Copilot custom agents (`agents/*.agent.md`);
- any skills the whole squad shares (`skills/*/SKILL.md`);
- a seating plan, `roundtable.json`, with nicks, roles, vetoes and spec duties. Other Copilot clients ignore it.

## Squads

| Squad | Best for | Seats | Veto |
|---|---|---|---|
| [`product-squad`](plugins/product-squad) | General product work. roundtable's default squad. | PMBot, APIBot, UIBot, QABot, ReviewBot | QABot, ReviewBot |
| [`lean-trio`](plugins/lean-trio) | Fast debates with only three seats | PMBot, APIBot, ReviewBot | ReviewBot |
| [`secure-launch`](plugins/secure-launch) | Launches where auth and data exposure matter | PMBot, APIBot, SecBot, QABot, ReviewBot | SecBot, ReviewBot |
| [`fintech-launch`](plugins/fintech-launch) | Products that move money | GrowthBot, LedgerBot, ComplianceBot, APIBot | ComplianceBot |
| [`data-privacy`](plugins/data-privacy) | Features that handle personal data, with a privacy-by-design checklist | PMBot, DataBot, AnalystBot, PrivacyBot | PrivacyBot |
| [`platform-reliability`](plugins/platform-reliability) | Service and infrastructure changes, with an SLO and rollout checklist | PMBot, PlatformBot, FinOpsBot, SREBot | SREBot |
| [`ai-feature-review`](plugins/ai-feature-review) | Features that call a model, with an AI evaluation plan | PMBot, MLBot, EvalBot, SafetyBot | SafetyBot |
| [`oss-maintainers`](plugins/oss-maintainers) | Feature requests in an open source project | NewcomerBot, DocsBot, QABot, MaintainerBot | MaintainerBot |
| [`github-azure-ship`](plugins/github-azure-ship) | Shipping from GitHub to Azure, with a deployment checklist for OIDC, environments, Bicep and cost | PMBot, ActionsBot, AzureBot, EntraBot, CapacityBot | EntraBot |
| [`docs-polish-crew`](plugins/docs-polish-crew) | Improving documentation content, design and organization | PMBot, UIBot, ReviewBot, QABot, DocsBot | ReviewBot |

Every squad is self-contained: its plugin carries all the agents it seats.

## Use a squad in roundtable

roundtable reads this marketplace by default. Pick a squad card on the web client's start screen, use the **Squads** panel, or type in the channel:

```text
!marketplace                                   list the squads
!squad platform-reliability@roundtable-squads  install a squad and seat it
```

## Use a squad in Copilot CLI or VS Code

The squads are ordinary Copilot plugins, so their agents and skills also work outside roundtable:

```bash
copilot plugin marketplace add samueltauil/roundtable-squads
copilot plugin install data-privacy@roundtable-squads
```

See the setup guides for [Copilot CLI](docs/setup-cli.md), [VS Code](docs/setup-vscode.md), and [rolling out to an organization](docs/setup-org-enterprise.md).

## Contribute

- [Contributing a squad](docs/contributing-a-squad.md): add a squad and its seating plan.
- [Contributing a plugin](docs/contributing-a-plugin.md): plugin basics that every squad builds on.
- [Validation](docs/validation.md): what `npm run validate` and CI check.

You can also [propose a squad with an issue](https://github.com/samueltauil/roundtable-squads/issues/new?template=new-plugin.yml).

This repository was created from [samueltauil/plugins-marketplace-template](https://github.com/samueltauil/plugins-marketplace-template).

## License

[MIT](LICENSE)
