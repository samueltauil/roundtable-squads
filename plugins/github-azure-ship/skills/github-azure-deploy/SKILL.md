---
name: github-azure-deploy
description: Checklist for shipping from GitHub to Azure. Use when deciding scope, acceptance criteria or readiness for anything deployed to Azure by GitHub Actions.
---

# GitHub-to-Azure deployment checklist

## Identity, not secrets
- Actions signs in with OIDC: `azure/login` with `id-token: write`, and a federated credential that trusts only this repo and environment.
- The pipeline identity gets the narrowest role at resource group scope. Apps use managed identities; remaining secrets live in Key Vault.

## Protected path
- Rulesets on the default branch: pull request, passing checks, no force push.
- `production` is a GitHub environment with required reviewers and a deployment branch rule.
- Dependabot, code scanning and secret scanning are on; actions are pinned to a SHA.

## Infrastructure as code
- Bicep defines every resource; nothing is created in the portal.
- Run `what-if` on the pull request and review it before deploying.

## Staged rollout
- Deploy to staging first, then production after approval.
- Shift traffic with revisions or slots; keep the previous one to roll back.
- Health probes and an SLO alert before widening.

## Cost and capacity
- Estimate the monthly cost and add a budget with alerts.
- Check quota and SKU availability in the chosen region.

## Readiness questions
1. Is there any long-lived credential in GitHub?
2. Who approves production, and how is it rolled back?
3. What does it cost per month, and who gets the budget alert?
