# Contributing a team

A team is a Copilot plugin whose custom agents take the seats at the Roundtable and whose skills the whole team shares. Start from [contributing-a-plugin.md](contributing-a-plugin.md) for the plugin basics, then follow these steps.

## 1. Create the plugin

```text
plugins/<team-name>/
  plugin.json
  roundtable.json
  agents/<agent>.agent.md     one file per member
  skills/<skill>/SKILL.md     optional, shared by every member
```

Keep the team self-contained: if it reuses a persona from another team (such as `pm-bot`), copy the agent file in.

In `plugin.json`, add `"category": "squad"` and the keyword `roundtable-squad` so Roundtable marks it as a team:

```json
{
  "name": "data-privacy",
  "description": "A data and privacy council: a data engineer, a privacy counsel with a veto, a product analyst and a product manager.",
  "version": "1.0.0",
  "author": { "name": "Your Team" },
  "license": "MIT",
  "keywords": ["roundtable-squad", "privacy"],
  "category": "squad"
}
```

## 2. Write the members

Each member is a Copilot custom agent with a `name` and `description` in its front matter. Roundtable personas argue better when the body has the same sections as the existing ones:

- **Goal**: what this member wants from the outcome.
- **Personality** and **Priorities**: how they think, in order.
- **How you argue**: the questions they ask and the evidence they bring.
- **Veto** (only for seats that hold one): exactly when they may block.
- **Failure mode**: the bias they lean into, and when they concede.
- **Opening move**: what they propose first.

Agents with `disable-model-invocation: true` are never seated.

## 3. Add shared skills (optional)

A skill is a `SKILL.md` with `name` and `description` front matter and short, checkable instructions. Roundtable gives every member each skill and asks them to cite it by name. Keep each skill under about 1,500 characters; longer ones are trimmed in the debate.

## 4. Write the seating plan

`roundtable.json` follows [schemas/roundtable.schema.json](../schemas/roundtable.schema.json):

| Field | Meaning |
|---|---|
| `label`, `description` | Shown on the team card in Roundtable |
| `team[].agent` | An agent file in this plugin, without `.agent.md` |
| `team[].nick`, `role`, `short`, `color` | IRC nick, role, avatar label and color |
| `team[].veto` | May raise blocking objections; at most two seats |
| `team[].duty` | `edge-cases` adds edge-case scenarios to the spec; `readiness` recommends Ready to build |
| `team[].brief` | Behavior for this team only, layered on top of the agent profile |

Give the team 2 to 7 seats. Three to five debate best.

## 5. Validate and open a pull request

```bash
npm run marketplace
npm run validate
```

Commit the plugin and the regenerated `.github/plugin/marketplace.json`. To try the team before merging, add your fork or a local clone as a marketplace in Roundtable (`!marketplace add <owner/repo#branch>` or a folder path) and seat it with `!squad <team-name>@roundtable-squads`.
