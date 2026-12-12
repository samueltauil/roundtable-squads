# Contributing a squad

A squad is the group of agents that debates at the roundtable. It ships as a Copilot plugin: the plugin's custom agents take the seats and its skills are shared by the whole squad. Start from [contributing-a-plugin.md](contributing-a-plugin.md) for the plugin basics, then follow these steps.

## 1. Create the plugin

```text
plugins/<squad-name>/
  plugin.json
  roundtable.json
  agents/<agent>.agent.md     one file per member
  skills/<skill>/SKILL.md     optional, shared by every member
```

Keep the squad self-contained: if it reuses a persona from another squad (such as `pm-bot`), copy the agent file in.

In `plugin.json`, add `"category": "squad"` and the keyword `roundtable-squad` so roundtable marks it as a squad:

```json
{
  "name": "data-privacy",
  "description": "A data and privacy council: a data engineer, a privacy counsel with a veto, a product analyst and a product manager.",
  "version": "1.0.0",
  "author": { "name": "Your Name" },
  "license": "MIT",
  "keywords": ["roundtable-squad", "privacy"],
  "category": "squad"
}
```

## 2. Write the members

Each member is a Copilot custom agent with a `name` and `description` in its front matter. roundtable personas argue better when the body has the same sections as the existing ones:

- **Goal**: what this member wants from the outcome.
- **Personality** and **Priorities**: how they think, in order.
- **How you argue**: the questions they ask and the evidence they bring.
- **Veto** (only for seats that hold one): exactly when they may block.
- **Failure mode**: the bias they lean into, and when they concede.
- **Opening move**: what they propose first.

Agents with `disable-model-invocation: true` are never seated.

## 3. Add shared skills (optional)

A skill is a `SKILL.md` with `name` and `description` front matter and short, checkable instructions. roundtable gives every member each skill and asks them to cite it by name. Keep each skill under about 1,500 characters; longer ones are trimmed in the debate.

## 4. Write the seating plan

`roundtable.json` follows [schemas/roundtable.schema.json](../schemas/roundtable.schema.json):

| Field | Meaning |
|---|---|
| `label`, `description` | Shown on the squad card in roundtable |
| `seats[].agent` | An agent file in this plugin, without `.agent.md` |
| `seats[].nick`, `role`, `short`, `color` | IRC nick, role, avatar label and color |
| `seats[].veto` | May raise blocking objections; at most two seats |
| `seats[].duty` | `edge-cases` adds edge-case scenarios to the spec; `readiness` recommends Ready to build |
| `seats[].brief` | Behavior for this squad only, layered on top of the agent profile |

Give the squad 2 to 7 seats; three to five debate best. Older plans that call this field `team` still validate, but new ones should use `seats`.

## 5. Validate and open a pull request

```bash
npm run marketplace
npm run validate
```

Commit the plugin and the regenerated `.github/plugin/marketplace.json`. To try the squad before merging, add your fork or a local clone as a marketplace in roundtable (`!marketplace add <owner/repo#branch>` or a folder path) and seat it with `!squad <squad-name>@roundtable-squads`.
