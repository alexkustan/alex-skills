# Contributing

This is a personal working library. Optimize for repeatability, clarity, and real-world usefulness rather than volume.

## Add a skill when

- The task recurs or has enough complexity to benefit from a repeatable procedure.
- The procedure has a clear trigger, input, output, and quality bar.
- It is meaningfully different from existing skills.

Do not create a skill for a one-off prompt, a generic principle, or a task already covered by an existing skill.

## Create or update

1. Search the repository for related guidance.
2. Create `skills/<skill-name>/SKILL.md` using lowercase kebab-case.
3. Add valid YAML frontmatter with `name` and `description`.
4. Explain when to use the skill and when not to use it.
5. List required inputs. Explain how to proceed when optional context is missing and when to stop for clarification.
6. Write a numbered procedure with concrete actions and decision points.
7. Define the deliverable and a testable quality gate.
8. Add a template only if it makes the work materially more consistent.
9. Link the skill from the README and any relevant index.
10. Run `node scripts/validate-skills.mjs`.

## Writing standard

- Address the agent directly ("Inspect...", "Record...", "Compare...").
- Use specific verbs and observable checks.
- Distinguish mandatory steps from optional techniques.
- Explain why a step matters only when that explanation changes execution.
- Avoid tool-specific assumptions unless the skill is explicitly tool-specific.
- Include fallback behavior when a tool or source is unavailable.
- Keep the skill focused. Split it only when distinct triggers and outputs justify separate skills.
- Do not copy entire shared policies into every skill.

## Review checklist

- [ ] The skill has a clear, narrow trigger.
- [ ] Inputs and missing-information behavior are explicit.
- [ ] The procedure can be followed without guessing.
- [ ] Outputs are defined and useful downstream.
- [ ] The quality gate is testable.
- [ ] Failure modes and loop-back paths are covered.
- [ ] No fabricated evidence or unsupported tool assumptions.
- [ ] README and templates are updated where needed.
- [ ] The validator passes.

## Change philosophy

Prefer small, understandable improvements. When a real use of a skill reveals friction, update the procedure with the observed failure and a concrete improvement. Avoid adding rules based only on hypothetical edge cases.
