---
name: usability-testing
description: Plans and analyzes moderated or unmoderated usability tests with real participants, covering research questions, tasks, screener, session script, success measures, severity-rated findings, and a report that feeds back into the design. Use when a design needs evidence from real users instead of a simulated review, when two design options need a decision, or when the user asks for a usability test, user testing, or participant sessions.
---

# Usability Testing

## Overview

A critique run by a designer or an agent is a simulation. It finds the problems an expert can see, and it misses the ones only a new user hits. Usability testing puts the design in front of real people doing real tasks and records where they stop, hesitate, and fail. This skill covers the plan and the analysis. Running the sessions is a human activity: the skill produces the plan, the script, and the screener, and it processes the notes and recordings the user brings back.

Do not claim test results that were not collected. If no participants were run, the output is a plan, and the critique stays labeled as simulated.

## When to Use

- A high-stakes flow needs evidence before build
- Two options need a decision with data
- `/critique` returned a disputed finding that only users can settle
- The user asks for a test plan, script, screener, or a findings report

**When NOT to use:**

- A fast expert review of a design: use `design-critique`
- Discovery interviews about needs, before there is a design: use the product discovery skills
- Analytics or A/B testing of a shipped product

## The Process

### Step 1: Define the Questions

Write three to five research questions that a test can answer ("Can a first-time user find and start a resume?"), each tied to a requirement ID or success criterion in `DESIGN-BRIEF.md`. Reject questions about opinion ("Do they like it?"). Choose the method: moderated for understanding why, unmoderated for counting, a five-user round for finding problems, more for comparing.

### Step 2: Write the Test Plan

Use `templates/usability-test-plan-template.md`. It names the goals, method, participants, prototype fidelity, tasks, metrics, schedule, and roles. Tasks are scenarios with a goal and no hints ("You want to continue yesterday's session on your phone"), never instructions that name the UI. Mark each with a success definition and a time budget. `references/usability-testing-guide.md` has the methods, sample sizes, and moderation rules.

### Step 3: Write the Screener and Recruit

Use `templates/screener-template.md`. Screen for the behavior and context of the real user, not for demographics alone, and exclude people close to the product. Say how many participants, including backups, and how they will be compensated.

### Step 4: Prepare the Session

Write the script: introduction, consent and recording, warm-up questions, the tasks in order, post-task and post-test questions, and thanks. Prepare the prototype with every state the tasks touch. Run a pilot and fix the tasks that confuse people for the wrong reasons.

### Step 5: Hand Off to the Human

Say clearly what the user must do: run the sessions, record them with consent, and bring back notes or recordings. Do not simulate participants.

### Step 6: Analyze What Comes Back

For each task record completion, errors, time, and the quotes and behavior behind them. Group observations into issues, count how many participants hit each, and rate severity by effect on the task. Separate what participants did from what they said, and what you observed from what you infer. Use `templates/findings-report-template.md`.

### Step 7: Feed Back Into the Design

Each issue gets a recommendation and the stage to return to (`/discover`, `/structure`, `/design`), as in `design-critique`. Record the report path and the verdict in `## Critique Log` in `DESIGN.md`, and mark the critique as informed by real users.

## Supporting References

| File | Read it when |
|---|---|
| [usability-testing-guide.md](references/usability-testing-guide.md) | Steps 1, 2 and 4: methods, sample size, task writing, moderation, and analysis |
| [usability-test-plan-template.md](templates/usability-test-plan-template.md) | Step 2: the plan to fill in |
| [screener-template.md](templates/screener-template.md) | Step 3: recruiting questions |
| [findings-report-template.md](templates/findings-report-template.md) | Step 6: the report to fill in |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Our critique already covers this" | A critique is a simulation by someone who knows the design. It does not replace a user. |
| "Ask them if they like it" | Opinions are not behavior. Watch them do a task. |
| "Tell them where to tap if they get stuck" | Then you tested the moderator. Let them struggle and record where. |
| "We'll test with colleagues" | They know the product. Recruit people who match the real user. |
| "Fill in plausible results so the report is complete" | Fabricated findings poison the decision. Report only what was observed. |

## Red Flags

- Research questions about taste instead of tasks
- Tasks that name the buttons to press
- Participants who do not match the target user
- Findings with no count of how many participants hit them
- Simulated participants presented as real results
- A report with no link back to requirements or to the stage that caused each problem

## Verification

After planning or analysis, confirm:

- [ ] Each research question maps to a requirement ID or success criterion
- [ ] Tasks are scenario-based, with success definitions and time budgets
- [ ] A screener and participant count are written
- [ ] The report separates observed behavior from stated opinion and counts participants per issue
- [ ] Every issue has a severity, a recommendation, and a stage to return to
- [ ] No result was invented; unrun sessions are labeled as a plan
- [ ] The outcome is recorded in `DESIGN.md`
