---
description: Turn ranked outcomes into a confidence-based Now, Next, Later roadmap with a release plan and story map
disable-model-invocation: true
---

Invoke the agent-skills:now-next-later-roadmap skill. Use agent-skills:user-story-mapping to shape the Now outcomes, and agent-skills:user-story-splitting for any story too large to finish in one iteration.

`/roadmap` is optional. It turns ranked outcomes into a confidence-based Now, Next, Later roadmap, with the release plan underneath. It does not replace /spec for building any one item.

## Before starting

Read DISCOVERY.md for the business outcome, jobs, opportunities, and priorities. Without a measurable business outcome, stop and settle that first. Do not turn the roadmap into dates.

## Steps

1. Run now-next-later-roadmap: business outcome, product outcomes that ladder up to it, horizons by confidence (Now above 80%, Next about 50%, Later below 30%), time-boxed epics for Now and small discovery tests for Next and Later.
2. Reserve room: plan outcome work to about 50-60% of capacity.
3. For the Now outcomes, run user-story-mapping to see the journey and slice it by outcome. Split oversized stories with user-story-splitting.
4. Share outcomes and horizons widely; keep epics and features in the release plan.

Save under `## Roadmap` and `## Story Map` in DISCOVERY.md. Revisit on a fixed rhythm and move items left or right as evidence changes.

Next step: /spec for each Now epic.
