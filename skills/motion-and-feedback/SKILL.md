---
name: motion-and-feedback
description: Specifies motion and feedback for an interface, covering what each animation is for, durations and easing, choreography between elements, loading, success, and error feedback, microinteractions, and reduced-motion alternatives, with every motion tied to a purpose. Use when designing transitions, loading and confirmation feedback, microinteractions, or when animation feels arbitrary, slow, or janky and needs a spec before it is coded.
---

# Motion and Feedback

## Overview

Motion is information: it shows where something came from, what changed, and that the system heard you. Used without purpose it is decoration that slows people down and makes some of them ill. This skill gives every motion a job, a duration, an easing, and a fallback, so engineers build a specification and not a mood.

The state matrix from `interaction-states` says which states exist. This skill says how the interface moves between them and how it tells the user something happened.

## When to Use

- Specifying transitions, overlays, list changes, or page changes
- Designing loading, success, error, and confirmation feedback
- Defining a microinteraction (a toggle, a like, pull to refresh)
- Reviewing animation that feels arbitrary, slow, or janky

**When NOT to use:**

- Listing which states a screen has: use `interaction-states`
- Profiling dropped frames in running code: use `performance-optimization`
- A pure marketing hero animation with no product behavior: record it in `visual-direction`

## The Process

### Step 1: Name the Job of Each Motion

For every animated element write one sentence: what the motion communicates. Valid jobs: orient (where did it come from), relate (these belong together), confirm (your action registered), direct attention (this just changed), and show progress. A motion with no job is deleted. Read `references/motion-principles.md` for the principles behind each job.

### Step 2: Set Duration, Easing, and Distance

Choose from a small scale instead of per-element values: fast (feedback, around 100-150ms), standard (transitions, around 200-300ms), slow (large surface changes, up to about 500ms). Entering elements decelerate; leaving elements accelerate; moves between two places use ease in and out. Larger distance and bigger objects get longer durations. Define these as motion tokens in `DESIGN.md` next to the other tokens. `references/motion.md` has exact defaults and anti-patterns.

### Step 3: Choreograph

When several things move at once, decide the order and stagger so the eye is led, not scattered. Keep total sequence length short, and never block input while it plays. `references/choreography.md` covers staggering, hierarchy, and shared-element transitions.

### Step 4: Specify Feedback for Every Action

Per action, record: the immediate response (within about 100ms), progress if it takes longer, and the result. Use an inline control state for small actions, a skeleton or spinner for loading with a rule for when each applies, an optimistic update where failure is rare and reversible (with the rollback shown), and a toast or inline message only when the result is not otherwise visible. Specify success and error feedback with the same care as the loading state.

### Step 5: Spec the Microinteractions

For each microinteraction use `templates/microinteraction-spec-template.md`: trigger, rules, feedback, loops and modes. `references/microinteractions.md` explains the model. Keep them few; each must pass the Step 1 test.

### Step 6: Provide the Reduced-Motion Version

Under `prefers-reduced-motion`, replace movement with opacity or an instant change, remove parallax, auto-play, and large-scale motion, and keep the meaning: a state change still has to be visible. Anything that flashes more than three times per second is removed. Verify against the floors in `references/shared/design-accessibility-floors.md`.

### Step 7: Record It

Add a `### Motion` block to `## Visual Direction` or `## Layout` in `DESIGN.md`: the motion tokens, a table of motion, job, duration, easing, and reduced-motion behavior, and the feedback table. `design-critique` checks the rendered result against it.

## Supporting References

| File | Read it when |
|---|---|
| [motion-principles.md](references/motion-principles.md) | Step 1: what motion is for and when it hurts |
| [motion.md](references/motion.md) | Step 2: durations, easing, properties to animate, and anti-patterns |
| [choreography.md](references/choreography.md) | Step 3: sequencing, stagger, and shared-element transitions |
| [microinteractions.md](references/microinteractions.md) | Step 5: the trigger, rules, feedback, loops model |
| [microinteraction-spec-template.md](templates/microinteraction-spec-template.md) | Step 5: the spec to fill in |
| [design-accessibility-floors.md](references/shared/design-accessibility-floors.md) | Step 6: motion and flashing floors |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "It adds polish" | Polish that delays the user is cost. Name the job or remove it. |
| "Slower feels smoother" | Over about 300ms most UI motion feels sluggish. |
| "Everything should ease the same" | Entering, leaving, and moving read differently. Match easing to direction. |
| "Reduced motion users can just turn it off" | They did. Your design must respect the setting. |
| "A spinner is feedback enough" | A spinner says nothing about the result. Specify success and error too. |

## Red Flags

- Animation with no stated purpose
- Durations picked per element with no scale
- Motion that blocks input or delays the next action
- Only a loading state, with no success or error feedback
- No `prefers-reduced-motion` behavior
- Animating layout properties that cause reflow, or flashing content
- Microinteractions that nobody can describe in one sentence

## Verification

After specifying motion, confirm:

- [ ] Every motion has a one-sentence job
- [ ] Durations and easings come from tokens
- [ ] Multi-element sequences have an order and a total length
- [ ] Every user action has immediate, progress, and result feedback defined
- [ ] A reduced-motion alternative preserves meaning
- [ ] Nothing flashes more than three times per second
- [ ] The motion tables are saved in `DESIGN.md`
