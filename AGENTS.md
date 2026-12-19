# Repository instructions

These instructions apply to all work in this repository.

## Purpose

Maintain a practical library of reusable Agent Skills. A skill is an executable working procedure for an AI agent, not a long essay, a role description, or a bag of generic advice.

## Before changing anything

1. Read the relevant skill and any templates it references.
2. Check existing conventions before introducing a new structure.
3. Prefer improving an existing skill over creating a near-duplicate.
4. Keep changes scoped to the user's request; do not rewrite unrelated skills.

## Skill authoring contract

Every skill lives in its own directory and has a `SKILL.md` with YAML frontmatter containing:
- `name`: lowercase kebab-case, matching the directory name.
- `description`: a concise statement of what the skill does and when an agent should use it.

The body should normally include:
1. Purpose and outcome.
2. When to use / when not to use.
3. Required inputs and how to handle missing context.
4. A numbered, actionable procedure.
5. Deliverables and expected format.
6. Quality gate / definition of done.
7. Failure modes, boundaries, and loop-back guidance.

Write instructions as observable actions. Replace vague directions ("make it good") with checks an agent can actually perform. State tool assumptions explicitly. Never claim access to tools, files, analytics, or design software that may not be available.

## Evidence and decision integrity

- Separate observed facts, user-provided facts, assumptions, and recommendations.
- Never invent user research, analytics, customer quotes, test results, product behavior, or implementation constraints.
- When evidence is missing, ask for it if it is essential; otherwise mark an assumption and explain its impact.
- Preserve important decisions and their rationale in the output.
- Do not silently change agreed scope or success criteria.

## Workflow integrity

The design workflow is `DEFINE → STRUCTURE → DESIGN → VERIFY`.
- Stages are sequential by default but may be revisited.
- Do not skip a stage merely to produce a polished-looking artifact.
- Verification findings must point to a specific requirement, state, or quality criterion.
- When a defect originates upstream, return to that stage rather than patching symptoms downstream.

## Output quality

- Be concise but complete. Prefer concrete artifacts over process narration.
- Use the supplied templates when they reduce ambiguity; omit irrelevant sections rather than inventing content.
- Identify open questions, risks, and next actions.
- Make the output useful to the next person or agent without requiring hidden conversation context.
- Use accessible language and define specialized terms when necessary.

## Repository hygiene

- Keep one skill focused on one coherent job.
- Avoid duplicating shared guidance across every skill; link to repository guidance when appropriate.
- Keep examples generic unless the user explicitly supplies a real project context.
- Update README links and templates when adding or renaming skills.
- Run `node scripts/validate-skills.mjs` before considering a change complete.
- Do not add credentials, private customer data, or sensitive personal information.


## Vendored upstream skills

The Addy Osmani engineering pack is maintained as third-party content:
- Preserve upstream attribution and the MIT license in `third_party/addyosmani/LICENSE`.
- Do not silently rewrite upstream skill instructions as if they were locally authored.
- Keep upstream skill paths and their relative support files intact.
- Make local workflow changes in separately named skills or clearly documented local overlays.
- When syncing upstream, record the source commit in `THIRD_PARTY.md`, review diffs, and run the validator.
