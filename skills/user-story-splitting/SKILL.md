---
name: user-story-splitting
description: Splits an oversized user story or epic into smaller vertical slices using eight patterns (workflow steps, business rules, data variations, acceptance criteria, major effort, external dependencies, DevOps steps, and small experiments), then checks each slice for independence and value. Use when a story is too big to finish in one iteration, estimates keep slipping, or a story has several When and Then clauses.
license: CC-BY-NC-SA-4.0
---

# User Story Splitting

## Overview

Big stories hide risk, resist estimation, and deliver feedback late. Splitting turns one into several that each deliver something a user can see, in a form a team can finish quickly. The skill is splitting vertically (a thin slice through every layer) and not horizontally (the database, then the API, then the UI), because horizontal slices deliver nothing alone.

Adapted from Dean Peters' Product-Manager-Skills (`user-story-splitting`), after Richard Lawrence and Peter Green's guide to splitting stories. Licensed CC BY-NC-SA 4.0; see `THIRD_PARTY.md`.

## When to Use

- A story will not fit in an iteration
- Estimates for a story vary widely
- A story has several When and Then pairs in its acceptance criteria
- Turning Now lane tasks from a story map into buildable items

**When NOT to use:**

- A story that is already small and clear
- Breaking a plan into engineering tasks with dependencies: use `planning-and-task-breakdown`
- The story is unclear: clarify it with `interview-me` first

## The Process

### Step 1: State the Original Story

Write it as "As a [user], I want [capability], so that [outcome]" with acceptance criteria. If the "so that" is missing, find the outcome before splitting.

### Step 2: Try the Patterns in Order

Ask each question; use the first that fits and gives a good split:

1. **Workflow steps:** does it contain sequential steps of a journey? Ship the simplest end-to-end path first.
2. **Business rule variations:** different rules for different cases (roles, calculations)?
3. **Data variations:** different types or inputs?
4. **Acceptance criteria complexity:** several When and Then pairs? Split along them (the most common signal).
5. **Major effort:** a large piece of technical work that can be delivered incrementally?
6. **External dependencies:** several outside systems or APIs?
7. **DevOps steps:** complex deployment or infrastructure work?
8. **Small experiments:** if none apply, there are unknowns. Run small experiments to unpack them first; these are experiments, not stories.

### Step 3: Write Each Split Story

Each split has its own "so that", its own acceptance criteria, and delivers something a user or stakeholder can observe. Name the pattern used. Keep order by value: the first slice should be the thin end-to-end version.

### Step 4: Validate the Splits

Check each: independent enough to be built in any order (or an explicit, short dependency), small enough for one iteration, testable, and valuable on its own. Check the set: together they cover the original, nothing was dropped, and nothing was split so small it has no meaning.

### Step 5: Record the Result

Replace the original in the backlog or `DISCOVERY.md` story map, and note which pattern produced which stories. Feed the Now items to `/spec` and `/plan`.

## Supporting References

| File | Read it when |
|---|---|
| [user-story-splitting-template.md](references/user-story-splitting-template.md) | Steps 1-4: the split template |
| [user-story-splitting-example.md](references/user-story-splitting-example.md) | A worked split |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Split by layer so teams can work in parallel" | Layers deliver nothing alone. Slice vertically. |
| "More, smaller stories are always better" | Over-splitting makes meaningless stories. |
| "The 'so that' is obvious" | If it is obvious, writing it is cheap. If not, you found a problem. |
| "Just estimate it as 13" | A 13 is a story that needs splitting. |
| "These must be done in order" | Hard dependencies mean the split is wrong. |

## Red Flags

- Splits named after layers (API, database, UI)
- Splits with no user-visible outcome
- Stories that depend on each other in a chain
- One pattern forced on every story
- Splits that drop part of the original
- Experiments written as stories

## Verification

After splitting, confirm:

- [ ] The original story has a "so that" and acceptance criteria
- [ ] Each split is vertical and delivers observable value
- [ ] The pattern used for each split is named
- [ ] Splits are small, testable, and nearly independent
- [ ] Together the splits cover the original
- [ ] The backlog or map was updated
