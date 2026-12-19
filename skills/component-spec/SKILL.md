---
name: component-spec
description: Writes a one-page design-system spec for a new or changed piece of UI, covering purpose, anatomy, variants, props, states, tokens used, accessibility, content limits, and hierarchy level, so engineering builds one consistent version instead of a one-off. Use when a design introduces a part that does not exist in the system yet, when variants need documenting, or during /handoff.
---

# Component Spec

## Overview

New components are where design systems drift. A designer draws a card, an engineer builds it with their own padding and states, and a month later there are three cards. A component spec is a single page that fixes the contract: what it is for, what it is made of, the options it has, how it behaves in every state, and what it must never be used for.

This skill specifies components. `design-system-extraction` reads what already exists; `design-handoff` packages the whole design. This one produces the per-component pages that handoff links to.

## When to Use

- The design needs a component the codebase does not have
- An existing component gains variants or states
- During `/handoff`, for each new or changed component
- A pattern repeats across screens and should become a component

**When NOT to use:**

- A component that already exists and is unchanged: list its path in the handoff mapping
- Understanding what the product already has: use `design-system-extraction`
- Token definitions: use `design-tokens`

## The Process

### Step 1: Check Whether It Should Exist

Search the existing components first (`DESIGN.md` extraction notes, the code). Reuse if it fits; extend with a variant if it nearly fits; create only for a distinct purpose. Place the component in the hierarchy (primitive, composite, pattern) and name it with the system's vocabulary. `references/component-hierarchy.md` explains the levels and the decision.

### Step 2: Write the Spec

Fill `templates/component-spec-template.md`. Required sections:

- **Purpose and use:** what it is for, when to use it, when not to, and the nearest alternative
- **Anatomy:** named parts, with which are optional
- **Variants and sizes:** a closed list; each with a reason
- **Props:** name, type, default, required, and allowed values
- **States:** default, hover, focus, active, disabled, loading, error, and any component-specific ones, each with its tokens
- **Tokens used:** by role, never raw values
- **Behavior:** interactions, keyboard, focus management, animation and its reduced-motion behavior
- **Accessibility:** role, accessible name, announcements, target size, contrast
- **Content:** length limits, truncation, i18n and long-string behavior, example copy
- **Responsive:** how it changes at 360, 768, and 1280px

### Step 3: Document Patterns Where Components Combine

If several components are used together repeatedly (a filter bar, a confirmation dialog), write a pattern entry: the problem, the components, the arrangement, and examples. `references/pattern-documentation.md` has the format.

### Step 4: Define Ownership and Change Rules

Say who owns the component and how it changes: what counts as a breaking change, how consumers learn of one, and what to do when a team needs something the component does not do. `references/governance-and-maintenance.md` has the process, and it is deliberately lightweight for a small team.

### Step 5: Verify Against the Design

Check the spec against the rendered design in `DESIGN.md`: every state shown in the state matrix appears in the spec, every value is a token, and every variant is used at least once. Remove variants nothing uses.

### Step 6: Record It

Save each spec to `DESIGN.md` under `## Handoff` (or a linked `docs/components/<name>.md` when the file is large) and reference it from the handoff mapping table.

## Supporting References

| File | Read it when |
|---|---|
| [component-hierarchy.md](references/component-hierarchy.md) | Step 1: levels, naming, and the reuse or create decision |
| [component-spec-template.md](templates/component-spec-template.md) | Step 2: the page to fill in |
| [pattern-documentation.md](references/pattern-documentation.md) | Step 3: documenting combinations of components |
| [governance-and-maintenance.md](references/governance-and-maintenance.md) | Step 4: ownership, change, and deprecation |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "It is just a card, engineers know what to do" | They will decide padding, states, and truncation each their own way. |
| "Add a variant for this one screen" | One-off variants multiply. Ask whether it is the same component. |
| "List every possible prop" | Props are a contract. Each needs a reason and a default. |
| "Accessibility is added in build" | Role, name, focus, and target size are design decisions. Spec them. |
| "We will document it after it ships" | After shipping, the code is the spec and the intent is lost. |

## Red Flags

- A new component when an existing one fits or nearly fits
- Raw color or spacing values instead of tokens
- Variants with no use in the design
- States listed in the state matrix but missing in the spec
- No keyboard, focus, or accessible name
- No content limits or long-string behavior
- No owner or change rule

## Verification

After writing a component spec, confirm:

- [ ] Reuse and extension were considered and the reason to create is recorded
- [ ] Purpose, anatomy, variants, props, and states are all present
- [ ] Every value is a token
- [ ] Every state in the state matrix appears in the spec
- [ ] Accessibility, content limits, and responsive behavior are specified
- [ ] Every variant is used in the design
- [ ] The spec is saved and linked from the handoff mapping
