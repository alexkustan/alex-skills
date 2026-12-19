---
name: prioritization
description: Chooses and applies a prioritization method that fits the product stage, team, and data, such as RICE, ICE, value versus effort, weighted scoring, Kano, MoSCoW, or cost of delay, and adds an investment check of revenue impact, cost, and payback for monetized features. Use when many candidate features, opportunities, or initiatives compete for limited capacity and the order needs a defensible rationale.
license: CC-BY-NC-SA-4.0
---

# Prioritization

## Overview

Ranking by loudest voice or by gut produces a roadmap nobody can defend. The right method depends on what you know: with metrics you can score reach and impact, with none you need a lightweight gut check, with time pressure you weigh delay. The method is a tool for making a decision explicit, not a verdict.

Adapted from Dean Peters' Product-Manager-Skills (`prioritization-advisor` and `feature-investment-advisor`). Licensed CC BY-NC-SA 4.0; see `THIRD_PARTY.md`.

## When to Use

- A backlog or opportunity list needs an order
- Stakeholders disagree about what comes first
- Deciding whether a feature is worth building financially
- After `opportunity-solution-tree` leaves several surviving options

**When NOT to use:**

- One option and no alternatives
- Breaking work into tasks: use `planning-and-task-breakdown`
- Contractually fixed dates or compliance work with no choice

## The Process

### Step 1: Define the Items and the Goal

List the candidates as outcomes or opportunities where possible, each with a one-line description and the evidence behind it. State the outcome the ranking serves; without a goal, no method gives a meaningful order.

### Step 2: Pick the Method From the Context

| Situation | Method |
|---|---|
| Good usage data, many items | RICE (Reach, Impact, Confidence, Effort) |
| Little data, fast decision | ICE (Impact, Confidence, Ease) or value versus effort |
| Stakeholders need a shared model | Weighted scoring with agreed criteria |
| Deciding what delights versus what is expected | Kano |
| Forcing hard scope choices | MoSCoW (Must, Should, Could, Won't) |
| Time-sensitive items | Cost of delay |
| Customer-needs gap | Opportunity scoring (importance versus satisfaction) |

Say why this method and what it hides.

### Step 3: Score With Evidence

Define each scoring scale before scoring. Score in a table with a source or rationale for each number. Confidence is a real input: a guess is scored low. Score independently first when several people take part, then discuss differences.

### Step 4: Check the Money for Monetized Features

For features tied to revenue: how it connects (direct monetization or retention and expansion), build cost, ongoing cost (infrastructure, support), gross margin impact, payback period, and strategic value that may override ROI (compliance, enterprise requirement, platform enabler). Use margin, not revenue. Expect adoption to be lower than hoped.

### Step 5: Stress the Ranking

Check ranking against the outcome: does the top item move it? Look for items ranked high on weak confidence; those need a probe first (`assumption-testing`). Check opportunity cost: what is not done. Review for loud-minority bias.

### Step 6: Record the Decision and When to Revisit

Write the ranked list, the method, the scores, what was cut and why, and what would change the order. Save under `## Priorities` in `DISCOVERY.md`; next: `/spec` for the top item or `now-next-later-roadmap` to place the rest.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Scores make it objective" | The numbers are judgments. Show the sources. |
| "Everything is a must" | Then nothing was prioritized. |
| "The CEO wants it" | Then record it as a constraint and score the rest. |
| "Revenue is the return" | Margin and payback are the return. |
| "We will revisit later" | Name what would change the order. |

## Red Flags

- No goal stated
- A method chosen because it is familiar
- Scores with no source
- High confidence on untested ideas
- Strategic value used as an excuse to skip the numbers
- No list of what was cut

## Verification

After prioritizing, confirm:

- [ ] The outcome the ranking serves is stated
- [ ] The method is justified for the context
- [ ] Scales are defined and each score has a source
- [ ] Financial items include cost, margin, and payback
- [ ] Low-confidence high-rank items have a test planned
- [ ] Cut items and revisit triggers are recorded
- [ ] The result is saved under `## Priorities` in `DISCOVERY.md`
