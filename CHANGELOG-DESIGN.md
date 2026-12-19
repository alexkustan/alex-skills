# Design extension changelog

What this library adds to, and changes in, the upstream [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) base (synced at upstream 0.6.20). Keep this file current so upstream merges stay easy: anything listed under "Edited upstream files" is where a merge conflict can occur.

## Added (no upstream equivalent)

- **Skills (12):** `ux-discovery`, `design-brief`, `design-system-extraction`, `user-flow-mapping`, `information-architecture`, `interaction-states`, `visual-direction`, `design-tokens`, `responsive-layout`, `content-and-microcopy`, `design-critique`, `design-handoff`
- **Commands (4, on all three surfaces):** `/discover`, `/structure`, `/design`, `/critique`
- **Persona:** `agents/design-reviewer.md`
- **References:** `references/ux-heuristics-checklist.md`, `references/state-coverage-checklist.md`, `references/visual-quality-checklist.md`
- **Script:** `skills/design-tokens/scripts/contrast-check.sh`
- **Evals:** 12 case files in `evals/cases/` and fixtures in `evals/fixtures/<skill>/`
- **Artifacts:** `DESIGN-BRIEF.md` and `DESIGN.md` at the project root (design counterparts of `SPEC.md`)

## Edited upstream files

| File | Change |
|---|---|
| `skills/using-agent-skills/SKILL.md` | Design branch in the routing flowchart, design step in the lifecycle, 12 rows in the quick-reference table |
| `skills/frontend-ui-engineering/SKILL.md` | One paragraph: `DESIGN.md` is the source of truth for tokens and components when it exists |
| `.claude/commands/plan.md`, `.gemini/commands/planning.toml`, `commands/planning.toml` | Plan reads `DESIGN.md` criteria and build order for UI work |
| `.claude/commands/build.md`, `.gemini/commands/build.toml`, `commands/build.toml` | UI tasks must use `DESIGN.md` tokens and components |
| `evals/cases/performance-optimization.json` | One positive prompt reworded so routing stays first-rank with 12 more skills in the catalog |
| `plugin.json`, `.codex-plugin/plugin.json`, `.claude-plugin/*.json`, `.agents/plugins/marketplace.json` | Repository and author point to this library; version 0.7.0; design keywords |
| `README.md` | Retitled, design workflow section, skill, persona, and reference tables, credits |

## Phase 1: vendored design references

53 reference and template files from MIT-licensed design skill packs now sit under the design skills' `references/` and `templates/` folders, each with a provenance header. Three shared catalogs (`references/anti-defaults.md`, `references/ai-design-tells.md`, `references/design-accessibility-floors.md`) are synced into the skills that link them. Each design SKILL.md has a "Supporting References" table saying when to read each file. Sources, commits, and licenses: [THIRD_PARTY.md](THIRD_PARTY.md).

## Phase 2: design additions

- **6 new skills**, each with vendored references and templates: `ui-deslop` (scanner and measured tells), `form-design`, `usability-testing`, `motion-and-feedback`, `data-display`, `component-spec`.
- **/critique split:** `/critique` now only verifies and ends in PASS or RETURN. New `/handoff` (component-spec, then design-handoff) runs only after PASS.
- **New command:** `/deslop` runs `ui-deslop` on UI code at any time.
- **Light mode** added to `/structure`, `/design`, and `/critique` for small changes.
- `/design` also invokes `form-design`, `data-display`, and `motion-and-feedback` when the design has forms, data views, or motion; `/critique` offers `usability-testing` when real users are available.
- Evals for all six skills with fixtures. The old design `/discover` and `ux-discovery` remain until the product discovery lane replaces them in Phase 3.
- `evals/cases/frontend-ui-engineering.json`: one positive prompt reworded ("reusable React components") so routing stays top 3 with the new skills in the catalog.

## Phase 3: product lane

- **10 product skills** adapted from Dean Peters' Product-Manager-Skills (CC BY-NC-SA 4.0): `problem-framing`, `jobs-to-be-done`, `opportunity-solution-tree`, `assumption-testing`, `discovery-interviews`, `research-synthesis`, `prioritization`, `user-story-mapping`, `user-story-splitting`, `now-next-later-roadmap`. Rewritten to this library's format, with templates and examples vendored under each skill's `references/`. Source mapping: `third_party/deanpeters-Product-Manager-Skills/NOTICE.md`.
- **Commands:** `/discover` is now product discovery (writes `DISCOVERY.md`; for UI work it ends by running `design-brief`). New `/prioritize` and `/roadmap`.
- **Removed:** the `ux-discovery` skill, its eval case and fixtures. Its OBSERVED, REPORTED, ASSUMED evidence tagging now lives in `problem-framing`, and `design-brief` reads `DISCOVERY.md`.
- **Edited upstream commands:** `/spec` cites `DISCOVERY.md` and `DESIGN-BRIEF.md` IDs instead of restating them; `/plan` splits oversized stories with `user-story-splitting`.
- **License:** the repository is now mixed-license (MIT plus CC BY-NC-SA 4.0 for the product skills); see README.
- Version 0.8.0.
