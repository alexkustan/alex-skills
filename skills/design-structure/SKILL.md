---
name: design-structure
description: Convert an agreed design brief into user journeys, information architecture, screen inventory, content hierarchy, and interaction behavior. Use after Define and before detailed UI design.
---

# Structure

## Purpose

Translate the problem and outcomes from Define into a coherent experience model. Decide what users need to do, what information they need, where it belongs, and how the interface behaves before focusing on visual styling.

Workflow position:

`DEFINE → STRUCTURE → DESIGN → VERIFY`

## Use this skill when

- A problem brief is ready and the experience needs to be mapped.
- A feature spans multiple screens, steps, roles, or states.
- Navigation, content hierarchy, or user journeys are unclear.
- A redesign changes the way users move through a product.
- Design verification reveals missing flows or confusing information architecture.

For a tiny change inside an established pattern, document only the affected flow and states.

## Inputs

- Approved or provisional design brief.
- Existing product, navigation, screens, and design patterns.
- User roles, permissions, and relevant journeys.
- Content, data, and domain rules.
- Platform, responsive, technical, and accessibility constraints.
- Existing analytics or support evidence about the flow.

If the Define brief is missing, create a lightweight one or ask for it when the problem itself is unclear. Do not invent business rules.

## Procedure

### 1. Review the brief and current experience

1. Extract the primary user goal, success criteria, constraints, and non-goals.
2. Inspect the current product or supplied screenshots/specifications when available.
3. Identify existing patterns worth preserving.
4. Note friction, duplicated concepts, missing information, and inconsistencies.
5. Distinguish current behavior from desired behavior.

### 2. Map the journey

For the primary scenario:

1. Define the entry point and user's intent.
2. List the steps needed to reach the goal.
3. At each step, record the user's question, action, required information, and system response.
4. Identify decisions, branches, interruptions, and recovery paths.
5. Mark moments of uncertainty, risk, or high cognitive load.
6. Include the end state and what happens next.

Add secondary journeys only when they materially affect scope, permissions, or architecture.

### 3. Design the information architecture

1. Group information by user mental model and task—not internal team structure.
2. Define page, section, and navigation hierarchy.
3. Give destinations clear, user-centered labels.
4. Identify relationships between entities and content.
5. Avoid unnecessary nesting and duplicate destinations.
6. Check whether users can predict where an item belongs and how to return.

For an existing product, prefer consistency unless the current structure is a demonstrated source of friction.

### 4. Create the screen and component inventory

For each screen or meaningful surface, record:

- Screen ID and name.
- User goal.
- Entry and exit conditions.
- Primary and secondary actions.
- Information displayed and its source.
- Components or patterns needed.
- Permissions and role differences.
- Responsive considerations.
- States and edge cases.

Do not create screens just to mirror backend entities. Organize around user tasks.

### 5. Specify interaction behavior

For each meaningful control or interaction, define:

- Trigger (click, submit, selection, navigation, keyboard, etc.).
- Preconditions and validation.
- Immediate feedback.
- Resulting state or destination.
- Failure and recovery behavior.
- Persistence and reversibility.
- Keyboard and assistive-technology behavior where relevant.

Make primary actions obvious. Avoid ambiguous labels and controls whose outcomes are surprising.

### 6. Enumerate states

Consider the states relevant to the feature:

- Initial / default.
- Loading / pending.
- Empty / first use.
- Populated / normal.
- Success / completed.
- Validation error.
- System or network error.
- Disabled / unavailable.
- Permission denied / restricted.
- Partial completion.
- Offline or interrupted, if applicable.

Not every screen needs every state. Include states that can realistically occur and explain when they appear.

### 7. Check content and data requirements

1. List the information users need to make decisions.
2. Define labels, helper text, units, formats, and content hierarchy.
3. Identify required, optional, missing, stale, and invalid data.
4. Define validation and domain rules from authoritative product requirements.
5. Flag unresolved copy, legal, localization, or data questions.
6. Avoid placeholder copy that hides a real content requirement.

### 8. Validate the structure before visual design

Walk through the primary journey using the proposed screens and states:

- Can the user identify where to start?
- Is each step necessary?
- Is the next action clear?
- Is required information available at the right moment?
- Can users recover from mistakes?
- Are permission and edge cases covered?
- Does the flow support the Define success criteria?

Use `templates/ux-specification.md` to capture the result.

## Deliverable

A UX specification containing:

1. Summary and traceability to the design brief.
2. Primary journey and relevant alternate journeys.
3. Information architecture / navigation map.
4. Screen inventory.
5. Interaction and behavior specifications.
6. State matrix.
7. Content and data requirements.
8. Open questions, assumptions, and unresolved decisions.

A simple flow may use a compact diagram or table instead of a lengthy document.

## Quality gate

Move to Design only when:

- The primary journey is understandable end to end.
- Every in-scope screen has a user goal and clear place in the flow.
- Navigation and content hierarchy support user tasks.
- Important controls have defined outcomes.
- Relevant empty, loading, error, success, and permission states are considered.
- Requirements and unresolved assumptions are distinguishable.
- The structure still addresses the Define brief.

## Loop-back rules

- If the user goal or problem is unclear, return to Define.
- If a screen is unnecessary or the journey is fragmented, revise the structure before styling.
- If a technical or policy constraint changes the flow, record it and revisit the affected journey.
- Verification findings about missing paths or misunderstood information belong here.
