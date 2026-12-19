---
name: user-flow-mapping
description: Maps the end-to-end paths users take to complete each primary task, including entry points, decisions, error and exit paths, and interrupted or returning sessions, traced to numbered requirements. Use when turning requirements into flows, when a task feels too long or has dead ends, or before deciding screens and navigation.
---

# User Flow Mapping

## Overview

A flow is the sequence of decisions and responses between a user's intent and their outcome. Mapping flows before drawing screens exposes the problems that are expensive to fix later: a step that exists only because of an implementation detail, a path with no way back, a first-run experience nobody designed.

Flows are the first part of `/structure`. They feed `information-architecture` (which screens exist) and `interaction-states` (what each step looks like when things go wrong).

## When to Use

- After `DESIGN-BRIEF.md` is approved
- Designing any task with more than one step or decision
- A flow is reported as long, confusing, or abandoned
- Adding a feature that connects to existing paths

**When NOT to use:**

- A single-screen change with no navigation or branching
- Backend-only work

## The Process

### Step 1: List the Tasks From the Brief

For each Must requirement (R-IDs) in `DESIGN-BRIEF.md`, write the user task as a verb phrase: "Resume an unfinished session", "Invite a teammate", "Pay an invoice". One flow per task. Rank tasks by frequency times importance, so the most valuable flow is mapped first and most carefully.

### Step 2: Define the Frame of Each Flow

For every flow, record before drawing:

- **Trigger:** what makes the user start (a notification, a need, a prior step)
- **Entry points:** every place the flow can begin (not only the home screen)
- **Preconditions:** what must be true (signed in, has data, has permission)
- **Success end state:** what "done" looks like to the user
- **Failure end states:** how and where the flow can stop short

### Step 3: Draw the Happy Path as Steps

Write each step as: *user action → system response*. Every step is one decision or action by the user and one visible response.

Then count: how many steps, and how many decisions. Compare to the success criteria in the brief (for example, "time to first value"). Remove or merge any step whose only purpose is internal (loading a prerequisite, confirming something the user already confirmed). If the count is more than the target, the flow is the problem, not the screens.

### Step 4: Add the Branches Real Users Take

For each step, ask what else can happen, and add paths for:

- **Errors:** invalid input, failed request, permission denied, conflict
- **Alternatives:** a different but valid way to reach the same outcome
- **Interruption:** the user leaves mid-flow (closes the tab, switches device, loses connection). What is saved, and how do they resume?
- **Return:** the same user a day later, in the middle of the task, or having finished it
- **First run:** the user who has never done this, with no data and no context
- **Exit:** every point where the user can reasonably cancel, and what happens to their input

A flow with only a happy path is not a flow, it is a demo.

### Step 5: Diagram It in Text

Use a Mermaid diagram so it lives in the repository and can be reviewed in a diff:

```mermaid
flowchart TD
    A[Home: sees today's plan] -->|taps Start| B{Unfinished session?}
    B -->|Yes| C[Resume prompt]
    B -->|No| D[Pick topic]
    C -->|Resume| E[Question screen]
    C -->|Start new| D
    D --> E
    E -->|Answers| F[Feedback]
    F -->|Next| E
    F -->|Last question| G[Session summary]
    E -->|Leaves| H[Progress saved]
    H --> A
```

Label decision points as diamonds, and label edges with the user's action. Keep one diagram per flow; split anything that does not fit on a screen.

### Step 6: Review the Flow

Check each flow against:

- **Dead ends:** every screen has a forward and a back path
- **Loops without an exit:** any retry or repeat has a way out
- **Orphans:** every screen is reachable from at least one entry point
- **Shortcuts:** frequent users can skip steps a first-time user needs
- **Coverage:** every Must requirement appears in at least one flow, and every step traces to a requirement. Steps with no requirement are candidates for removal.

Cite requirement IDs on the steps they serve. Put results in the `### Flows` part of `## Structure` in `DESIGN.md`, with the diagram, the step list, branch notes, and a step count against the success criterion.

## Supporting References

Notation and deeper journey methods.

| File | Read it when |
|---|---|
| [journeys.md](references/journeys.md) | Steps 2-4: breadboards, task flows, and the edge cases every flow must name (entry, error, interruption, deceptive-pattern check) |
| [flow-diagramming-visual-vocabulary.md](references/flow-diagramming-visual-vocabulary.md) | You need a standard notation for pages, decisions, and flows beyond Mermaid defaults |
| [customer-journey-maps.md](references/customer-journey-maps.md) | The task spans several touchpoints or sessions and you need emotions and pain points per stage |
| [service-blueprints.md](references/service-blueprints.md) | The flow depends on backstage processes or other people (support, fulfillment, handoffs) the user never sees |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "The happy path is the flow" | Real users spend much of their time on errors, interruptions, and returns. Designing only the happy path ships the rest by accident. |
| "We can figure out screens first and the flow will follow" | Screens drawn first lock in step count and structure. Flows first lets you remove steps before they cost anything. |
| "First-run is onboarding's job" | A first-run user hits every flow with no data. If the flow has not been designed for them, onboarding patches it. |
| "More steps are clearer" | Steps add decisions. Count them and compare with the success criterion. |
| "Interruptions are an edge case" | Mobile and multitasking users are interrupted constantly. Saved progress is a core path. |
| "The diagram is overkill for a small flow" | A five-line diagram takes minutes and finds the dead end before a screen does. |

## Red Flags

- Flows with a happy path and no error, exit, or return branches
- Steps whose only reason is "the backend needs it"
- A flow with no entry point other than the home screen
- No step count compared with a success criterion
- Steps that trace to no requirement
- Loops with no exit, or screens with no way back
- The flow was never reviewed for first-run users

## Verification

After mapping, confirm:

- [ ] Every Must requirement maps to at least one flow
- [ ] Each flow lists trigger, entry points, preconditions, and success and failure end states
- [ ] Each flow has a diagram and a step list, with the step and decision count recorded
- [ ] Error, alternative, interruption, return, first-run, and exit branches are present or marked not applicable with a reason
- [ ] No dead ends, orphan screens, or loops without an exit
- [ ] Every step cites a requirement ID, or is flagged for removal
- [ ] The flows are saved in `DESIGN.md` under `## Structure`
