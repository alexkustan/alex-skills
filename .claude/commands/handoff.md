---
description: Turn a design that passed critique into acceptance criteria, a component spec, and a build order for engineering
disable-model-invocation: true
---

Invoke the agent-skills:component-spec skill, then the agent-skills:design-handoff skill.

`/handoff` converts a design that already passed critique into a contract for implementation, so engineers build what was verified instead of guessing.

## Before starting

Require DESIGN.md with a `## Critique Log` whose latest verdict is PASS. If the latest verdict is RETURN or there is none, stop and tell the user to run /critique first. Do not write a handoff for an unverified design.

## Steps

1. Run component-spec for every new or changed component: purpose, anatomy, variants, props, states, tokens used, accessibility, content rules, and do and don't. Reused components are listed with the file path only.
2. Run design-handoff: testable Design Acceptance Criteria tied to requirement IDs, a mapping from design to components and tokens, assets, copy, interactions, accepted open issues with owners, and a recommended build order of vertical slices.
3. Check every criterion is a pass or fail statement a developer or test could verify. Rewrite vague ones ("looks polished") or remove them.

Save the criteria under `## Design Acceptance Criteria` and the rest under `## Handoff` in DESIGN.md. Ask before adding a link from the spec to DESIGN.md; do not rewrite the spec.

Next step: /plan, then /build. After /build, run /critique again on the implemented interface and check it against the acceptance criteria.

