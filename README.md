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
├── templates/
│   ├── design-brief.md
│   ├── ux-specification.md
│   ├── ui-specification.md
│   └── verification-report.md
├── scripts/
│   └── validate-skills.mjs
└── .github/workflows/
    └── validate.yml
```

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
