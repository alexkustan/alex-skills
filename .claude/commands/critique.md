---
description: Critique the rendered design against the brief, then hand off to engineering with acceptance criteria
disable-model-invocation: true
---

Invoke the agent-skills:design-critique skill. If the verdict is PASS, then invoke the agent-skills:design-handoff skill.

`/critique` verifies a design by rendering and inspecting it, not by reading it, and then converts the verified design into a contract for implementation. Use it after /design, and again after /build to check the implemented interface against the design.

## Before starting

Require DESIGN-BRIEF.md and DESIGN.md with visual direction, tokens, and layout. Find the thing to render: the prototype recorded in DESIGN.md, a URL or path the user gives, or the implemented app. If nothing can be rendered, say so and limit conclusions to what you can see.

## Steps

1. Run design-critique: capture screenshots at about 360, 768, and 1280px and 200% zoom, including every state in the state matrix; walk each flow, including failure paths; run the heuristic, visual, and accessibility passes; triage each finding with severity, evidence, the violated requirement or principle, a fix, and the stage to return to.
2. Optionally spawn the `design-reviewer` subagent for an independent pass in a fresh context. Pass it the artifact paths, the screenshots, and the URL.
3. Decide: PASS has no open Blockers or Majors. RETURN names /discover, /structure, or /design for each root cause. Stop after two rounds on the same issues and bring the disagreement to the user.
4. On PASS, run design-handoff: testable Design Acceptance Criteria tied to requirement IDs, a mapping from design to components and tokens, assets, copy, interactions, accepted issues, and a recommended build order of vertical slices.

Append the report to `## Critique Log` and save the criteria under `## Design Acceptance Criteria` and `## Handoff` in DESIGN.md. Say plainly that the critique was a simulated review, not a usability test with real users, unless one was run.

Next step: /plan, then /build.
