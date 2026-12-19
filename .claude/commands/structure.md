---
description: Map flows, information architecture, and every screen state before visual design begins
disable-model-invocation: true
---

Invoke the agent-skills:user-flow-mapping skill, then the agent-skills:information-architecture skill, then the agent-skills:interaction-states skill.

`/structure` turns the approved brief into the structure of the experience: what users do, where it lives, and what each screen looks like in every state. It does not choose colors, type, or layout styling; that is /design.

## Before starting

Require an approved DESIGN-BRIEF.md (`Status: approved`). If it is missing or still a draft, stop and tell the user to run /discover first. Do not invent requirements.

## Light mode

For a small change (one component, one screen, a copy or spacing fix) in a product that already has DESIGN.md, do not rebuild the artifacts. Read the existing `## Structure`, update only the affected flow, screen, and state rows, and skip the full information-architecture pass unless navigation or naming changes. Say at the start that you are in light mode and what you are skipping. If the change adds a flow, a screen, or a new component family, switch to the full process.

## Steps

1. Run user-flow-mapping: one flow per Must requirement, with entry points, happy path, errors, interruptions, returns, first run, and exits, as Mermaid diagrams with step counts compared to the success criteria.
2. Run information-architecture: glossary in the users' vocabulary, grouping, navigation model with a reason, screen inventory with purpose, primary action, and ordered content priority, and a findability walkthrough for the top tasks.
3. Run interaction-states: a state matrix for every screen and data-driven region (empty, loading, error, partial, success, disabled, offline, data extremes), control states, feedback timing, and assistive technology announcements.
4. Review the structure against the heuristics in the ux-heuristics-checklist reference. Fix dead ends and unexplained states before moving on.

Save everything under `## Structure` in DESIGN.md at the project root (create the file if needed). Present the structure and get the user's approval before finishing.

Next step: /design.
