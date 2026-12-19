---
name: interaction-states
description: Builds a screen-by-screen matrix of what the user sees and can do when content is empty, loading, failing, partial, or extreme, with feedback timing, recovery paths, and what input survives. Use when a design shows only the happy path, when specifying screens before visual design, or when empty, loading, and error behavior is missing or inconsistent.
---

# Interaction States

## Overview

Users spend a large share of their time outside the ideal state: waiting for data, looking at an empty list, recovering from an error, losing a connection. A design that shows only the happy path has not designed those moments, so engineering improvises them and the result is inconsistent, blank, or broken.

This skill produces the **state matrix**: a complete, reviewable statement of what the user sees and can do in each state. It runs after flows and IA in `/structure`, and `/critique` checks that every state was actually rendered.

## When to Use

- Specifying any screen or component that loads, changes, or depends on data
- A design shows only populated, perfect content
- Empty, loading, or error states are being designed ad hoc during implementation
- Forms, uploads, payments, or anything that can fail or take time

**When NOT to use:**

- A static page with no data, input, or interaction
- A purely visual change that does not alter behavior

## The Process

### Step 1: List the Surfaces

From the screen inventory in `information-architecture`, list every screen and every data-driven region or interactive component within it. A screen with two independently loading regions has two sets of loading and error states.

### Step 2: Build the Screen State Matrix

For each surface, go through the checklist in `references/shared/state-coverage-checklist.md` and decide each state. For every state record:

| Surface | State | What the user sees | What the user can do | Why they are here | Recovery or next step | What is preserved |
|---|---|---|---|---|---|---|

Rules for the common states:

- **Empty:** separate *first use* (teach and invite the first action), *no results* (say what was searched, offer to widen or clear), and *cleared* (confirm, offer undo). Never a blank area.
- **Loading:** decide what stays visible. Prefer keeping existing content visible on refresh. Use a skeleton shaped like the real content for initial loads that take over about a second; use a determinate progress indicator for long operations. Define the timeout and the failure path.
- **Error:** distinguish validation (next to the field, input preserved), network (retry, keep local work), permission (explain and offer a path), not found (suggest an alternative), and server failure (honest, retry, and a way to report). Say what happened, why if known, and what to do.
- **Partial:** if some data fails and some loads, show what loaded and mark what did not, with a retry on the failed region only.
- **Success:** confirm in a way the user will notice, and offer the next step. Information the user needs later does not live in a toast that disappears.
- **Disabled or locked:** say why and how to unlock. A disabled control with no explanation is a dead end.

Mark states that genuinely cannot occur as **N/A with a reason**. A blank cell is a missed state.

### Step 3: Define Control States

For each reusable control used (button, input, select, toggle, row, card), specify default, hover, focus, active, disabled, loading, selected, error, and read-only. Hover must never be the only way to reveal something, since touch devices have no hover. Focus must be specified, not left to the browser default, and must be visible on every background it appears on.

### Step 4: Set Feedback Timing and Motion Rules

Use the response-time thresholds in the checklist to choose the indicator for each operation. Then define:

- Which actions are **optimistic** (update immediately, reconcile later) and how a failed reconciliation is shown
- What happens on **double submission**
- How **destructive actions** are handled: prefer undo over confirmation dialogs; use a confirmation only for irreversible actions, stating the consequence in the button label
- **Motion:** purpose (orient, confirm, or connect), duration range, and the reduced-motion behavior (`prefers-reduced-motion`) for each animation

### Step 5: Define Data Extremes

For each data-driven surface, specify behavior at zero, one, typical, and very many items, and with very short and very long text, missing optional fields, and broken images. State the rule (truncate with tooltip, wrap, paginate, virtualize, clamp lines) rather than assuming content will be tidy.

### Step 6: Define Assistive Technology Behavior

For each state change that is not a navigation, say how it is announced: a live region for asynchronous updates, focus moved to an error summary on failed submission, a page title change on route change. States that only change visually are invisible to many users.

Save the matrix under `### States` in `## Structure` in `DESIGN.md`.

## Supporting References

The canonical state models and the failure-recovery patterns behind the matrix.

| File | Read it when |
|---|---|
| [states-coverage.md](references/states-coverage.md) | Step 2: per-component-type state matrices (data fetcher, form, modal) with pass and fail examples |
| [interaction.md](references/interaction.md) | Steps 2-4: the full 8-state model, feedback and latency defaults, overlays, selection, search, and attention devices |
| [state-and-transitions.md](references/state-and-transitions.md) | A component has real state-machine logic, gestures, keyboard handling, or drag-and-drop |
| [error-prevention.md](references/error-prevention.md) | Step 2 and 4: the prevention hierarchy, undo versus confirm, inline validation, empty and loading patterns, and recovery flows |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "We'll handle empty and error states during implementation" | Unspecified states are implemented as blank space, raw errors, or spinners that never end. Each is a defect users see first. |
| "Errors are rare" | For the user hitting one, it is the entire experience, and often the moment they decide whether to trust the product. |
| "A spinner is enough" | A spinner hides what stays visible, how long to wait, and what to do on failure. Specify all three. |
| "A confirmation dialog protects users" | Users click through confirmations. Undo protects them. |
| "Hover will tell them" | Touch and keyboard users never see hover. |
| "Every state is obvious from the happy path" | If it were obvious, implementations would be consistent. They never are. |

## Red Flags

- A design with only populated, perfect content
- Empty states that are blank or only say "No data"
- Spinners with no timeout and no failure path
- An error that clears the user's input
- Disabled controls with no reason shown
- State information carried only by color or only by hover
- Cells in the matrix left blank instead of N/A with a reason
- Animations with no purpose or no reduced-motion rule

## Verification

After building the matrix, confirm:

- [ ] Every screen and data-driven region appears in the matrix
- [ ] Each state is specified or marked N/A with a reason
- [ ] Empty states are split into first use, no results, and cleared
- [ ] Every loading state says what stays visible and what happens on timeout
- [ ] Every error state says what happened, how to recover, and what is preserved
- [ ] Control states, including focus and disabled, are specified for each reusable control
- [ ] Data extremes have a stated rule
- [ ] Announcements for assistive technology are specified for non-navigation state changes
- [ ] The matrix is saved in `DESIGN.md` under `## Structure`
