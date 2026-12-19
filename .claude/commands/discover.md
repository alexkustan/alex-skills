---
description: Frame the problem, map opportunities, and plan the cheapest tests before specifying, and write the design brief for UI work
disable-model-invocation: true
---

Invoke the agent-skills:problem-framing skill, then the agent-skills:jobs-to-be-done, agent-skills:opportunity-solution-tree, and agent-skills:assumption-testing skills. Use agent-skills:discovery-interviews and agent-skills:research-synthesis when customer research is needed or already exists. If the work has a user interface, finish with agent-skills:design-brief (preceded by agent-skills:design-system-extraction when the product already has an interface).

`/discover` is the start of the lifecycle: /discover → /prioritize → /spec → /structure → /design → /critique → /handoff → /plan → /build. It finds the problem worth solving and the cheapest way to learn whether a solution works, before anyone writes a spec.

## Before starting

Find the starting point: a stakeholder request, a metric, a complaint, or an idea. Read SPEC.md, DISCOVERY.md, and DESIGN-BRIEF.md if they exist and continue from them instead of restarting. If the ask is underspecified (who it is for, why now), use the interview-me skill first. Tag every fact OBSERVED (seen in data or behavior), REPORTED (someone said it), or ASSUMED (nobody checked).

## Steps

1. Run problem-framing: symptoms, why it is unsolved, our own assumptions, who has it and who is left out, a solution-free restatement, and a How Might We question.
2. Evidence: if research material exists, run research-synthesis. If it does not, run discovery-interviews to write the plan and tell the user what to bring back. Never invent participants, quotes, or counts.
3. Run jobs-to-be-done for one segment: functional, social, and emotional jobs with sourced pains and gains. Give each job an ID (J1, J2).
4. Run opportunity-solution-tree: one measurable outcome, opportunities from the evidence, at least three solutions for the chosen opportunity, and the first experiment.
5. Run assumption-testing: list assumptions across desirability, usability, viability, feasibility, and ethics; rank by importance and evidence; give the top ones kill conditions and the cheapest probe.
6. UI work only: run design-brief to write DESIGN-BRIEF.md with numbered requirements (R1, R2) that cite the jobs and opportunities, and get explicit approval. Treat hedged replies as not approved.

Save everything in DISCOVERY.md at the project root (sections: Problem, Jobs, Findings, Opportunity Tree, Assumptions, Interviews). If one already exists for unrelated work, stop and ask before overwriting.

Next step: /prioritize when several options survive, otherwise /spec. For UI work, /spec and the design lane cite the R-IDs from DESIGN-BRIEF.md.
