---
name: opportunity-solution-tree
description: Builds an Opportunity Solution Tree that connects one measurable desired outcome to customer opportunities, candidate solutions, and the experiments that would test them, then picks which solution to test first and why. Use when a stakeholder request needs problem framing before deciding what to build, when several solution ideas compete, or when you need to show why one option was chosen over others.
license: CC-BY-NC-SA-4.0
---

# Opportunity Solution Tree

## Overview

Teams jump from a goal straight to a solution and miss the layer between: the customer problems and needs (opportunities) that could drive the goal. The tree makes that layer visible and shows the path from outcome to opportunity to solution to test, so choices are explained and alternatives are considered before one is built.

Adapted from Dean Peters' Product-Manager-Skills (`opportunity-solution-tree`), after Teresa Torres, *Continuous Discovery Habits*. Licensed CC BY-NC-SA 4.0; see `THIRD_PARTY.md`.

## When to Use

- A stakeholder asked for a feature and the outcome is unclear
- Choosing among competing solution ideas
- Showing leadership why one option beat the alternatives
- Planning what to test next in continuous discovery

**When NOT to use:**

- The outcome is not measurable yet: settle it with the stakeholder first
- The problem space is unexplored: run `problem-framing` and `discovery-interviews` first
- You need a roadmap: use `now-next-later-roadmap` afterwards

## The Process

### Step 1: Set One Desired Outcome

One measurable outcome the team can influence ("trial-to-paid conversion from 15% to 25%"), with why it matters and how it is measured. Not an output ("ship onboarding") and not several outcomes at once. If the request is a feature, ask what outcome it is meant to move.

### Step 2: Map the Opportunities

List customer problems, needs, and desires that could drive the outcome, in the customer's words, not as solutions. Three to six at first. For each, cite the evidence (interviews, tickets, funnel data) and tag it OBSERVED, REPORTED, or ASSUMED. Group sub-opportunities under broader ones. Take opportunities from `jobs-to-be-done` and `research-synthesis` when they exist.

### Step 3: Pick One Opportunity to Explore

Choose a single opportunity to work down, by size of the target outcome gap and strength of evidence. Say why the others wait. Do not generate solutions for all of them at once.

### Step 4: Generate Several Solutions

For the chosen opportunity write at least three different solutions, including one cheap or non-software option (a process change, a manual service). For each, state the hypothesis: "If we [do this], then [behavior changes], measured by [metric]."

### Step 5: Compare and Choose What to Test First

Score each solution on feasibility, impact on the outcome, and fit with real customer need, with a one-line reason for each score. The best first test is the one that teaches the most for the least cost; it is not necessarily the highest score. Record the runner-up and why the others were not chosen.

### Step 6: Define the Experiment

State the assumption the solution depends on, the test (A/B test, prototype usability test, concierge run, fake door), the sample, and the result that would make you proceed, change, or stop. Hand the assumptions to `assumption-testing`.

### Step 7: Draw and Save the Tree

Draw it as a Mermaid graph (outcome, opportunities, solutions, the chosen test) and mark evidence strength on each opportunity. Save it with the table of choices in `DISCOVERY.md` under `## Opportunity Tree`.

## Supporting References

| File | Read it when |
|---|---|
| [opportunity-solution-tree-template.md](references/opportunity-solution-tree-template.md) | Steps 1-6: the tree and POC plan to fill in |
| [opportunity-solution-tree-example.md](references/opportunity-solution-tree-example.md) | A worked tree for comparison |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "The solution is obvious" | Obvious solutions are often the ones that were never compared. |
| "One opportunity is enough" | One opportunity means no choice was made. |
| "Opportunities are just features we want" | An opportunity is a customer need, not a feature. |
| "Score everything and take the top" | Scores guide; the learning value of the test decides. |
| "We will define the experiment later" | A solution without a test is a commitment. |

## Red Flags

- An outcome that is an output or unmeasurable
- Opportunities written as solutions
- No evidence tag on opportunities
- A single solution per opportunity
- No stated stop condition for the experiment
- A tree made once and never updated

## Verification

After building the tree, confirm:

- [ ] One measurable outcome is stated with its source
- [ ] Opportunities are customer needs, with evidence tags
- [ ] The chosen opportunity has at least three distinct solutions
- [ ] Solutions are compared with reasons, and the rejected ones are recorded
- [ ] The first test names its assumption, sample, and success and stop results
- [ ] A diagram and the choice table are saved in `DISCOVERY.md`
