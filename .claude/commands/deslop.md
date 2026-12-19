---
description: Scan UI code for generic AI-generated design tells and remove them without inventing content
disable-model-invocation: true
---

Invoke the agent-skills:ui-deslop skill.

`/deslop` finds and removes the measured tells of generic AI-generated design from UI code. It works from a scanner and the project's own rules, not from taste, and it does not invent a new visual identity.

## Before starting

Identify the target: files, a directory, or the page the user names. Read DESIGN.md, DESIGN-BRIEF.md, and any brand guide first, because a written project rule outranks a generic tell. If the user only asked to check or review, report and change nothing.

## Steps

1. Run ui-deslop: scan the target with the bundled scanner (or the tells reference by hand when no shell is available), then read each finding.
2. Fix every blocking finding structurally: remove the pattern instead of restyling it. Never write replacement quotes, numbers, prices, or logos; unverified content stays and is listed in the report.
3. Decide each review finding by the hint printed for it and by the project's rules. Re-scan until no blocking finding is left, three passes at most.
4. Render the page at phone and desktop width when a browser is available, and compare it against the visual-quality-checklist reference.

Report what was removed by code, what was waived and under which rule, and which items remain unverified. Run /critique afterwards if the change was large.

