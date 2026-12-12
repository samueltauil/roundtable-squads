---
name: slo-rollout
description: Reliability checklist for any change users depend on. Use when deciding scope, acceptance criteria or readiness for a service, endpoint, job or infrastructure change.
---

# SLO and rollout checklist

Apply this to every item that adds or changes a path users depend on.

## Define "working"
- Name one SLI per user journey: availability, latency (p95 or p99) or freshness.
- Set an SLO with a window, for example "99.5% of requests under 300 ms over 28 days".
- Derive the error budget and say what happens when it is spent (freeze features, fix first).

## Roll out safely
- Ship behind a feature flag that can be turned off without a deploy.
- Start with a canary (internal users or 5%), then widen in steps.
- Write down the rollback before the rollout, and test it once.

## Make failure visible
- Alert on symptoms users feel (error rate, latency against the SLO), not on resource graphs.
- Every alert has an owner, a runbook link and a severity.
- Dashboards show the SLO burn rate.

## Keep the blast radius small
- No new single point of failure without an explicit decision.
- Timeouts, retries with backoff and idempotency on every remote call.
- Quotas and limits are known before launch.

## Readiness questions
1. What is the SLO, and where is it measured?
2. How is it rolled out, and how is it rolled back?
3. Who is paged, and what does the runbook say?
4. What does it cost at expected load and at 10x?
