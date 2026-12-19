---
name: jobs-to-be-done
description: Describes what customers are trying to get done, as functional, social, and emotional jobs, with the pains that block them and the gains they would value, and optionally condenses the findings into a proto-persona for the team. Use when you need to understand the underlying need behind a feature request, compare alternatives users hire today, or give a team a shared picture of one user before solutions are discussed.
license: CC-BY-NC-SA-4.0
---

# Jobs to Be Done

## Overview

People do not buy or use a product for its features. They hire it to make progress in a situation. A job is stable and solution-free ("get a client to approve a quote by Friday"); a feature is one way to do it. Describing jobs, pains, and gains keeps the team from building what was asked and missing what was needed.

Adapted from Dean Peters' Product-Manager-Skills (`jobs-to-be-done` and `proto-persona`), influenced by Clayton Christensen and the Value Proposition Canvas. Licensed CC BY-NC-SA 4.0; see `THIRD_PARTY.md`.

## When to Use

- Features are requested and the need behind them is unclear
- Understanding why people choose or leave an alternative
- Aligning a team on one user and what that person is trying to do
- Before writing a value proposition or design brief

**When NOT to use:**

- Bug triage or pure technical work
- A single task flow that is already well understood: use `user-flow-mapping`
- You need verified personas from research: run `discovery-interviews` and `research-synthesis` first, and treat this output as a draft

## The Process

### Step 1: Define the Context

Name one customer segment and the situation: who, doing what, when, with what alternative today. One segment per run; mixing segments produces a job list that fits nobody.

### Step 2: List the Jobs

Write each job as a solution-free verb phrase, in three kinds:

- **Functional:** tasks to complete ("send an invoice")
- **Social:** how they want to be seen ("look professional to clients")
- **Emotional:** states sought or avoided ("not worry about missing a deadline")

A job that names a feature is a solution in disguise. Rewrite it. A job so generic every product shares it ("be productive") is not a job.

### Step 3: Capture the Pains

For each important job: the **challenges** that block it, what is **too costly** in time, money, or effort, the **common mistakes** people make, and the **unresolved problems** left by current solutions. Cite where each came from (interview, ticket, analytics), or tag it ASSUMED.

### Step 4: Capture the Gains

What would **exceed expectations**, what would **save** time or effort, what would make people **adopt** or switch, and what would **improve their life**. Gains are not features; they are outcomes.

### Step 5: Rank and Validate

Rank jobs by importance and by how poorly they are served today. The important and underserved jobs are the opportunities. Mark which entries are evidence-backed and which are guesses, and list the interviews or data needed to check the guesses.

### Step 6: Optionally Write a Proto-Persona

If the team needs a shared picture, condense Steps 1-5 into one proto-persona: a specific name and bio tied to behavior (not demographics alone), real or realistic quotes labeled as such, context and pains, goals, and influences. Label it a hypothesis. Keep it to one or two personas.

### Step 7: Record It

Save to `DISCOVERY.md` under `## Jobs`. Each job gets an ID (J1, J2) so that `opportunity-solution-tree` and `DESIGN-BRIEF.md` requirements can cite it.

## Supporting References

| File | Read it when |
|---|---|
| [jobs-to-be-done-template.md](references/jobs-to-be-done-template.md) | Steps 1-5: the jobs, pains, and gains table |
| [jobs-to-be-done-example.md](references/jobs-to-be-done-example.md) | A worked example |
| [proto-persona-template.md](references/proto-persona-template.md) | Step 6: the persona template |
| [proto-persona-example.md](references/proto-persona-example.md) | A worked persona |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Users want a faster horse" | They want to get somewhere sooner. Describe that. |
| "Our personas already cover this" | Demographic personas do not say what someone is trying to get done. |
| "Social and emotional jobs are fluffy" | They often decide the choice between two functional equals. |
| "We know their pains" | Cite the source or tag it as a guess. |
| "One persona per segment per department" | Ten personas help no one. Keep one or two. |

## Red Flags

- Jobs written as features
- Jobs so generic that any product fits
- Only functional jobs listed
- Pains and gains with no source or evidence tag
- A persona that is demographics plus adjectives
- A persona presented as validated fact

## Verification

After the job analysis, confirm:

- [ ] One segment and situation are named
- [ ] Jobs are solution-free and include functional, social, and emotional kinds
- [ ] Pains and gains are sourced or tagged ASSUMED
- [ ] Jobs are ranked by importance and how underserved they are
- [ ] Any persona is labeled a hypothesis and tied to behavior
- [ ] Jobs have IDs and are saved under `## Jobs` in `DISCOVERY.md`
