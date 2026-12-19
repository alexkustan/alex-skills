---
description: Decide the visual direction, tokens, layouts, and copy, and render a prototype to review
disable-model-invocation: true
---

Invoke the agent-skills:visual-direction skill, then the agent-skills:design-tokens skill, the agent-skills:responsive-layout skill, and the agent-skills:content-and-microcopy skill. When the design has forms, data displays, or motion, also invoke the agent-skills:form-design, agent-skills:data-display, and agent-skills:motion-and-feedback skills. Follow the agent-skills:frontend-ui-engineering skill and the agent-skills:accessibility-engineering skill guidance when rendering the prototype.

`/design` produces the visual design: a recorded direction, concrete tokens, layouts at each width, real copy, and a renderable prototype for /critique to inspect. It is not the production implementation; that is /build.

## Before starting

Require DESIGN.md with a `## Structure` section and an approved DESIGN-BRIEF.md. If either is missing, stop and tell the user to run /discover and /structure first. In an existing product, read the Adopt, Extend, or Deviate decisions in the brief and follow them.

## Light mode

For a small change (one component, one screen, a copy or spacing fix) in a product that already has DESIGN.md, do not rebuild the artifacts. Read the existing direction, tokens, and layout, reuse them, and only specify what the change adds: the affected tokens, one layout, and the changed copy. Skip visual-direction unless the change breaks the recorded direction. Say at the start that you are in light mode and what you are skipping. If the change adds a flow, a screen, or a new component family, switch to the full process.

## Steps

1. Run visual-direction: collect specific references, propose three directions that differ on named axes (or one direction that extends the existing system), and **wait for the user to choose**. Screen the result against the generic output patterns in the visual-quality-checklist reference.
2. Run design-tokens: three-tier tokens mapped to the project's real styling mechanism, with contrast ratios computed using the skill's script.
3. Run responsive-layout: breakpoints, grid, wireframes at each width, reflow rules, touch and zoom rules.
4. Run content-and-microcopy: voice, glossary, and real copy for every element in every state, tested against long and expanded strings.
   Where the design has them, also run form-design (fields, validation, submit and recovery), data-display (tables, charts, dashboards), and motion-and-feedback (transitions, loading and success feedback, reduced motion). Skip any that do not apply.
5. Screen the result with ui-deslop's tells reference so nothing generic was left in by default.
6. Render a prototype of the key screens in all states in the state matrix: use the project's own stack and components when it has them, otherwise a standalone page under design/prototype/. Use real or realistic content, never lorem ipsum. Make sure it can be served and screenshotted.

Save `## Visual Direction`, `## Tokens`, `## Layout`, and `## Content` in DESIGN.md, and record the prototype path. Present the result and ask the user to review it before moving on.

Next step: /critique.
