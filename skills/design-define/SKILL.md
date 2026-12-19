---
name: design-define
description: Establish what problem a product or feature should solve, for whom, why it matters, and how success will be recognized. Use before designing a new experience or when the problem, audience, evidence, or scope is unclear.
---

# Define

## Purpose

Turn a request or opportunity into a shared, evidence-aware design brief. The output should make clear which user problem matters, what outcome is desired, what is known, and what remains uncertain.

This is the first stage of the design workflow:

`DEFINE → STRUCTURE → DESIGN → VERIFY`

## Use this skill when

- Starting a new product, feature, flow, or significant redesign.
- A request describes a solution ("add a dashboard") but not the user problem.
- Stakeholders disagree about the audience, priority, or intended outcome.
- Existing evidence suggests the original problem framing may be wrong.
- A later stage reveals that the design is solving the wrong problem.

Do not run a full discovery exercise for a tiny, low-risk UI adjustment with an already agreed problem and acceptance criteria. Use a proportionate brief instead.

## Inputs

Gather what is available:

- Product and business context.
- User groups and relevant jobs-to-be-done.
- The request, observed friction, or opportunity.
- Research, support feedback, analytics, usability findings, and existing product behavior.
- Business goals, constraints, dependencies, and non-goals.
- Existing design system and technical constraints, if known.

Do not assume these inputs exist. Record unavailable evidence as unknown.

## Procedure

### 1. Understand the request

1. Restate the request in plain language.
2. Separate the requested solution from the underlying problem.
3. Identify who raised it and whose experience is affected.
4. Ask what decision this work needs to enable.
5. Clarify scope, urgency, and constraints.

If the request is ambiguous in a way that changes the solution, ask the smallest number of high-value questions. Do not block on details that can safely remain assumptions.

### 2. Identify users and context

1. Define the primary user segment by relevant behavior, need, or context—not unsupported demographic stereotypes.
2. Identify secondary users and stakeholders only when they affect the experience.
3. Describe the situation in which the problem occurs.
4. Record the user's goal, current behavior, workaround, and friction.
5. Note accessibility, device, language, environment, or expertise needs when relevant.

### 3. Establish evidence

Classify each important statement as one of:

- **Observed:** directly supported by supplied research, product behavior, analytics, or source material.
- **Reported:** stated by a user, customer, or stakeholder.
- **Inferred:** a reasoned interpretation of evidence.
- **Assumption:** plausible but not yet validated.
- **Unknown:** information needed but unavailable.

For each evidence item, record its source and date where possible. Do not fabricate sample sizes, quotes, metrics, or research. If evidence is weak, state how that uncertainty affects the recommendation.

### 4. Frame the problem

Write a problem statement using this structure:

> [User/context] needs to [goal], but [barrier/friction], which leads to [consequence].

Then define:

- The user need.
- The underlying cause, if supported.
- The cost of leaving the problem unresolved.
- Why this is worth solving now.
- What is explicitly outside scope.

Avoid embedding a proposed UI solution in the problem statement.

### 5. Define outcomes and constraints

1. Identify the desired user outcome.
2. Identify the business or product outcome that should follow.
3. Choose measurable indicators where possible.
4. Define a baseline, target, measurement window, and segment only when data is available or the team can establish them.
5. Add guardrail metrics to detect harmful trade-offs.
6. Record platform, technical, legal, content, time, and operational constraints.
7. Separate hard constraints from preferences.

Do not invent numeric targets. If no baseline exists, recommend how to establish one.

### 6. Generate and compare solution directions

Only after the problem is clear:

1. Generate a small set of meaningfully different solution directions.
2. Explain how each addresses the identified cause.
3. Compare expected user value, effort, risk, confidence, and reversibility.
4. Recommend a direction and explain the trade-off.
5. Keep alternative directions visible when uncertainty is material.

Do not confuse a feature list with a solution strategy.

### 7. Prepare the brief

Use `templates/design-brief.md` when useful. Include:

- Context and trigger.
- Primary user and situation.
- Problem statement and user need.
- Evidence with confidence labels.
- Desired outcomes and measurement.
- Scope and non-goals.
- Constraints and dependencies.
- Recommended direction and rationale.
- Assumptions, open questions, and risks.
- Decision owner / approval status, if known.

## Deliverable

A concise design brief that another designer, product manager, or agent can use to create the experience without reconstructing the original discussion.

For small work, the brief may be a short structured note. For high-risk or ambiguous work, include a fuller evidence trail.

## Quality gate

Do not move to Structure until:

- The primary user and context are clear enough to design for.
- The problem is distinct from the proposed solution.
- Important claims are traceable to evidence or marked as assumptions.
- The desired user outcome is explicit.
- Scope, constraints, and non-goals are visible.
- Success can be evaluated, even if measurement needs to be established.

If the gate fails, ask for missing critical context or record a bounded assumption with its risk. Do not disguise uncertainty as certainty.

## Loop-back rules

- If Structure reveals conflicting user goals, revisit the problem and audience.
- If Design exposes an unworkable constraint, revisit scope or solution direction.
- If Verify shows the design solves the wrong problem, return here—not just to visual polish.
