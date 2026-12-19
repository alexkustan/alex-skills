---
name: design-handoff
description: Converts a verified design into an implementation contract with testable acceptance criteria, a component and token mapping, asset and copy lists, accepted open issues, and a recommended build order for planning. Use when a design has passed critique and goes to engineering, or when implementations keep drifting from the design.
---

# Design Handoff

## Overview

A design that cannot be built or checked is a picture. Handoff turns the verified design into a contract that engineering can implement and review against: acceptance criteria written as testable statements, a mapping from design elements to code, and an ordered build plan. Done well, "does it match the design?" becomes a check with an answer, not an argument.

This is the core of `/handoff`, run after `/critique` returns PASS. New or changed components get their own page from `component-spec`, linked from the mapping table. It is what `/plan` and `/build` read when work touches the interface.

## When to Use

- After `design-critique` returns PASS
- Before `/plan` for any feature with user-facing UI
- When implementations drift from designs and nobody can say by how much
- When a design changes after approval and the contract must be updated

**When NOT to use:**

- Critique has open Blockers or Majors: return to the stage named in the report instead
- No UI is involved

## The Process

### Step 1: Confirm the Design Is Handoff-Ready

Read `## Critique Log` in `DESIGN.md`. Handoff proceeds only if the latest critique is PASS. If it is not, stop and name the stage to return to.

### Step 2: Write Design Acceptance Criteria

Convert the design into statements that can be checked on the rendered result. Group by screen and flow, tie each to a requirement ID, and make each one pass or fail:

```markdown
### Resume session (R2, R5)
- [ ] At 360px, the "Resume session" button is fully visible without scrolling and has a 44px-high hit area
- [ ] When a session was left unfinished, the home screen shows the resume prompt first; with none, it shows "Pick a topic"
- [ ] While the session loads, the question area shows the skeleton, and content already on screen stays visible
- [ ] If the request fails, the error "Couldn't load your session. Your progress is saved. Try again" appears with a Try again button, and focus moves to the message
- [ ] All colors, spacing, and radii on this screen resolve to design tokens (no raw values)
- [ ] The flow is operable by keyboard alone in the order: ...
```

Also add cross-cutting criteria: WCAG 2.2 AA, the responsive rules, the state matrix, and the content table. A criterion like "looks polished" is not testable, so rewrite or drop it.

### Step 3: Map the Design to Code

Build the table engineering needs:

| Design element | Existing component or token | Action | File path | Notes |
|---|---|---|---|---|
| Primary button | `Button` variant `primary` | Reuse | `src/components/Button.tsx` | Add `loading` state |
| Session card | none | New | `src/components/SessionCard.tsx` | States: default, selected, disabled |

For each **new** component, list its props or variants, states, and which tokens it consumes. Prefer reuse. A new component needs a reason: nothing existing could do the job.

### Step 4: List Assets, Copy, and Interactions

- **Assets:** icons, images, and fonts, with source, format, sizes, license, and fallback behavior
- **Copy:** point to the `## Content` table as the source of strings, and list strings that are dynamic
- **Interactions and motion:** each animation's trigger, duration, easing, and reduced-motion behavior; gestures and keyboard shortcuts; focus management for dialogs, errors, and route changes
- **Data needs:** what each screen needs from the backend that may not exist yet (new endpoints, fields, loading and error semantics), so `/plan` can sequence them

### Step 5: Record Accepted Issues and Boundaries

List every open Minor and Polish finding with its owner and disposition (fix in build, defer, accept). Add a short **do not** list for the implementer: what must not change (tokens), what must not be invented (new colors, new components not in the table), and which decisions need the designer's sign-off before deviating.

### Step 6: Recommend a Build Order

Give `/plan` a suggested order of **vertical slices** that each deliver something usable: usually the primary flow end to end first (with its states), then secondary flows, then polish. Name dependencies, such as shared components and tokens that must exist first. This is a suggestion that `planning-and-task-breakdown` turns into tasks and may reorder for technical reasons.

### Step 7: Link the Contract

Write `## Design Acceptance Criteria` and `## Handoff` in `DESIGN.md`. Then add one line to the project's spec pointing to the design contract (for example "Design: see DESIGN.md. UI tasks must satisfy its Design Acceptance Criteria."), after asking the user. Do not rewrite the spec. Confirm the handoff with the user before finishing.

## Supporting References

Process depth and the checklist.

| File | Read it when |
|---|---|
| [handoff.md](references/handoff.md) | Steps 2-4: the per-screen frontend-ready spec package and the compact machine-readable companion |
| [handoff-process.md](references/handoff-process.md) | Step 5 and 7: preparation, delivery meeting, and follow-through so engineers never have to guess |
| [design-qa.md](references/design-qa.md) | After build: verifying the implementation matches the design specs |
| [documentation-standards.md](references/documentation-standards.md) | Organizing, naming, and versioning the design files and docs |
| [handoff-checklist-template.md](templates/handoff-checklist-template.md) | Step 1: a pre-handoff completeness checklist |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Engineers can see the design, they'll figure it out" | They will make a hundred unrecorded decisions, each a place for drift. Write the contract. |
| "Acceptance criteria are QA's job" | Criteria written after the build reflect what was built. Writing them from the design is what makes the design checkable. |
| "Screenshots are the spec" | A screenshot shows one state at one width. It does not show behavior, states, or tokens. |
| "We'll polish the details in build" | Detail deferred to build is decided by whoever is implementing. List it as a criterion. |
| "A new component is quicker than reusing" | Duplicate components drift apart. Record the reason or reuse. |
| "The designer will review the build" | Without written criteria, that review is a second taste debate. |

## Red Flags

- Handoff written while the latest critique is not PASS
- Criteria like "looks good" or "matches the design" with no measurable check
- No mapping between design elements and code
- New components with no reason, props, or states
- Strings left in screenshots instead of the content table
- Assets listed without source, size, or license
- No note on backend data the design assumes
- The spec was rewritten instead of linked

## Verification

After handoff, confirm:

- [ ] The latest critique is PASS
- [ ] Every screen and flow has pass or fail acceptance criteria tied to requirement IDs
- [ ] Cross-cutting criteria cover accessibility, responsive rules, states, content, and tokens
- [ ] A mapping table names the reuse or new component, file path, props, and states
- [ ] Assets, copy source, interactions, motion, focus management, and data needs are listed
- [ ] Accepted open issues have an owner, and a do-not list is written
- [ ] A recommended build order of vertical slices is included
- [ ] `## Design Acceptance Criteria` and `## Handoff` are saved in `DESIGN.md`
- [ ] A link from the spec to `DESIGN.md` was added with the user's agreement
