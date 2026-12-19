---
name: now-next-later-roadmap
description: Builds an outcome-based Now, Next, Later roadmap where horizons express confidence instead of dates, laddering from a business outcome to product outcomes to time-boxed epics, with small discovery tests to move items left and room reserved for the unplanned. Use when a dated feature roadmap keeps breaking its promises, when stakeholders need direction and confidence instead of a delivery list, or after slicing a story map into Now, Next, and Later.
license: CC-BY-NC-SA-4.0
---

# Now, Next, Later Roadmap

## Overview

A date-based feature roadmap promises certainty nobody has. A Now, Next, Later roadmap tells the truth: Now is committed (high confidence), Next is a real problem whose solution must still prove itself, and Later is a worthwhile problem not yet understood. Horizons are confidence, not calendar. The roadmap shows outcomes; features live below it in a release plan.

Adapted from Dean Peters' Product-Manager-Skills (`now-next-later-roadmap` and `roadmap-planning`), drawing on Janna Bastow's Now-Next-Later roadmap and Shape Up. Licensed CC BY-NC-SA 4.0; see `THIRD_PARTY.md`.

## When to Use

- A dated roadmap keeps slipping
- Stakeholders need direction and confidence, not just a delivery list
- After `prioritization` or a sliced `user-story-mapping`
- Planning with real uncertainty about the solution

**When NOT to use:**

- A contractual or regulatory delivery date: use a dated plan and keep it off the outcome roadmap
- No business outcome has been set yet: settle it first
- Breaking one feature into tasks: use `planning-and-task-breakdown`

## The Process

### Step 1: Name the Business Outcome

One measurable outcome the business needs ("cut first-year churn from 18% to 12%"). Every roadmap item must ladder up to it, or be labeled an orphan.

### Step 2: List the Product Outcomes

What people must do differently for the business number to move ("dispatchers recover from a sick call in ten minutes"). They are measurable, about people, and solution-neutral. Take them from `jobs-to-be-done` and the opportunities in `opportunity-solution-tree`. A product outcome that does not move the business outcome is a nice thing to do, not a roadmap item.

### Step 3: Make the Confidence Call

Place each product outcome in a horizon by confidence:

| Horizon | Confidence | Meaning | Underneath |
|---|---|---|---|
| Now | over 80% | Problem and solution are known well enough to commit | Epics to do, time-boxed |
| Next | about 50% | Problem is real, solution must still prove itself | Epics to validate plus small discovery tests |
| Later | under 30% | Worthwhile problem, solution unknown | Small discovery tests only; no epics |

An empty Later is not a gap; features in Later is a red flag.

### Step 4: Fill In the Release Plan

Below the line, write epics as hypotheses with a time box of 1, 2, or 4 weeks: "If we [build this] for [these people], we expect [product outcome] to move by [how much]." Time is fixed and scope flexes. Each epic sits under the outcome it serves. For Next and Later, write small discovery tests: the assumption, the test, and the result that would move the item left or kill it (`assumption-testing`).

### Step 5: Reserve Room

Plan outcome epics to about 50-60% of capacity. The rest is for walk-ins, orphan work, and keeping the lights on. A plan at 100% breaks the first week something arrives.

### Step 6: Share the Right Layer

Share outcomes and horizons widely (no features, no dates). Share epics with the team. Say that this is intent and direction as of today, not a promise.

### Step 7: Revisit on a Rhythm

Review on a fixed cadence. Items move left when evidence raises confidence and right or off when it falls; moving right is good news, because you learned before you built. Save under `## Roadmap` in `DISCOVERY.md`.

## Supporting References

| File | Read it when |
|---|---|
| [now-next-later-template.md](references/now-next-later-template.md) | Steps 1-5: the roadmap to fill in |
| [now-next-later-example.md](references/now-next-later-example.md) | A worked roadmap |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Now means this quarter" | That brings dates back through the side door. |
| "Put the features in the headline" | Features are outputs. Lead with outcomes. |
| "Plan to 100% so nothing is wasted" | The unplanned will arrive and break the plan. |
| "Fill up Later so it looks busy" | Later with no features is honest. |
| "The roadmap is a commitment" | It is a statement of intent as of today. |

## Red Flags

- Quarters in disguise
- Features as headlines
- Epics under Later
- No business outcome or no ladder from epics to outcomes
- Capacity planned to 100%
- Discovery with no destination: tests that name no horizon move
- A roadmap never revisited

## Verification

After building the roadmap, confirm:

- [ ] One measurable business outcome is stated
- [ ] Product outcomes ladder up to it and are solution-neutral
- [ ] Horizons are confidence levels, with no calendar dates
- [ ] Now epics are time-boxed hypotheses of 1, 2, or 4 weeks
- [ ] Next and Later have discovery tests with move or kill results
- [ ] Planned outcome work is about 50-60% of capacity
- [ ] The result is saved under `## Roadmap` in `DISCOVERY.md`
