---
name: problem-framing
description: Reframes a stakeholder request, metric movement, or vague complaint into a solution-free problem statement and a How Might We question by examining your own assumptions, who experiences the problem, and who is left out. Use when a request arrives as a feature or a number and nobody has said what problem it solves, or before opportunity mapping and design begin.
license: CC-BY-NC-SA-4.0
---

# Problem Framing

## Overview

Most requests arrive as solutions ("add a dashboard") or as numbers ("churn is up"). Building from either skips the question of what problem exists, for whom, and why it has survived. Problem framing makes that question explicit before anyone proposes anything, and ends with a statement the team can test with evidence.

Adapted from Dean Peters' Product-Manager-Skills (`problem-framing-canvas` and `problem-statement`), which draw on the MITRE Problem Framing Canvas. Licensed CC BY-NC-SA 4.0; see `THIRD_PARTY.md`. Evidence tagging (OBSERVED, REPORTED, ASSUMED) follows this library's discovery convention.

## When to Use

- A stakeholder asks for a specific feature and the problem is unstated
- A metric moved and the cause is unknown
- A team keeps solving the same problem without progress
- Before `opportunity-solution-tree` or `design-brief`

**When NOT to use:**

- The problem and the user are already well understood and written down
- A bug with a clear reproduction: use `debugging-and-error-recovery`
- Choosing between known solutions: use `prioritization`

## The Process

### Step 1: Gather What Exists

Collect the request as stated, who made it, the data behind it (analytics, tickets, research), and any past attempts. Tag each fact OBSERVED (seen in data or behavior), REPORTED (someone said it), or ASSUMED (nobody checked). Ask the user only what they alone know.

### Step 2: Look Inward

Answer in writing: what are the symptoms (not causes); why has this not been solved (new, hard, low priority, unowned); and how are we part of the problem (our assumptions, incentives, and blind spots). Name at least one assumption the team holds that could be wrong.

### Step 3: Look Outward

Who experiences the problem, when, where, and with what consequence? Who else has it, and who conspicuously does not? Who has been left out of the conversation? Who benefits from the problem continuing? Do not rely on the requester to speak for users; mark what you could only infer.

### Step 4: Reframe

Write the restatement: "[Who] struggles to [do what] because [root cause], which leads to [consequence]. This has been overlooked because [assumption or bias]." Keep asking why until the cause is not a symptom ("the UI is confusing" is a symptom). Then write the question: "How might we [action] as we aim to [objective]?"

### Step 5: Write the Narrative Statement

Fill the structure: I am [specific person in a specific situation], trying to [outcome], but [barrier], because [root cause], which makes me feel [emotion taken from real quotes]. Add context and constraints (time, device, geography, regulation). Compress to one sentence.

### Step 6: Check for Traps

Reject the statement if it names the solution ("we lack X"), states a company metric as the user's problem, uses a generic persona ("busy professionals"), stops at a symptom, or uses invented emotions. Fix, then record unverified claims as assumptions to test with `assumption-testing`.

### Step 7: Record and Hand Off

Save the canvas, restatement, HMW, and narrative in `DISCOVERY.md` under `## Problem`. Next: `jobs-to-be-done` for the user's need, `discovery-interviews` to check it, or `opportunity-solution-tree` to map options.

## Supporting References

| File | Read it when |
|---|---|
| [problem-framing-canvas-template.md](references/problem-framing-canvas-template.md) | Steps 2-4: the canvas to fill in |
| [problem-framing-canvas-example.md](references/problem-framing-canvas-example.md) | A filled-in canvas for comparison |
| [problem-statement-template.md](references/problem-statement-template.md) | Step 5: the narrative and final statement |
| [problem-statement-example.md](references/problem-statement-example.md) | A worked statement |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "The stakeholder already told us the problem" | They told you a solution or a number. The problem is underneath. |
| "We do not have time to frame it" | An hour here avoids building the wrong thing for weeks. |
| "The metric is the problem" | Users do not care about your metrics. Find what they struggle with. |
| "We know our users" | The assumptions you cannot name are the ones that hurt. |
| "Make the persona broader so it is useful" | A generic persona is useless. Get specific. |

## Red Flags

- A problem statement that contains the solution
- Business metrics framed as user problems
- No mention of who is left out or who benefits
- Emotions that sound like marketing copy
- Everything stated as fact with no evidence tags
- HMW questions that smuggle a specific feature

## Verification

After framing, confirm:

- [ ] Facts are tagged OBSERVED, REPORTED, or ASSUMED
- [ ] The restatement names who, what, root cause, and consequence
- [ ] The HMW question contains no solution
- [ ] At least one internal assumption and one overlooked group were named
- [ ] The statement is specific enough that a different user would not fit it
- [ ] Unverified claims are listed as assumptions to test
- [ ] The result is saved under `## Problem` in `DISCOVERY.md`
