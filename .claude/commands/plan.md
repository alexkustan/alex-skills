---
description: Break work into small verifiable tasks with acceptance criteria and dependency ordering
disable-model-invocation: true
---

Invoke the agent-skills:planning-and-task-breakdown skill.

If a story or task is too large to finish in one iteration, split it vertically with the agent-skills:user-story-splitting skill before planning it.

Read the existing spec (SPEC.md or equivalent) and the relevant codebase sections. If the work has a user interface and DESIGN.md exists, read its Design Acceptance Criteria and Handoff build order too: UI tasks must cite the DESIGN.md criteria they satisfy, and shared tokens and components come before the screens that use them. If a user-facing feature has no DESIGN.md, say so and suggest /discover, /structure, /design, and /critique before planning it. Then:

1. Enter plan mode — read only, no code changes
2. Identify the dependency graph between components
3. Slice work vertically (one complete path per task, not horizontal layers)
4. Write tasks with acceptance criteria and verification steps
5. Add checkpoints between phases
6. Present the plan for human review

Save the plan to tasks/plan.md and the task list to tasks/todo.md. If the project's agent rules or the user designate an issue tracker, create one tracker item per task and keep the plan's Task List section as an ordered index of tracker item IDs or links.

If tasks/plan.md or tasks/todo.md already exists with unchecked tasks for different work, stop and ask before writing — never silently overwrite an incomplete plan.
