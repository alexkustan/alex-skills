# Third-Party Material

This library vendors reference files from other open-source design skill packs. Each vendored file carries a header comment naming its source, commit, and license, and is copied unmodified apart from that line (one exception: `skills/responsive-layout/references/make-responsive.md` had two dead relative links reduced to plain text, noted in its header). Full license texts are in `third_party/<owner>-<repo>/LICENSE`. The per-file table is `third_party/provenance.tsv`.

Engineering skills come from [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) (MIT).

| Source | Commit | License | Files vendored |
|---|---|---|---|
| [cuellarfr/design-skills](https://github.com/cuellarfr/design-skills) | `7e25e66` | MIT | 23 |
| [gabros20/design-skill](https://github.com/gabros20/design-skill) | `1567f1c` | MIT | 17 |
| [mblode/agent-skills](https://github.com/mblode/agent-skills) | `f95cf3b` | MIT | 12 |
| [claudiusararu/unslop-ui-skill](https://github.com/claudiusararu/unslop-ui-skill) | `f954aaf` | MIT | 1 |

## Files by source

### cuellarfr/design-skills (MIT)

| Source path | Used in |
|---|---|
| `skills/ux-strategy/references/outcomes-and-opportunities.md` | `skills/design-brief/references/outcomes-and-opportunities.md` |
| `skills/ux-strategy/references/value-proposition.md` | `skills/design-brief/references/value-proposition.md` |
| `skills/ux-strategy/references/metrics-and-measurement.md` | `skills/design-brief/references/metrics-and-measurement.md` |
| `skills/journey-mapping/references/flow-diagramming-visual-vocabulary.md` | `skills/user-flow-mapping/references/flow-diagramming-visual-vocabulary.md` |
| `skills/journey-mapping/references/customer-journey-maps.md` | `skills/user-flow-mapping/references/customer-journey-maps.md` |
| `skills/journey-mapping/references/service-blueprints.md` | `skills/user-flow-mapping/references/service-blueprints.md` |
| `skills/interaction-design/references/state-and-transitions.md` | `skills/interaction-states/references/state-and-transitions.md` |
| `skills/interaction-design/references/error-prevention.md` | `skills/interaction-states/references/error-prevention.md` |
| `skills/design-systems/references/design-tokens.md` | `skills/design-tokens/references/design-tokens.md` |
| `skills/ux-writing/references/patterns-detailed.md` | `skills/content-and-microcopy/references/patterns-detailed.md` |
| `skills/ux-writing/references/content-usability-checklist.md` | `skills/content-and-microcopy/references/content-usability-checklist.md` |
| `skills/ux-writing/references/voice-chart-template.md` | `skills/content-and-microcopy/references/voice-chart-template.md` |
| `skills/ux-writing/references/accessibility-guidelines.md` | `skills/content-and-microcopy/references/writing-accessibility-guidelines.md` |
| `skills/design-critique/references/heuristics-and-laws.md` | `skills/design-critique/references/heuristics-and-laws.md` |
| `skills/design-critique/references/interaction-design-principles.md` | `skills/design-critique/references/interaction-design-principles.md` |
| `skills/design-critique/references/visual-design-principles.md` | `skills/design-critique/references/visual-design-principles.md` |
| `skills/design-critique/references/design-patterns-catalog.md` | `skills/design-critique/references/design-patterns-catalog.md` |
| `skills/design-critique/templates/design-critique-template.md` | `skills/design-critique/templates/design-critique-template.md` |
| `skills/design-critique/templates/heuristic-evaluation-template.md` | `skills/design-critique/templates/heuristic-evaluation-template.md` |
| `skills/design-ops/references/handoff-process.md` | `skills/design-handoff/references/handoff-process.md` |
| `skills/design-ops/references/design-qa.md` | `skills/design-handoff/references/design-qa.md` |
| `skills/design-ops/references/documentation-standards.md` | `skills/design-handoff/references/documentation-standards.md` |
| `skills/design-ops/templates/handoff-checklist-template.md` | `skills/design-handoff/templates/handoff-checklist-template.md` |

### gabros20/design-skill (MIT)

| Source path | Used in |
|---|---|
| `skills/design/references/intake.md` | `skills/design-brief/references/intake.md` |
| `skills/design/references/design-systems.md` | `skills/design-system-extraction/references/design-systems.md` |
| `skills/design/references/journeys.md` | `skills/user-flow-mapping/references/journeys.md` |
| `skills/design/references/information-architecture.md` | `skills/information-architecture/references/information-architecture.md` |
| `skills/design/references/interaction.md` | `skills/interaction-states/references/interaction.md` |
| `skills/design/references/visual-direction.md` | `skills/visual-direction/references/visual-direction.md` |
| `skills/design/references/conventions.md` | `skills/visual-direction/references/conventions.md` |
| `skills/design/references/anti-defaults.md` | `references/anti-defaults.md` |
| `skills/design/references/accessibility.md` | `references/design-accessibility-floors.md` |
| `skills/design/references/color.md` | `skills/design-tokens/references/color.md` |
| `skills/design/references/typography.md` | `skills/design-tokens/references/typography.md` |
| `skills/design/references/layout-composition.md` | `skills/responsive-layout/references/layout-composition.md` |
| `skills/design/references/surface-webapp.md` | `skills/responsive-layout/references/surface-webapp.md` |
| `skills/design/references/surface-website.md` | `skills/responsive-layout/references/surface-website.md` |
| `skills/design/references/content.md` | `skills/content-and-microcopy/references/content.md` |
| `skills/design/references/critique.md` | `skills/design-critique/references/critique.md` |
| `skills/design/references/handoff.md` | `skills/design-handoff/references/handoff.md` |

### mblode/agent-skills (MIT)

| Source path | Used in |
|---|---|
| `skills/ui-design/references/design-system-extract.md` | `skills/design-system-extraction/references/design-system-extract.md` |
| `skills/ui-design/references/states-coverage.md` | `skills/interaction-states/references/states-coverage.md` |
| `skills/ui-design/make-responsive.md` | `skills/responsive-layout/references/make-responsive.md` |
| `skills/ui-verification/probes/axe-scan.md` | `skills/design-critique/references/probes/axe-scan.md` |
| `skills/ui-verification/probes/console-network.md` | `skills/design-critique/references/probes/console-network.md` |
| `skills/ui-verification/probes/failure-injection.md` | `skills/design-critique/references/probes/failure-injection.md` |
| `skills/ui-verification/probes/focus-walk.md` | `skills/design-critique/references/probes/focus-walk.md` |
| `skills/ui-verification/probes/layout-shift.md` | `skills/design-critique/references/probes/layout-shift.md` |
| `skills/ui-verification/probes/target-size.md` | `skills/design-critique/references/probes/target-size.md` |
| `skills/ui-verification/probes/theme-locale-matrix.md` | `skills/design-critique/references/probes/theme-locale-matrix.md` |
| `skills/ui-verification/probes/viewport-stress.md` | `skills/design-critique/references/probes/viewport-stress.md` |
| `skills/ui-verification/probes/web-vitals.md` | `skills/design-critique/references/probes/web-vitals.md` |

### claudiusararu/unslop-ui-skill (MIT)

| Source path | Used in |
|---|---|
| `TELLS.md` | `references/ai-design-tells.md` |
