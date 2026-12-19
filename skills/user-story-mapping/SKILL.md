---
name: user-story-mapping
description: Builds a user story map that lays a person's journey across the top as activities, steps, and tasks, adds details and alternatives beneath, and slices the body into outcome-named releases. Use when a team needs a shared picture of the whole experience before breaking work down, when a backlog is a flat list nobody can see the shape of, or when deciding what the smallest release for an outcome is.
license: CC-BY-NC-SA-4.0
---

# User Story Mapping

## Overview

A flat backlog hides the journey. A story map arranges work along the user's path from left to right and in detail from top to bottom, so everyone can see what is missing, what depends on what, and what the smallest useful release is. Slices are named for outcomes ("what is the least we do to get this outcome for these people?"), not for sprints.

Adapted from Dean Peters' Product-Manager-Skills (`user-story-mapping`), after Jeff Patton. Licensed CC BY-NC-SA 4.0; see `THIRD_PARTY.md`.

## When to Use

- Starting a feature or product with a user-facing journey
- A backlog needs structure and release slicing
- Looking for gaps in a planned experience
- Aligning product, design, and engineering on one picture

**When NOT to use:**

- A single small change with no journey
- Detailed screen-level flows: use `user-flow-mapping`
- Breaking one story into smaller ones: use `user-story-splitting`

## The Process

### Step 1: Set Segment, Persona, and Narrative

One segment, one persona (from `jobs-to-be-done`), and the user's goal in a sentence. Decide whether you are mapping how people do it today (a Now Map, best when the problem is not yet understood) or how they could do it (a Later Map).

### Step 2: Write the Backbone of Activities

List the high-level activities the user performs, in the order they happen, each with a goal ("find a vendor", "approve the quote"). Keep to roughly five to eight. If one activity needs seven steps, it is two activities.

### Step 3: Break Activities Into Steps

One to four steps under each activity, in story order. Steps are what teams usually call epics.

### Step 4: Break Steps Into Tasks

One to four tasks under each step: what a person actually does. These become user stories. Add alternatives, errors, and edge cases below as extra rows. Capture pains and open questions from the research.

### Step 5: Slice by Outcome

Draw slice lines across the body. Name each slice for the outcome it buys ("a dispatcher can recover a sick day in ten minutes"). Place tasks in Now, Next, and Later lanes. Activities and steps stay on the backbone even when a lane has nothing under them; the empty cells show what that outcome leaves out.

### Step 6: Find Gaps and Risks

Walk the Now lane as the user. Missing steps, dead ends, and stories that depend on something in a later lane are defects in the slice. Mark assumptions for `assumption-testing`.

### Step 7: Decide the Build Approach

Choose the outcome slice first, then how to build it. A walking skeleton (the thinnest end-to-end build) is a build tactic inside a slice, not a release. Everyday maps and Now Maps with no solution yet stop at the map; do not write stories.

### Step 8: Save the Map

Save as a table or Mermaid diagram in `DISCOVERY.md` under `## Story Map`. Feed the Now lane to `/spec` and then `planning-and-task-breakdown`; split large tasks with `user-story-splitting`.

## Supporting References

| File | Read it when |
|---|---|
| [user-story-mapping-template.md](references/user-story-mapping-template.md) | Steps 1-5: the map to fill in |
| [user-story-mapping-example.md](references/user-story-mapping-example.md) | A worked map |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "We already have a backlog" | A list hides the journey and the gaps. |
| "Slice by sprint" | Slice by outcome, then plan the sprints. |
| "More detail is better" | A rock with seven stones is two rocks. Keep ranges small. |
| "The map is the plan" | The map is a shared picture. Plans come after. |
| "Skip the edge rows, we will find them in build" | Build finds them at the worst time. |

## Red Flags

- No persona or narrative
- A backbone of features instead of activities
- Slices named for dates or teams
- Activities removed from the map when empty
- A Now lane the user cannot complete end to end
- Stories written for an everyday-activity map

## Verification

After mapping, confirm:

- [ ] The segment, persona, and narrative are stated
- [ ] Activities are ordered, with small ranges of steps and tasks
- [ ] Slices are named for outcomes
- [ ] The Now lane can be walked end to end
- [ ] Gaps and dependencies across lanes were checked
- [ ] The map is saved in `DISCOVERY.md`
