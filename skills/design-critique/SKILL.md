---
name: design-critique
description: Evaluates a rendered design against its brief, flows, and state matrix through screenshots at several widths, task walkthroughs, heuristic and visual-quality checks, and an accessibility pass, producing severity-ranked, evidence-backed issues and a pass or return decision. Use when a design needs review before handoff, after /design produces a prototype, or when an interface feels wrong and the reasons are unclear.
---

# Design Critique

## Overview

A design that was only read is a design that was not verified. Critique renders the interface, walks real tasks through it, and inspects what is actually on screen: the spacing that is off by 3px, the empty state that was never drawn, the primary action that disappeared at 360px. Every issue is tied to evidence and to the earlier stage that caused it, so fixes go to the right place.

This skill is the core of `/critique`. For cheap, obvious generic-look problems in code, run `ui-deslop` first. When real users are available and the decision matters, `usability-testing` replaces the simulation with evidence. It takes a design from "drawn" to "verified", and it is honest about what a simulated review cannot establish.

## When to Use

- After `/design`, before handoff
- Reviewing an existing screen or prototype that "feels off"
- Checking an implementation against its design intent
- Comparing two design options against the brief

**When NOT to use:**

- Nothing renders and no design artifact exists: finish `/design` first
- Code-level correctness review of a diff: use `code-review-and-quality`
- A dedicated WCAG audit on its own: use `accessibility-engineering`

## The Process

### Step 1: Gather Intent and Render the Design

Read `DESIGN-BRIEF.md` (requirements, success criteria, principles) and `DESIGN.md` (flows, state matrix, direction, tokens, layout, content). The critique measures the design against *those*, not against personal taste.

Then render it. Serve the prototype or app, and capture screenshots of every screen at roughly 360, 768, and 1280px wide, and at 200% zoom for the key screens. Capture **every state in the state matrix**, forcing states with test data, query parameters, mocks, or by editing the data. If the Chrome DevTools tooling from `browser-testing-with-devtools` is available, use it; otherwise use a headless browser the project has. Save screenshots with paths you can cite.

If the design cannot be rendered (a static image, a text spec only), say so, and limit conclusions to what can be seen.

### Step 2: Walk the Tasks

For each flow in `DESIGN.md`, perform it step by step as the primary user would, in the rendered design, on the narrowest width first. At each step, answer the four cognitive walkthrough questions in `references/shared/ux-heuristics-checklist.md`. Record: the click or step count compared with the target, each hesitation or wrong path a user could take, and every place a state from the matrix is missing in practice.

Try the failure paths too: submit an invalid form, interrupt midway, go back, reload.

### Step 3: Run the Heuristic Pass

Go through the ten heuristics in `references/shared/ux-heuristics-checklist.md` against the rendered screens. Answer yes, no, or "cannot tell from here". A "cannot tell" becomes a recorded gap in evidence, not a pass.

### Step 4: Run the Visual Pass

Use `references/shared/visual-quality-checklist.md` on the screenshots and the live page:

- Squint test on each key screen
- Spacing and type against the tokens: check computed styles for off-scale values
- Alignment, density, hierarchy, and contrast
- The "Generic Output Patterns" list: is anything there that nobody decided?
- Consistency with the existing system, if any

Measure instead of judging where you can: read computed font sizes and spacing, and use the contrast script from `design-tokens` for any pair that looks borderline.

### Step 5: Run the Accessibility Pass

Run the audit from the `accessibility-engineering` skill on the rendered design: automated checks, then keyboard-only operation of every flow, visible focus, reflow at 320px, reduced motion, and the live-region and focus behavior specified in the state matrix. Automated checks are a smoke test only. Anything that depends on what a screen reader announces is marked as manual and not reported as verified unless it was tested.

### Step 6: Triage Every Finding

Record each issue in a table:

| ID | Severity | Where (screen, state, width) | Evidence | Requirement or principle violated | Suggested fix | Loop back to |
|---|---|---|---|---|---|---|

Severity is by effect on the user's task: **Blocker** (task cannot be completed or data is lost), **Major** (task completes with significant difficulty), **Minor**, **Polish**. The scale is defined in `references/shared/ux-heuristics-checklist.md`.

The **Loop back to** column is the stage that caused the issue, not the stage that is easiest to patch:

| Root cause | Return to |
|---|---|
| Wrong problem, requirement, or success measure | `/discover` |
| Missing step, dead end, unclear navigation, missing state | `/structure` |
| Hierarchy, spacing, color, type, layout, copy | `/design` |

Every finding must cite evidence you observed: a screenshot path, a measured value, a step in the walkthrough. If you did not see it, it is a hypothesis, labeled as one.

### Step 7: Decide and Report

- **PASS:** no open Blockers or Majors, and every Minor has an owner or a decision to accept.
- **RETURN:** any open Blocker or Major. Name the stage to return to.
- Limit critique rounds. After two rounds on the same issues without progress, stop and bring the disagreement to the user instead of looping.

State clearly what this review was and was not: a simulated walkthrough and inspection by the reviewer, not a usability test with real users. If real users are available, propose a short moderated test: five participants from the primary user group, one task per flow, and measure task success, time on task, and errors against the success criteria. Append the report to `## Critique Log` in `DESIGN.md` with the date, the screens and states covered, and the findings table.

## Supporting References

Method depth, templates, and rendered-probe recipes.

| File | Read it when |
|---|---|
| [critique.md](references/critique.md) | Steps 1-7: severity tiers, the false-positive filter, evidence rules for rendered review, and the Before/After/Why output contract |
| [heuristics-and-laws.md](references/heuristics-and-laws.md) | Step 3: the ten heuristics expanded with examples, plus the UX laws |
| [interaction-design-principles.md](references/interaction-design-principles.md) | Step 3 and 4: evaluating behavior quality beyond individual patterns |
| [visual-design-principles.md](references/visual-design-principles.md) | Step 4: hierarchy, contrast, spacing, and typography judged by principle instead of taste |
| [design-patterns-catalog.md](references/design-patterns-catalog.md) | A finding involves a pattern choice: when to use it, when not to, and common misapplications |
| [design-critique-template.md](templates/design-critique-template.md) | Step 7: the report template |
| [heuristic-evaluation-template.md](templates/heuristic-evaluation-template.md) | A scored heuristic evaluation is requested |
| [axe-scan.md](references/probes/axe-scan.md) | Step 5: automated accessibility scan per theme (more probes in references/probes/: focus-walk, target-size, viewport-stress, layout-shift, theme-locale-matrix, web-vitals, console-network, failure-injection) |
| [visual-quality-checklist.md](references/shared/visual-quality-checklist.md) | Step 4: the checklist for visual passes |
| [anti-defaults.md](references/shared/anti-defaults.md) | Step 4: the generic-pattern catalog, when a finding may be an unchosen default |
| [design-accessibility-floors.md](references/shared/design-accessibility-floors.md) | Step 5: the numeric accessibility floors every P0 check uses |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "It looks good to me" | Your impression is not evidence. Walk the tasks, measure the render, and cite the brief. |
| "I read the CSS, so I know how it looks" | Code does not show overlap, clipping, or hierarchy. Render it. |
| "We only need to check the main screen" | Defects collect in the states and widths nobody opened. Capture the matrix. |
| "I'll fix issues as I spot them" | Unrecorded fixes hide root causes. Triage first, then fix at the stage that caused each one. |
| "This is a matter of taste" | Taste is the reason to have a brief. If it contradicts no requirement or principle, it is polish, not a defect. |
| "A simulated walkthrough is as good as a usability test" | It finds likely problems. It cannot show how real users behave. Say which you did. |
| "Automated a11y passed, so it's accessible" | Automated tools find a fraction of issues. Keyboard and screen-reader behavior still need checking. |

## Red Flags

- A critique with no screenshots or measurements
- Only the happy-path screen at one width was inspected
- Findings with no evidence, no severity, or no stage to return to
- Fixes applied in `/design` for problems that came from a wrong flow
- "Looks fine" for states that were never rendered
- A pass declared with open Blockers or Majors
- Taste opinions logged as Majors with no requirement behind them
- The report claims user validation after a simulated walkthrough

## Verification

After the critique, confirm:

- [ ] Screenshots exist for each screen at three widths and for every state in the matrix, or the gap is stated
- [ ] Each flow was walked step by step, including a failure path
- [ ] The heuristic, visual, and accessibility passes were all run, and "cannot tell" items are recorded
- [ ] Spacing, type, and color were checked against tokens using computed values, and borderline contrast was computed
- [ ] Every finding has severity, evidence, the requirement or principle violated, a fix, and a stage to return to
- [ ] The decision is PASS or RETURN, matching the open Blockers and Majors
- [ ] The report states it was not a usability test with real users, unless one was run
- [ ] The report is appended to `## Critique Log` in `DESIGN.md`
