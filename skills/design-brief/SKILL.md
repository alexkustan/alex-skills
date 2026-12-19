---
name: design-brief
description: Converts discovery findings and the product spec into DESIGN-BRIEF.md, the contract every later design stage traces back to, with numbered requirements, measurable success criteria, testable design principles, constraints, and scope. Use when design work needs a written brief, before mapping flows or choosing a visual direction, or when design decisions keep being argued because the goal was never written down.
---

# Design Brief

## Overview

The design brief is to design what `SPEC.md` is to code: the agreed statement of what the experience must achieve. It stops design from becoming taste arguments, because every later decision can be checked against a numbered requirement, a measurable success criterion, or a stated principle.

The brief is deliberately short. If it grows past about two pages, it is hiding decisions inside prose.

## When to Use

- After `/discover` has framed the problem, the jobs, and the opportunity (`DISCOVERY.md`), to record what was decided
- Before `/structure`, which refuses to run without the brief
- When a design is being debated without a shared definition of success
- When scope keeps growing during design

**When NOT to use:**

- A one-off visual tweak with no new behavior
- Backend-only work

## The Process

### Step 1: Gather Inputs

Read, in this order: `DISCOVERY.md` (problem, jobs J1..., opportunities, assumptions) if it exists, any other discovery findings, `SPEC.md` if it exists, the existing product (rendered), and any brand guidelines. If `SPEC.md` exists, the brief must not contradict it. Resolve conflicts with the user instead of picking one silently.

Each requirement should cite the job or opportunity it serves (J1, an opportunity name) in its source column. If there is no `DISCOVERY.md`, run `/discover` first for anything non-trivial, or tag the evidence ASSUMED.

If the product has an existing interface, run `design-system-extraction` first and include its findings in the brief's Constraints.

### Step 2: Write the Brief

Save as `DESIGN-BRIEF.md` in the project root, using this structure:

```markdown
# Design Brief: [Feature or product]

Status: draft | approved
Source: [SPEC.md, discovery findings, other inputs]

## Problem
[2-4 sentences. The user's problem, not the solution.]

## Users
- Primary: [who, context, skill level]
- Secondary: [if any]

## Requirements
| ID | Requirement | Evidence | Priority |
|----|-------------|----------|----------|
| R1 | [A user can ... so that ...] | [OBSERVED/REPORTED/ASSUMED + source] | Must |

## Success Criteria
| ID | Measure | Baseline | Target | How measured |
|----|---------|----------|--------|--------------|
| S1 | [Behavior, not opinion] | [Current value or "unknown"] | [Target] | [Analytics event, test, task timing] |

## Design Principles
1. **[Principle]**: [what it means for this product]. *Does not mean:* [common misreading].

## Constraints
- Platform and devices:
- Brand and existing system: [adopt / extend / deviate, from design-system-extraction]
- Technical: [framework, component library, performance budget]
- Accessibility: [WCAG 2.2 AA unless stated otherwise]
- Content and legal:

## Scope
- In: 
- Out (explicitly): 

## Risks and Open Questions
| Question | Why it matters | Owner | Needed by |
|----------|----------------|-------|-----------|
```

### Step 3: Make Requirements and Criteria Testable

For outcome and metric choices, read `references/outcomes-and-opportunities.md` and `references/metrics-and-measurement.md` before writing the table.

- A requirement describes a user outcome ("A student can resume the last unfinished session in one action"), not a component ("Add a Resume button").
- Each requirement gets an ID (R1, R2, ...) that later artifacts cite. A design element with no requirement is a candidate for removal.
- A success criterion names a behavior and a way to measure it. "Users like it" is not a criterion. "Median time from login to first answered question under 20 seconds" is.
- If a baseline is unknown, write "unknown" and add the measurement to Open Questions. Do not invent a baseline.

### Step 4: Write Principles That Can Decide Something

A principle is only useful if it settles a real choice. Test each one: name a decision it would resolve and the option it would reject.

| Weak | Strong |
|---|---|
| "Simple and intuitive" | "One decision per screen: if a screen needs two primary actions, split it" |
| "Modern and clean" | "Dense, scannable data over decoration: reject any element that carries no information" |
| "Delightful" | "Reward completion, never interrupt progress: no modal between a user and their next task" |

Three to five principles is the range. More than that, and none are used.

### Step 5: Define Scope Boundaries

List what is **explicitly out**. Silence on scope is how designs grow. If the user wants something marked out, move it to a follow-up list instead of deleting the conversation.

### Step 6: Confirm With the User

Present the brief and wait for explicit approval before proceeding. Treat hedged replies as not approved. On approval, set `Status: approved`. Later changes to requirements go through this document, not around it.

## Supporting References

These carry the depth behind the brief. Load only the one the current step needs.

| File | Read it when |
|---|---|
| [intake.md](references/intake.md) | Step 1, when the request arrives with no brief: infer from the repo first, ask only what the owner alone knows, and show options instead of asking for taste |
| [outcomes-and-opportunities.md](references/outcomes-and-opportunities.md) | Step 3, when success criteria or requirements are really activities, or the opportunity space is unclear |
| [metrics-and-measurement.md](references/metrics-and-measurement.md) | Step 3, choosing measures (HEART, task success, time on task) and setting baselines and targets |
| [value-proposition.md](references/value-proposition.md) | The problem statement is fuzzy about what the product promises and to whom |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "The spec already says it" | `SPEC.md` describes behavior to build. The brief records the user problem, success measures, and principles that design decisions need and the spec does not carry. |
| "We'll know good design when we see it" | Without a written target, review becomes a vote on taste. The brief makes a design checkable. |
| "Success criteria are product's job" | If success is not stated, design cannot be verified against it. Write it, or write "unknown" and flag it. |
| "Principles are fluff" | Vague ones are. Principles that name the option they reject settle real arguments quickly. |
| "A long brief shows rigor" | A long brief means decisions are buried in prose. Two pages, tables, IDs. |
| "We can fill in the open questions later" | Open questions become silent assumptions the moment design starts. Keep them visible with an owner. |

## Red Flags

- Requirements that name components or layouts instead of user outcomes
- Success criteria with no measurement method, or invented baselines
- Principles that apply to any product ("clean", "intuitive", "user-friendly")
- No "out of scope" list
- Unlabeled `[ASSUMED]` claims presented as facts
- The brief contradicts `SPEC.md` and nobody noticed
- The brief was never approved but later stages treat it as if it were

## Verification

After writing the brief, confirm:

- [ ] `DESIGN-BRIEF.md` exists at the project root and follows the structure
- [ ] Every requirement has an ID, an evidence tag, and a priority
- [ ] Every success criterion names a measure, a target, and how it is measured
- [ ] Each design principle names a decision it resolves and what it rejects
- [ ] Constraints record whether the existing system is adopted, extended, or deviated from
- [ ] Out-of-scope items are listed
- [ ] Open questions have an owner
- [ ] The user explicitly approved the brief and `Status: approved` is set
