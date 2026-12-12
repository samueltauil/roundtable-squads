# Contributing a squad

A squad is the group of agents that debates at the roundtable. It ships as a Copilot plugin: the plugin's custom agents take the seats, and its skills are shared by the whole squad. This guide covers what's specific to squads; [contributing a plugin](contributing-a-plugin.md) covers the plugin basics.

The quickest way to start is to copy a squad that's close to what you want.

## 1. Lay out the plugin

```text
plugins/platform-reliability/
  plugin.json                  plugin manifest
  roundtable.json              seating plan
  agents/
    pm-bot.agent.md            one file per member
    platform-bot.agent.md
    finops-bot.agent.md
    sre-bot.agent.md
  skills/
    slo-rollout/SKILL.md       optional, shared by every member
```

Keep the squad self-contained. roundtable can seat its built-in personas by name, but validation here requires every seat to be an agent in the plugin, so if you reuse a persona such as `pm-bot`, copy its file in.

In `plugin.json`, set `"category": "squad"` and add the keyword `roundtable-squad` so roundtable lists the plugin as a squad:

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

Each member is a Copilot custom agent with `name` and `description` in its front matter. Personas argue better when the body has the same sections as the existing ones:

- **Goal**: what this member wants from the outcome.
- **Personality** and **Priorities**: how they think, in order.
- **How you argue**: the questions they ask and the evidence they bring.
- **Veto** (only for seats that hold one): exactly when they may block.
- **Failure mode**: the bias they lean into, and when they concede.
- **Opening move**: what they propose first.

Agents with `disable-model-invocation: true` are left out of automatic seating; leave them out of your seating plan too.

## 3. Add shared skills (optional)

A skill is a `SKILL.md` with `name` and `description` front matter and short, checkable instructions. roundtable gives every member each skill and asks them to cite it by name. Keep each skill under about 1,500 characters, since longer ones are trimmed in the debate.

## 4. Write the seating plan

`roundtable.json` says how the members sit:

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

| Field | Meaning |
|---|---|
| `label`, `description` | Shown on the squad card in roundtable |
| `seats[].agent` | An agent file in this plugin, without `.agent.md` |
| `seats[].nick`, `role`, `short`, `color` | IRC nick, role, avatar label and avatar color |
| `seats[].veto` | May raise blocking objections; at most two seats |
| `seats[].duty` | `edge-cases` adds edge-case scenarios to the spec; `readiness` recommends Ready to build. One seat each. |
| `seats[].brief` | Behavior for this squad only, layered on top of the agent's profile |

Only `seats` and each seat's `agent` are required. Give the squad 2 to 7 seats; three to five debate best. Older plans call the list `team`, which still validates, but new plans should use `seats`. The full rules are in [schemas/roundtable.schema.json](../schemas/roundtable.schema.json).

Squads in this marketplace should always have a plan. Without one, roundtable seats up to six agents that models can invoke, gives review, security, safety, legal and compliance agents a veto (at most two), and adds a product manager if the squad has none.

## 5. Validate, try it and open a pull request

```bash
npm install
npm run marketplace   # regenerate .github/plugin/marketplace.json
npm run validate
```

To try the squad before it's merged, point roundtable at your copy. Your copy registers under the same catalog name, `roundtable-squads`, and roundtable restores the marketplace pinned in its config, so first replace `samueltauil/roundtable-squads` in the `marketplaces` list of roundtable's `roundtable.config.json` with your fork (`your-name/roundtable-squads#your-branch`) or a local clone's folder path. Then, in the channel:

```text
!marketplace add your-name/roundtable-squads#your-branch
!squad your-squad@roundtable-squads
```

Put the config back and run `!marketplace add samueltauil/roundtable-squads` when you're done.

Add the squad to the table in the [README](../README.md#squads), commit it with the plugin folder and the regenerated `marketplace.json`, and open a pull request. CI runs the same checks; see [validation](validation.md) for what they cover.

If Copilot designed the squad for you in roundtable, you don't need to do this by hand: the **Local squads** tab can open the pull request for you.



