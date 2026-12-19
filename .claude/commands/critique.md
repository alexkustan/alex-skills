---
description: Critique the rendered design against the brief and decide PASS or RETURN
disable-model-invocation: true
---

Invoke the agent-skills:design-critique skill.

`/critique` verifies a design by rendering and inspecting it, not by reading it. Use it after /design, and again after /build to check the implemented interface against the design. It ends in a PASS or RETURN decision; on PASS, run /handoff.

## Before starting

Require DESIGN-BRIEF.md and DESIGN.md with visual direction, tokens, and layout. Find the thing to render: the prototype recorded in DESIGN.md, a URL or path the user gives, or the implemented app. If nothing can be rendered, say so and limit conclusions to what you can see.

## Light mode

For a small change (one component, one screen, a copy or spacing fix) in a product that already has DESIGN.md, do not rebuild the artifacts. Render only the changed screens and their states, run the heuristic, visual, and accessibility passes on those, and note which screens were not reviewed. Say at the start that you are in light mode and what you are skipping. If the change adds a flow, a screen, or a new component family, switch to the full process.

## Steps

1. Run design-critique: capture screenshots at about 360, 768, and 1280px and 200% zoom, including every state in the state matrix; walk each flow, including failure paths; run the heuristic, visual, and accessibility passes; triage each finding with severity, evidence, the violated requirement or principle, a fix, and the stage to return to.
2. Optionally spawn the `design-reviewer` subagent for an independent pass in a fresh context. Pass it the artifact paths, the screenshots, and the URL.
3. When real users are available and the decision is high-stakes, offer usability-testing: a plan, a screener, and a findings report from real sessions. Otherwise say plainly that the critique is a simulated review.
4. Decide: PASS has no open Blockers or Majors. RETURN names /discover, /structure, or /design for each root cause. Stop after two rounds on the same issues and bring the disagreement to the user.

Append the report to `## Critique Log` in DESIGN.md.

Next step: /handoff on PASS, otherwise the stage named in the RETURN decision.

