---
description: Discover the user problem and write an approved design brief before any screens are drawn
disable-model-invocation: true
---

Invoke the agent-skills:ux-discovery skill, then the agent-skills:design-brief skill. If the product already has a user interface, run the agent-skills:design-system-extraction skill first.

`/discover` is the start of the design workflow: /discover → /structure → /design → /critique. It sits after /spec and before /plan, and it applies to work with a user interface. Skip the design workflow for backend-only work.

## Before starting

Find the objective. Read SPEC.md if it exists (project root, or docs/SPEC.md). If there is no spec, work from the user's request and say so; recommend /spec first when the request is large or unclear, but do not block on it. If the user's ask is underspecified (who it is for, why now), use the interview-me skill before discovering.

## Steps

1. Run ux-discovery: name the primary user and context, inventory evidence tagged OBSERVED, REPORTED, or ASSUMED, frame the job to be done and the current alternative, scan 3-5 comparable products, rank pain points, and list unknowns with the cheapest way to learn each. Ask the user the questions only they can answer.
2. Existing interface? Run design-system-extraction: sources of truth, real usage counts, rendered screens, component inventory, inconsistencies, and an Adopt, Extend, or Deviate decision per area.
3. Run design-brief: write DESIGN-BRIEF.md with numbered requirements, measurable success criteria, testable design principles, constraints, and explicit out-of-scope items.
4. Present the brief and get explicit approval before finishing. Treat hedged replies as not approved.

Save the brief as DESIGN-BRIEF.md in the project root. If one already exists for the same work, update it; if it describes unrelated work, stop and ask before overwriting.

Next step: /structure.
