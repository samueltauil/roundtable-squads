---
name: ai-eval-plan
description: How to scope and check an AI feature before it ships. Use when deciding scope, acceptance criteria or readiness for anything that calls a model.
---

# AI feature evaluation plan

Apply this to every item that calls a model.

## Scope the model's job
- Write the input, the expected output format and what the model must never do.
- Prefer suggestions a person accepts over actions the model takes alone.
- Plan the fallback for timeouts, refusals and outages.

## Build a golden set
- Collect 30 to 50 real examples, including hard and adversarial ones.
- Record the expected outcome for each, reviewed by someone who knows the domain.
- Agree a pass bar before running it (for example "45 of 50 acceptable, zero harmful").

## Cover the known failure modes
- Made-up facts: answers must cite or be grounded in provided context.
- Prompt injection: untrusted text never becomes instructions.
- Bias and harm: check outputs across user groups and sensitive topics.
- Privacy: no personal data in prompts or logs without a reason and a retention rule.

## Keep people in control
- Label AI-generated content.
- Let users correct or report an output in one step.
- Keep an off switch that does not need a deploy.

## Readiness questions
1. What is the golden set, and does it pass the bar?
2. What is the worst output we saw, and what stops it reaching users?
3. What are the latency and the cost per call at expected load?
4. How do we learn from production: logging, feedback, review?
