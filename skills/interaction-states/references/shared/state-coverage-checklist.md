# State Coverage Checklist

Quick reference for making sure a design covers every state a screen or component can be in, not only the happy path. Use during `/structure` (`interaction-states`) to build the state matrix and during `/critique` to confirm each state was actually rendered and inspected.

## Table of Contents

- [Why States](#why-states)
- [Screen States](#screen-states)
- [Control States](#control-states)
- [Data Extremes](#data-extremes)
- [Feedback Timing](#feedback-timing)
- [Per-State Questions](#per-state-questions)
- [Common Anti-Patterns](#common-anti-patterns)

## Why States

A screenshot of the happy path is a fraction of the design. Users spend real time in loading, empty, error, and partial states, and those are where trust is won or lost. Every state either appears in the design or is explicitly marked "not applicable" with a reason.

## Screen States

For each screen or data-driven region, decide each state. Mark N/A with a reason, never leave it blank.

| State | Variants to separate | What the design must say |
|---|---|---|
| **Ideal** | Typical amount of data | The reference layout |
| **Empty** | First use (nothing yet), no results (search or filter returned nothing), cleared (user removed everything), no permission | Why it is empty and the next action |
| **Loading** | Initial load, refresh with existing data, loading more, background sync | What stays visible, what is a placeholder, when it times out |
| **Error** | Validation, network failure, server failure, not found, permission denied, session expired, rate limited | What happened, how to recover, what is preserved |
| **Partial** | Some data loaded and some failed, degraded mode | What is usable and what is not, and how that is shown |
| **Success** | Action confirmed, task completed, goal reached | Confirmation, and what the user can do next |
| **Disabled or locked** | Feature unavailable, plan limit reached, awaiting prerequisite | Why, and how to unlock |
| **Offline or stale** | No connection, cached data | What is shown, what is queued, when it syncs |

## Control States

For each interactive control (button, input, link, toggle, row, card):

- [ ] Default
- [ ] Hover (pointer devices only, never the only way to reveal something)
- [ ] Focus (keyboard focus ring visible against every background)
- [ ] Active or pressed
- [ ] Disabled (with a reason available, not only a faded look)
- [ ] Loading (control shows work in progress and blocks double submission)
- [ ] Selected or checked
- [ ] Error (for inputs: message, icon, and border, not color alone)
- [ ] Read-only

## Data Extremes

- [ ] Zero items, one item, a typical number, and an extreme number (thousands)
- [ ] Very short text (one character) and very long text (no spaces, 200+ characters)
- [ ] Missing optional fields
- [ ] Right-to-left text and expanded translation length (about 30-40% longer)
- [ ] Very large and very small numbers, negative values, currency and unit formatting
- [ ] Missing or broken images (fallback, fixed aspect ratio to prevent layout shift)
- [ ] Slow content: the screen is usable before everything has loaded

## Feedback Timing

| Response time | User perception | Design response |
|---|---|---|
| Under ~100 ms | Instant | Update in place, no indicator |
| ~100 ms to ~1 s | Noticeable, flow preserved | Subtle feedback (pressed state, inline change) |
| ~1 s to ~10 s | Attention drifts | Skeleton or spinner, keep context visible |
| Over ~10 s | User leaves | Determinate progress, allow cancel or background |

These are perceptual thresholds, not guarantees. Measure the real operation before choosing an indicator.

## Per-State Questions

For every state in the matrix:

1. What does the user see?
2. What can the user do?
3. What does the user understand about why they are here?
4. How do they get out (recover, retry, proceed)?
5. What is preserved (input, scroll position, selection)?
6. Is it announced to assistive technology (live region, focus move, page title)?

## Common Anti-Patterns

- A blank area for empty or no-results.
- A spinner with no timeout and no failure path.
- Replacing all content with a spinner on refresh instead of keeping stale content visible.
- An error that clears the form.
- A disabled button with no explanation.
- A skeleton screen whose shape does not match the real content, causing a layout jump.
- A success toast that disappears in under five seconds for information the user needs.
- Designing only the data-rich "ideal" state with perfect, evenly sized content.
