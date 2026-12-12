# roundtable squads

Squads for [roundtable](https://github.com/samueltauil/roundtable), each packaged as a GitHub Copilot plugin.

In roundtable, a squad of Copilot agents debates a task or GitHub issue live in IRC, agrees on an MVP with owners, and writes an OpenSpec and Gherkin spec for a person to approve. Each squad ships as a Copilot plugin, which is how this marketplace distributes it:

- the plugin's **custom agents** (`agents/*.agent.md`) are the members who take the seats;
- the plugin's **skills** (`skills/*/SKILL.md`) are shared by the whole squad, so every member applies them in the debate;
- an optional **`roundtable.json`** says how they sit: nicks, roles, who holds a veto, and who adds edge cases or checks readiness.

This is roundtable's default marketplace. The plugins are ordinary Copilot plugins, so they also install in Copilot CLI and VS Code, where `roundtable.json` is ignored.

## Squads

| Squad | Seats | Vetoes | Shared skills |
|---|---|---|---|
| [`product-squad`](plugins/product-squad) (roundtable's default) | PMBot, APIBot, UIBot, QABot, ReviewBot | QABot, ReviewBot | |
| [`secure-launch`](plugins/secure-launch) | PMBot, APIBot, SecBot, QABot, ReviewBot | SecBot, ReviewBot | |
| [`lean-trio`](plugins/lean-trio) | PMBot, APIBot, ReviewBot | ReviewBot | |
| [`fintech-launch`](plugins/fintech-launch) | GrowthBot, LedgerBot, ComplianceBot, APIBot | ComplianceBot | |
| [`oss-maintainers`](plugins/oss-maintainers) | NewcomerBot, DocsBot, QABot, MaintainerBot | MaintainerBot | |
| [`platform-reliability`](plugins/platform-reliability) | PMBot, PlatformBot, FinOpsBot, SREBot | SREBot | `slo-rollout` |
| [`ai-feature-review`](plugins/ai-feature-review) | PMBot, MLBot, EvalBot, SafetyBot | SafetyBot | `ai-eval-plan` |
| [`data-privacy`](plugins/data-privacy) | PMBot, DataBot, AnalystBot, PrivacyBot | PrivacyBot | `privacy-by-design` |

Each squad is self-contained: its plugin carries every agent it seats, so it works on its own in any client.

## Use it

**roundtable** reads this marketplace by default. Pick a squad on the start screen, in the **Plugins** panel, or in the channel:

```text
!marketplace                                   list the squads
!squad platform-reliability@roundtable-squads  install a squad and seat it
```

**Copilot CLI**

```bash
copilot plugin marketplace add samueltauil/roundtable-squads
copilot plugin install data-privacy@roundtable-squads
```

**VS Code**: add the repository to the `chat.plugins.marketplaces` setting.

```json
{ "chat.plugins.marketplaces": ["samueltauil/roundtable-squads"] }
```

## A squad's layout

```text
plugins/platform-reliability/
  plugin.json            Copilot plugin manifest (validated against the official schema)
  roundtable.json        seating plan for roundtable (optional)
  agents/
    pm-bot.agent.md      the members: Copilot custom agents
    platform-bot.agent.md
    finops-bot.agent.md
    sre-bot.agent.md
  skills/
    slo-rollout/SKILL.md shared by every member
```

`roundtable.json`:

```json
{
  "label": "Platform and reliability board",
  "description": "SREBot holds a veto and checks readiness against the shared SLO and rollout checklist.",
  "seats": [
    { "agent": "pm-bot", "nick": "PMBot", "role": "product manager" },
    { "agent": "platform-bot", "nick": "PlatformBot", "role": "platform engineer", "duty": "edge-cases" },
    { "agent": "finops-bot", "nick": "FinOpsBot", "role": "cloud cost analyst" },
    { "agent": "sre-bot", "nick": "SREBot", "role": "site reliability engineer", "veto": true, "duty": "readiness" }
  ]
}
```

Without a `roundtable.json`, roundtable seats every agent that models can invoke, gives review, security, safety, legal and compliance agents a veto (at most two), and adds a product manager if the squad has none.

## Contributing a squad

See [docs/contributing-a-squad.md](docs/contributing-a-squad.md). In short: add `plugins/<name>/` with `plugin.json`, the agents and any shared skills, add a `roundtable.json`, then run:

```bash
npm install
npm run marketplace   # regenerate .github/plugin/marketplace.json
npm run validate      # official plugin schema, marketplace sync, and seating plans
```

CI runs the same checks on every pull request. On top of the official plugin and marketplace schemas, validation checks each `roundtable.json` against [schemas/roundtable.schema.json](schemas/roundtable.schema.json): every seat is an agent in the plugin, 2 to 7 seats, at most two vetoes, one seat per duty, and unique nicks. See [docs/validation.md](docs/validation.md) for the base checks.

## Built from

This repository was created from [samueltauil/plugins-marketplace-template](https://github.com/samueltauil/plugins-marketplace-template). Setup guides from the template: [Copilot CLI](docs/setup-cli.md), [VS Code](docs/setup-vscode.md), [org-wide](docs/setup-org-enterprise.md).

## License

MIT
