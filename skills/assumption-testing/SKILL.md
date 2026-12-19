---
name: assumption-testing
description: Turns an idea into testable assumptions across desirability, usability, viability, feasibility, and ethics, ranks them by importance and evidence, picks the riskiest few with kill conditions, and designs the cheapest disposable probe that can falsify each. Use when an idea or plan rests on beliefs nobody has checked, before building an MVP, or when deciding which prototype or experiment to run.
license: CC-BY-NC-SA-4.0
---

# Assumption Testing

## Overview

Plans fail on the assumptions nobody wrote down. This skill lists what would have to be true for an idea to work, finds the ones that are both important and unproven, and designs the cheapest probe that could prove each wrong. A probe is a disposable experiment that answers one question, not an MVP.

Adapted from Dean Peters' Product-Manager-Skills (`assumption-mapping`, `pol-probe`, and `pol-probe-advisor`). "Proof of life probe" is Dean Peters' term. Licensed CC BY-NC-SA 4.0; see `THIRD_PARTY.md`.

## When to Use

- An idea or solution was chosen and has not been tested
- Before committing engineering time to an MVP
- Choosing a prototype or experiment type
- After `opportunity-solution-tree` selects a solution to test

**When NOT to use:**

- Measuring a shipped feature's impact: use `observability-and-instrumentation`
- Usability evidence for a design: use `usability-testing`
- The decision is already made and cannot change

## The Process

### Step 1: Frame the Idea and the Decision

One sentence on the idea and the decision the test informs ("go or no-go on building the optimizer"). If no decision depends on the result, stop.

### Step 2: Generate Assumptions

Walk the idea from first contact to long-term use and ask "what would have to be true?" by role (user, buyer, builder, partner). Write each as a testable claim, not a worry ("Dispatchers will try it without training", not "adoption may be hard"). Sort into five kinds of risk:

- **Desirable:** do people want it and feel the problem?
- **Usable:** can they use it without help?
- **Viable:** does it work for the business (revenue, cost, channel, legal)?
- **Feasible:** can we build and run it?
- **Ethical:** could it cause harm or break trust?

Include the boring ones; they sink more ideas than clever ones.

### Step 3: Rate Importance and Evidence

Importance: if wrong, does the idea fail? Evidence: observed or measured behavior beats stated intent, which beats expert opinion, which beats your conviction. "They said they loved it" is weak unless they paid, scheduled, or did something that cost them. High importance and weak evidence is the leap of faith and is tested first.

### Step 4: Choose the Few and State Kill Conditions

Pick the top two or three. For each, write what result would change or stop the plan. A test with no kill condition only reassures.

### Step 5: Match a Probe to the Question

Pick the cheapest probe that answers the question, by the question and not by tool comfort:

| Question | Probe | Typical effort |
|---|---|---|
| Can we build this? | Feasibility check: spike code, API or data test, then delete | 1-2 days |
| Can users complete the job? | Task-focused test of a prototype or task flow | 2-5 days |
| Does the story earn buy-in or interest? | Narrative prototype: walkthrough video, storyboard | 1-3 days |
| How does it behave on edge cases? | Synthetic data simulation | 2-4 days |
| Does it survive real user contact? | Throwaway working prototype | 2-3 days |

Every probe: lightweight, disposable, one hypothesis, harsh success criteria, an owner, and a disposal plan. If it is too polished to delete, it is theater.

### Step 6: Run It and Decide

Write the probe card (template), run it, and compare results to the success and kill criteria set before the test. Decide proceed, change, or stop. Record what was learned even when the result is a stop.

### Step 7: Record It

Save the assumption table, chosen probes, and outcomes in `DISCOVERY.md` under `## Assumptions`.

## Supporting References

| File | Read it when |
|---|---|
| [assumption-mapping-template.md](references/assumption-mapping-template.md) | Steps 2-4: the assumption table |
| [assumption-mapping-example.md](references/assumption-mapping-example.md) | A worked map |
| [pol-probe-template.md](references/pol-probe-template.md) | Steps 5-6: the probe card |
| [pol-probe-example.md](references/pol-probe-example.md) | A worked probe |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "We are confident in this" | Confidence is not evidence. |
| "Test what is easy to measure" | The riskiest assumption is rarely the easiest. |
| "Everyone we talked to liked it" | Opinions are weak evidence. Behavior counts. |
| "The prototype is nearly an MVP, let us ship it" | A probe is disposable by design. |
| "Pass or fail, we are building anyway" | Then the test is theater. Name the kill condition. |

## Red Flags

- Only desirability assumptions listed
- Worries instead of testable claims
- Opinion counted as evidence
- A test with no kill condition
- Several hypotheses in one probe
- No owner or disposal plan

## Verification

After assumption testing, confirm:

- [ ] A decision the test informs is named
- [ ] Assumptions are testable claims and cover more than desirability
- [ ] Importance and evidence are rated with sources
- [ ] The top assumptions each have a kill condition set before the test
- [ ] Each probe matches its question, is disposable, and has an owner
- [ ] Results and the decision are saved in `DISCOVERY.md`
