# UX Heuristics Checklist

Quick reference for evaluating the usability of a design. Use during `/structure` to catch problems before they are drawn, and during `/critique` (`design-critique`) to evaluate a rendered interface. Each item is a question that can be answered yes, no, or "cannot tell from here". A "cannot tell" is a finding about missing evidence, not a pass.

## Table of Contents

- [How to Use](#how-to-use)
- [The Ten Heuristics](#the-ten-heuristics)
- [Cognitive Walkthrough Questions](#cognitive-walkthrough-questions)
- [Severity Scale](#severity-scale)
- [Common Anti-Patterns](#common-anti-patterns)

## How to Use

1. Evaluate against a specific user task, not the screen in the abstract. "Can a first-time user find where to start a study session?" beats "Is navigation clear?".
2. Record every failure with evidence: the screen, the step, and what you saw.
3. Rate each finding with the severity scale below before proposing a fix.
4. A simulated walkthrough finds likely problems. It does not replace watching real users. Say which one you did.

## The Ten Heuristics

These are Jakob Nielsen's ten usability heuristics, phrased as checkable questions.

### 1. Visibility of system status
- [ ] Does every action produce visible feedback within about 100 ms?
- [ ] Is progress shown for operations longer than about one second?
- [ ] Can the user always tell where they are (current page, step, selection)?
- [ ] Is the result of an action confirmed (saved, sent, deleted) in a way the user will notice?

### 2. Match between system and the real world
- [ ] Do labels use the words users use, not internal or technical terms?
- [ ] Do icons have an established meaning, or a visible text label next to them?
- [ ] Does information appear in the order users expect (chronological, by priority, by their own workflow)?

### 3. User control and freedom
- [ ] Is there a clear way out of every state (cancel, back, close, undo)?
- [ ] Are destructive actions undoable, rather than guarded only by a confirmation dialog?
- [ ] Can a user leave a multi-step flow and return without losing work?

### 4. Consistency and standards
- [ ] Does the same action look and behave the same everywhere?
- [ ] Does the same word always mean the same thing?
- [ ] Do platform and web conventions hold (links look like links, primary action placement, form patterns)?

### 5. Error prevention
- [ ] Are impossible or invalid choices disabled or removed instead of reported after the fact?
- [ ] Do inputs constrain format (date pickers, steppers, masked fields) where free text invites errors?
- [ ] Are risky actions separated from frequent ones, with the cost stated before commitment?

### 6. Recognition rather than recall
- [ ] Are options visible instead of remembered (menus, suggestions, recent items)?
- [ ] Does context carry across steps, so the user does not re-enter or recall earlier input?
- [ ] Are instructions visible where they are needed, not on a previous screen?

### 7. Flexibility and efficiency of use
- [ ] Do frequent users have shortcuts (keyboard, bulk actions, saved defaults) that do not burden new users?
- [ ] Are sensible defaults pre-filled?
- [ ] Can common tasks be completed without visiting more screens than necessary?

### 8. Aesthetic and minimalist design
- [ ] Does every element on screen support the primary task or a stated requirement?
- [ ] Is there a single clear primary action per view?
- [ ] Does visual weight match importance (the most important thing is the most prominent)?

### 9. Help users recognize, diagnose, and recover from errors
- [ ] Do error messages say what happened, why, and what to do next, in plain language?
- [ ] Is the error shown next to the thing that caused it?
- [ ] Is the user's input preserved after an error?

### 10. Help and documentation
- [ ] Can the task be completed without documentation?
- [ ] Where help exists, is it searchable, task-oriented, and reachable from the point of need?
- [ ] Do empty states and first-run screens teach the next step?

## Cognitive Walkthrough Questions

For each step in a task flow, ask the four questions. A "no" to any is a finding.

1. Will the user try to achieve the right effect at this step?
2. Will the user notice that the correct action is available?
3. Will the user connect the action with the effect they want?
4. After the action, will the user see that progress was made?

## Severity Scale

| Severity | Definition | Action |
|---|---|---|
| **Blocker** | A user cannot complete a primary task, or data is lost | Fix before handoff |
| **Major** | A primary task is completed with significant difficulty, error, or confusion | Fix before handoff |
| **Minor** | A secondary task is affected, or a primary task has small friction | Fix or schedule with an owner |
| **Polish** | Cosmetic, no effect on task success | Fix if cheap |

Rate by effect on the user's task, not by how easy the fix is.

## Common Anti-Patterns

- The primary action is styled the same as secondary actions.
- A modal opens another modal.
- Required information is only revealed after the user submits.
- The same destination is reachable under two different names.
- Error text blames the user ("Invalid input") or shows a system code.
- Important actions are hidden behind icons with no label or tooltip.
- A long form has no progress indication and no way to save a draft.
- Empty and zero-result states show a blank area.
- Success is indicated only by color or only by a toast that disappears before it is read.
