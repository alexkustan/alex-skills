# Alex Skills

A personal, evolving library of repeatable workflows for AI agents. The goal is not to collect prompt snippets; it is to encode reliable ways of working that produce inspectable outputs, preserve context, and improve through use.

## Design workflow

The core product-design workflow is:

`DEFINE → STRUCTURE → DESIGN → VERIFY`

| Stage | Purpose | Primary output |
|---|---|---|
| [Define](skills/design-define/SKILL.md) | Understand the user, problem, evidence, constraints, and desired outcome. | Design brief and success criteria |
| [Structure](skills/design-structure/SKILL.md) | Turn the brief into journeys, information architecture, screen inventory, and behavior. | UX specification |
| [Design](skills/design-design/SKILL.md) | Translate structure into a coherent, accessible interface and detailed states. | UI specification or implemented design |
| [Verify](skills/design-verify/SKILL.md) | Inspect the result against the brief, behavior, accessibility, and visual quality. | Verification report and prioritized fixes |

The workflow is iterative, not a waterfall. Verification can send work back to any earlier stage when the underlying decisions are wrong.

## Repository map

```text
.
├── AGENTS.md
├── README.md
├── CONTRIBUTING.md
├── skills/
│   ├── design-define/SKILL.md
│   ├── design-structure/SKILL.md
│   ├── design-design/SKILL.md
│   └── design-verify/SKILL.md
├── agents/                 # Addy Osmani specialist agent definitions\n├── references/             # Shared upstream checklists and guidance\n├── third_party/addyosmani/ # Upstream license and provenance\n├── templates/
│   ├── design-brief.md
│   ├── ux-specification.md
│   ├── ui-specification.md
│   └── verification-report.md
├── scripts/
│   └── validate-skills.mjs
└── .github/workflows/
    └── validate.yml
```

## Engineering skills by Addy Osmani

This repository also vendors the complete 26-skill engineering pack from [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills), including its supporting reference files, specialist agent definitions, scripts, and upstream MIT license.

These are kept alongside the original design workflow rather than merged into it. Use the upstream skills for software-engineering work such as requirements, planning, implementation, testing, code review, security, performance, observability, and shipping.

Start with [using-agent-skills](skills/using-agent-skills/SKILL.md) to route a task to the appropriate workflow.

### Included skills

| Area | Skill |
|---|---|
| Discovery | [interview-me](skills/interview-me/SKILL.md), [idea-refine](skills/idea-refine/SKILL.md) |
| Specification | [spec-driven-development](skills/spec-driven-development/SKILL.md), [constraint-driven-development](skills/constraint-driven-development/SKILL.md), [source-driven-development](skills/source-driven-development/SKILL.md) |
| Planning | [planning-and-task-breakdown](skills/planning-and-task-breakdown/SKILL.md) |
| Implementation | [incremental-implementation](skills/incremental-implementation/SKILL.md), [test-driven-development](skills/test-driven-development/SKILL.md), [frontend-ui-engineering](skills/frontend-ui-engineering/SKILL.md), [api-and-interface-design](skills/api-and-interface-design/SKILL.md) |
| Debugging and context | [debugging-and-error-recovery](skills/debugging-and-error-recovery/SKILL.md), [context-engineering](skills/context-engineering/SKILL.md), [doubt-driven-development](skills/doubt-driven-development/SKILL.md) |
| Quality and review | [code-review-and-quality](skills/code-review-and-quality/SKILL.md), [code-simplification](skills/code-simplification/SKILL.md), [accessibility-engineering](skills/accessibility-engineering/SKILL.md), [security-and-hardening](skills/security-and-hardening/SKILL.md), [performance-optimization](skills/performance-optimization/SKILL.md), [browser-testing-with-devtools](skills/browser-testing-with-devtools/SKILL.md) |
| Operations | [observability-and-instrumentation](skills/observability-and-instrumentation/SKILL.md), [ci-cd-and-automation](skills/ci-cd-and-automation/SKILL.md), [git-workflow-and-versioning](skills/git-workflow-and-versioning/SKILL.md), [deprecation-and-migration](skills/deprecation-and-migration/SKILL.md), [documentation-and-adrs](skills/documentation-and-adrs/SKILL.md), [shipping-and-launch](skills/shipping-and-launch/SKILL.md) |
| Skill routing | [using-agent-skills](skills/using-agent-skills/SKILL.md) |

See [THIRD_PARTY.md](THIRD_PARTY.md) for attribution, provenance, and license details.

## Using a skill

1. Identify the stage that matches the work. Start at Define when the problem or evidence is unclear.
2. Open the corresponding `SKILL.md` and follow its inputs, procedure, deliverables, and quality gate.
3. Use the matching template when it helps. Do not fill templates mechanically when a short, structured answer is enough.
4. Carry outputs forward. Later stages should not silently rewrite earlier decisions.
5. Verify the result. If it fails, fix the root cause at the earliest affected stage.

Skills are written for an agent working with a human. The agent should inspect the available repository, product, design files, analytics, and browser tools when accessible. It must state what it could not inspect and never invent evidence or claim a tool action succeeded when it did not.

## Principles

- **Problem before pixels.** Tie design decisions to a user problem, evidence, or an explicit assumption.
- **Structure before styling.** Establish journeys, hierarchy, content, and behavior before polishing visuals.
- **States are part of the design.** Include loading, empty, error, success, disabled, permission, and responsive states when relevant.
- **Make decisions traceable.** Preserve the link from user need to requirement to design choice to verification.
- **Use the real context.** Respect the existing product, design system, technical constraints, and brand unless a change is intentional.
- **Verify rendered output.** A spec or component preview is not proof that the actual experience works.
- **Proportional process.** Scale research and documentation to risk, complexity, and uncertainty.
- **Honest uncertainty.** Label assumptions, unknowns, and confidence. Do not manufacture research or metrics.

## Quality and maintenance

Run the local validator:

```bash
node scripts/validate-skills.mjs
```

The same check runs in GitHub Actions on pushes and pull requests. See [CONTRIBUTING.md](CONTRIBUTING.md) for the authoring standard.

## Scope

This repository currently focuses on product and interface design workflows. Add new domains as independently useful skills with clear triggers and boundaries; avoid turning this into a generic collection of vague "be better" instructions.
