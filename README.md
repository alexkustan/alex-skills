# Alex Skills

**Production-grade engineering and product-design skills for AI coding agents.**

> A personal skill library, maintained by [@alexkustan](https://github.com/alexkustan). The engineering skills are [Addy Osmani's agent-skills](https://github.com/addyosmani/agent-skills) (MIT), kept 1:1 so they can be diffed and updated from upstream. A product lane (`/discover`, `/prioritize`, `/roadmap`) is adapted from [Dean Peters' Product-Manager-Skills](https://github.com/deanpeters/Product-Manager-Skills) (CC BY-NC-SA 4.0), and the design workflow (`/structure`, `/design`, `/critique`, `/handoff`) is built in the same style with vendored MIT references. See [Credits and Upstream](#credits-and-upstream) and [License](#license). See [Credits and Upstream](#credits-and-upstream).

Skills encode the workflows, quality gates, and best practices that senior engineers use when building software. These ones are packaged so AI agents follow them consistently across every phase of development.

<a href="https://trendshift.io/repositories/25200" target="_blank"><img src="https://trendshift.io/api/badge/repositories/25200" alt="addyosmani%2Fagent-skills | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>

![Addy's Agent Skills](https://addyosmani.com/assets/images/addys-agent-skills.jpg)

```
  DEFINE          PLAN           BUILD          VERIFY         REVIEW          SHIP
 ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐
 │ Idea │ ───▶ │ Spec │ ───▶ │ Code │ ───▶ │ Test │ ───▶ │  QA  │ ───▶ │  Go  │
 │Refine│      │  PRD │      │ Impl │      │Debug │      │ Gate │      │ Live │
 └──────┘      └──────┘      └──────┘      └──────┘      └──────┘      └──────┘
  /spec          /plan          /build        /test         /review       /ship
```

For anything with a user interface, a design lane runs between `/spec` and `/plan`:

```
  DISCOVER        STRUCTURE        DESIGN          CRITIQUE         HANDOFF
 ┌────────┐      ┌─────────┐     ┌────────┐      ┌────────┐      ┌─────────┐
 │ Users  │ ───▶ │ Flows   │ ──▶ │ Look & │ ───▶ │ Verify │ ───▶ │ Criteria│ ──▶ /plan
 │ Brief  │      │ IA      │     │ feel   │      │ Render │      │ Specs   │
 │        │      │ States  │     │ Tokens │      │        │      │         │
 └────────┘      └─────────┘     └────────┘      └────────┘      └─────────┘
  /discover      /structure       /design         /critique        /handoff

  /deslop: scan UI code for generic AI-design tells, any time
```

---

## Commands

10 slash commands that map to the development lifecycle. Each one activates the right skills automatically.

| What you're doing | Command | Key principle |
|-------------------|---------|---------------|
| Define what to build | `/spec` | Spec before code |
| Plan how to build it | `/plan` | Small, atomic tasks |
| Build incrementally | `/build` | One slice at a time |
| Prove it works | `/test` | Tests are proof |
| Set the quality bar | `/constraints` | Decide it once, enforce it everywhere |
| Review before merge | `/review` | Improve code health |
| Audit web performance | `/webperf` | Measure before you optimize |
| Audit accessibility | `/a11y` | Automation is a smoke test; manual verification completes the audit |
| Simplify the code | `/code-simplify` | Clarity over cleverness |
| Ship to production | `/ship` | Faster is safer |

In Claude Code these install as plugin commands. Where a built-in command has the same name, as `/review` does, use the namespaced form: `/agent-skills:review`.

Want fewer manual steps once the spec exists? **`/build auto`** generates the plan and implements every task in a single approved pass — you approve the plan once, then it runs autonomously. It removes the human stepping *between* tasks, not the verification: every task is still test-driven and committed individually, and it pauses on failures or risky steps.

Skills also activate automatically based on what you're doing — designing an API triggers `api-and-interface-design`, building UI triggers `frontend-ui-engineering`, and so on.

---

## Product Lane

3 commands cover what comes before a spec: finding the problem worth solving, choosing what to do first, and sequencing it. The skills are adapted from Dean Peters' Product-Manager-Skills and trimmed to this library's format.

| What you're doing | Command | Skills it activates | Writes |
|-------------------|---------|---------------------|--------|
| Frame the problem, map opportunities, test assumptions | `/discover` | `problem-framing`, `jobs-to-be-done`, `opportunity-solution-tree`, `assumption-testing`, with `discovery-interviews` and `research-synthesis` for evidence; `design-brief` for UI work | `DISCOVERY.md`, `DESIGN-BRIEF.md` |
| Rank competing options | `/prioritize` | `prioritization` | `DISCOVERY.md` → Priorities |
| Sequence outcomes by confidence (optional) | `/roadmap` | `now-next-later-roadmap`, `user-story-mapping`, `user-story-splitting` | `DISCOVERY.md` → Roadmap, Story Map |

Order: `/discover` → `/prioritize` → `/spec` → (UI work) `/structure` → `/design` → `/critique` → `/handoff` → `/plan` → `/build`. `/spec` cites the job IDs and requirement IDs from `DISCOVERY.md` and `DESIGN-BRIEF.md` instead of restating them, and `/plan` splits oversized stories with `user-story-splitting`.

---

## Design Workflow

6 slash commands extend the lifecycle for UI work. Same model as the engineering commands: each command activates several skills in order, reads the artifact the previous one wrote, and refuses to run without it.

| What you're doing | Command | Skills it activates | Writes |
|-------------------|---------|---------------------|--------|
| Write the design brief (last step of `/discover` for UI work) | `/discover` | `design-system-extraction` (existing UI), `design-brief` | `DESIGN-BRIEF.md` |
| Plan the experience | `/structure` | `user-flow-mapping`, `information-architecture`, `interaction-states` | `DESIGN.md` → Structure |
| Decide how it looks and reads | `/design` | `visual-direction`, `design-tokens`, `responsive-layout`, `content-and-microcopy` | `DESIGN.md` → Direction, Tokens, Layout, Content, plus a rendered prototype |
| Verify it | `/critique` | `design-critique`, optionally `usability-testing` (and the `design-reviewer` persona) | `DESIGN.md` → Critique Log |
| Hand it to engineering (only after PASS) | `/handoff` | `component-spec`, `design-handoff` | `DESIGN.md` → Acceptance Criteria, Handoff |
| Remove generic AI-design tells | `/deslop` | `ui-deslop` | Cleaned UI code and a scan report |

How it fits with the engineering lane:

- `/spec` says what to build. `/discover` says for whom, why, and how success is measured.
- `DESIGN.md` is to the interface what `SPEC.md` is to the code. `/plan` reads its build order and acceptance criteria, and `/build` implements UI tasks against its tokens and components.
- `/critique` also works after `/build`: point it at the running app to check the implementation against the design.
- A failed critique names the stage to return to (`/discover`, `/structure`, or `/design`), so problems are fixed where they started.
- Skip the lane for backend-only work.

`/design` also pulls in `form-design`, `data-display`, and `motion-and-feedback` when the design has forms, data views, or motion. `/structure`, `/design`, and `/critique` have a light mode for small changes: only the affected parts are redone.

Three rules hold across all the commands: every design decision traces to a numbered requirement, every screen accounts for its states and not just the happy path, and nothing is "verified" until the rendered result has been inspected.

---

## Quick Start

**Fastest path — any agent, one command.** The open [skills CLI](https://github.com/vercel-labs/skills) installs into 70+ agents (Claude Code, Cursor, Codex, Copilot, Cline, and more):

```bash
npx skills add alexkustan/alex-skills            # install all 38 skills
npx skills add alexkustan/alex-skills --list     # browse before installing
```

Or grab individual skills:

```bash
npx skills add alexkustan/alex-skills --skill code-review-and-quality   # five-axis review before merge
npx skills add alexkustan/alex-skills --skill interview-me              # requirements interrogation, one question at a time
npx skills add alexkustan/alex-skills --skill test-driven-development   # red-green-refactor, enforced
```

Prefer a native integration? Pick your tool below.

<details>
<summary><b>Claude Code (recommended)</b></summary>

**Marketplace install:**

```
/plugin marketplace add addyosmani/agent-skills
/plugin install agent-skills@addy-agent-skills
```

> **SSH errors?** The marketplace clones repos via SSH. If you don't have SSH keys set up on GitHub, either [add your SSH key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/adding-a-new-ssh-key-to-your-github-account) or use the full HTTPS URL to force HTTPS cloning during the marketplace-add step:
> ```bash
> /plugin marketplace add https://github.com/addyosmani/agent-skills.git
> /plugin install agent-skills@addy-agent-skills
> ```
>
> If `/plugin install` still fails with `git@github.com: Permission denied (publickey)` on Windows or macOS, the recommended workaround is to configure Git once to rewrite GitHub SSH URLs to HTTPS for subprocess clones:
> ```bash
> git config --global url."https://github.com/".insteadOf git@github.com:
> ```

**Local / development:**

```bash
git clone https://github.com/addyosmani/agent-skills.git
claude --plugin-dir /path/to/agent-skills
```

</details>

<details>
<summary><b>Cursor</b></summary>

Put workflow skills under `.cursor/skills/` (sync from `agent-skills/skills/`) and short policies in `.cursor/rules/*.mdc` — do not paste full skills into rules. Both directories live in your project; this repo does not ship a `.cursor/` folder. See [docs/cursor-setup.md](docs/cursor-setup.md).

</details>

<details>
<summary><b>Antigravity CLI</b></summary>

Install as a native plugin for skills and subagents. In affected Antigravity CLI releases, legacy command TOMLs are reported as converted but their wrapper commands are not discoverable; invoke the underlying namespaced skills directly. See [docs/antigravity-setup.md](docs/antigravity-setup.md#lifecycle-workflows-and-command-compatibility).

**Install from the repo:**

```bash
agy plugin install https://github.com/addyosmani/agent-skills.git
```

**Install from a local clone:**

```bash
git clone https://github.com/addyosmani/agent-skills.git
agy plugin install ./agent-skills
```

</details>

<details>
<summary><b>Gemini CLI</b></summary>

Install as native skills for auto-discovery, or add to `GEMINI.md` for persistent context. See [docs/gemini-cli-setup.md](docs/gemini-cli-setup.md).

**Install from the repo:**

```bash
gemini skills install https://github.com/addyosmani/agent-skills.git --path skills
```

**Install from a local clone:**

```bash
gemini skills install ./agent-skills/skills/
```

</details>

<details>
<summary><b>Windsurf</b></summary>

Add skill contents to your Windsurf rules configuration. See [docs/windsurf-setup.md](docs/windsurf-setup.md).

</details>

<details>
<summary><b>OpenCode</b></summary>

Copy skills to `.opencode/skills/` (or `~/.config/opencode/skills/`), add a project-local `AGENTS.md`, and use the built-in `skill` tool for agent-driven execution. Optional slash commands can be added under `.opencode/commands/`.

See [docs/opencode-setup.md](docs/opencode-setup.md).

</details>

<details>
<summary><b>GitHub Copilot</b></summary>

Use agent definitions from `agents/` as Copilot personas and skill content in `.github/copilot-instructions.md`. The lifecycle slash commands (`/spec`, `/plan`, `/build`, `/test`, `/review`, `/ship`) are Claude Code commands and do not appear in Copilot; invoke the skills by name (`/spec-driven-development`, …) instead. See [docs/copilot-setup.md](docs/copilot-setup.md).

Using the standalone `copilot` CLI? Install it as a plugin — see [docs/copilot-cli-setup.md](docs/copilot-cli-setup.md).

</details>

<details>
  <summary><b>Kiro IDE & CLI </b></summary>
  Skills for Kiro reside under ".kiro/skills/" and can be stored under Project or Global level. Kiro also supports Agents.md. See Kiro docs at https://kiro.dev/docs/skills/
</details>

<details>
<summary><b>Codex</b></summary>

Install as a native Codex plugin (Codex CLI v0.122+):

```bash
codex plugin marketplace add addyosmani/agent-skills
codex plugin add agent-skills@agent-skills
```

The first command registers the marketplace; the second installs the plugin. Codex reads the root `skills/` directory directly through `.codex-plugin/plugin.json`. Once installed, invoke skills in chat using `@` (e.g., `@spec-driven-development`). See [docs/codex-setup.md](docs/codex-setup.md) for local installation and troubleshooting.

</details>

<details>
<summary><b>Command Code</b></summary>

Install natively with the built-in `cmd skills` command. Command Code clones the repo, discovers every `SKILL.md`, and installs into `.commandcode/skills/`:

```bash
cmd skills add addyosmani/agent-skills            # pick skills to install (project)
cmd skills add addyosmani/agent-skills --global   # install for all projects (~/.commandcode/skills/)
cmd skills add addyosmani/agent-skills -s spec-driven-development  # install a specific skill
```

Installed skills show up in the TUI slash menu, e.g. `/spec-driven-development`. See [docs/commandcode-setup.md](docs/commandcode-setup.md).

</details>

<details>
<summary><b>Other Agents</b></summary>

Skills are plain Markdown - they work with any agent that accepts system prompts or instruction files. See [docs/getting-started.md](docs/getting-started.md). Hosts that install the pack but aren't listed above are in [docs/other-hosts.md](docs/other-hosts.md).

</details>



---

## Adoption

Already installed? How you roll the pack out depends on your codebase. The **[Adoption Guide](docs/adoption-guide.md)** covers two paths: the full lifecycle from day one for a greenfield project, or an incremental, verification-first rollout for an established codebase.

---

## All 53 Skills

The commands above are entry points. The pack includes 53 skills total — 25 engineering lifecycle skills, 17 design skills, 10 product skills, and the `using-agent-skills` meta-skill. Each skill is a structured workflow with steps, verification gates, and anti-rationalization tables. You can also reference any skill directly.

### Meta - Discover which skill applies

| Skill | What It Does | Use When |
|-------|-------------|----------|
| [using-agent-skills](skills/using-agent-skills/SKILL.md) | Maps incoming work to the right skill workflow and defines shared operating rules | Starting a session or deciding which skill applies |

### Product - Find the problem, choose, and sequence

| Skill | What It Does | Use When |
|-------|-------------|----------|
| [problem-framing](skills/problem-framing/SKILL.md) | Solution-free problem statement and How Might We from inward and outward questions | A request arrives as a feature or a number |
| [jobs-to-be-done](skills/jobs-to-be-done/SKILL.md) | Functional, social, and emotional jobs with pains, gains, and an optional proto-persona | Understanding the need behind a request |
| [opportunity-solution-tree](skills/opportunity-solution-tree/SKILL.md) | Outcome, opportunities, solutions, and the first experiment | Several ideas compete or the outcome is unclear |
| [assumption-testing](skills/assumption-testing/SKILL.md) | Testable assumptions, ranked by importance and evidence, with kill conditions and the cheapest probe | An idea rests on unchecked beliefs |
| [discovery-interviews](skills/discovery-interviews/SKILL.md) | Interview goal, participants, past-behavior questions, and bias traps | Learning about real behavior before solutions exist |
| [research-synthesis](skills/research-synthesis/SKILL.md) | Coded notes to counted themes, insights, opportunities, and gaps | A pile of research needs to say something |
| [prioritization](skills/prioritization/SKILL.md) | A fitted method, evidence-backed scores, and an investment check | Options compete for capacity |
| [user-story-mapping](skills/user-story-mapping/SKILL.md) | Journey backbone sliced into outcome releases | A flat backlog hides the journey |
| [user-story-splitting](skills/user-story-splitting/SKILL.md) | Eight patterns for vertical slices | A story is too big for an iteration |
| [now-next-later-roadmap](skills/now-next-later-roadmap/SKILL.md) | Outcome roadmap with confidence horizons and a release plan | A dated roadmap keeps slipping |

### Design - Decide how it works, looks, and reads

| Skill | What It Does | Use When |
|-------|-------------|----------|
| [design-brief](skills/design-brief/SKILL.md) | Writes `DESIGN-BRIEF.md`: numbered requirements, measurable success criteria, principles that decide something, scope | Before flows or visuals, or when design is argued by taste |
| [design-system-extraction](skills/design-system-extraction/SKILL.md) | Measures what the existing UI really uses, then decides adopt, extend, or deviate | Designing inside an existing product |
| [user-flow-mapping](skills/user-flow-mapping/SKILL.md) | Task flows as diagrams with errors, interruptions, first run, return, and exits, counted against success criteria | Turning requirements into flows |
| [information-architecture](skills/information-architecture/SKILL.md) | Glossary in users' words, grouping, navigation model, screen inventory with content priority, findability test | Deciding what screens exist and how users move |
| [interaction-states](skills/interaction-states/SKILL.md) | State matrix: empty, loading, error, partial, success, disabled, extremes, plus feedback timing | A design shows only the happy path |
| [visual-direction](skills/visual-direction/SKILL.md) | Specific references, three distinct options, recorded decisions, screening against generic AI defaults | Deciding the look and feel |
| [design-tokens](skills/design-tokens/SKILL.md) | Three-tier tokens, contrast computed with a script, designed dark mode, mapped to the project's styling | Turning direction into values |
| [responsive-layout](skills/responsive-layout/SKILL.md) | Content-driven breakpoints, wireframes per width, reflow rules, touch and zoom rules | A design exists at one width only |
| [content-and-microcopy](skills/content-and-microcopy/SKILL.md) | Real interface copy in a defined voice, tested against long and translated strings | Placeholder text or vague labels and errors |
| [design-critique](skills/design-critique/SKILL.md) | Renders the design, walks the tasks, checks heuristics, visuals, and accessibility, triages with evidence and a stage to return to | Reviewing a design before handoff |
| [form-design](skills/form-design/SKILL.md) | Field justification, controls, validation timing, error and recovery behavior | Designing or reviewing any form |
| [data-display](skills/data-display/SKILL.md) | Tables, charts, and dashboards from the questions they answer, with the extreme cases | Designing a data-heavy view |
| [motion-and-feedback](skills/motion-and-feedback/SKILL.md) | Purposeful motion, tokens, feedback for every action, reduced motion | Specifying animation or feedback |
| [ui-deslop](skills/ui-deslop/SKILL.md) | Scanner-driven removal of generic AI-design tells without inventing content | UI looks templated or AI-made |
| [usability-testing](skills/usability-testing/SKILL.md) | Test plan, screener, script, and findings report for real participants | A design needs evidence from real users |
| [component-spec](skills/component-spec/SKILL.md) | One-page spec per new component: anatomy, variants, props, states, tokens, a11y | A design introduces a component |
| [design-handoff](skills/design-handoff/SKILL.md) | Testable acceptance criteria, design-to-code mapping, assets, and a build order for planning | A design passed critique and goes to engineering |

### Define - Clarify what to build

| Skill | What It Does | Use When |
|-------|-------------|----------|
| [interview-me](skills/interview-me/SKILL.md) | One-question-at-a-time interview that extracts what the user actually wants instead of what they think they should want, until ~95% confidence | The ask is underspecified, or the user invokes "interview me" / "grill me" |
| [idea-refine](skills/idea-refine/SKILL.md) | Structured divergent/convergent thinking to turn vague ideas into concrete proposals | You have a rough concept that needs exploration |
| [spec-driven-development](skills/spec-driven-development/SKILL.md) | Write a PRD covering objectives, commands, structure, code style, testing, and boundaries before any code | Starting a new project, feature, or significant change |
| [constraint-driven-development](skills/constraint-driven-development/SKILL.md) | Interviews you for a quality bar with sane default thresholds, writes CONSTRAINTS.md, places each check by cost, and catches agents silencing checks or skipping tests to get green | No standards are written down, or an agent is producing more than anyone reads |

### Plan - Break it down

| Skill | What It Does | Use When |
|-------|-------------|----------|
| [planning-and-task-breakdown](skills/planning-and-task-breakdown/SKILL.md) | Decompose specs into small, verifiable tasks with acceptance criteria and dependency ordering | You have a spec and need implementable units |

### Build - Write the code

| Skill | What It Does | Use When |
|-------|-------------|----------|
| [incremental-implementation](skills/incremental-implementation/SKILL.md) | Thin vertical slices - implement, test, verify, commit. Feature flags, safe defaults, rollback-friendly changes | Any change touching more than one file |
| [test-driven-development](skills/test-driven-development/SKILL.md) | Red-Green-Refactor, test pyramid (80/15/5), test sizes, DAMP over DRY, Beyonce Rule, browser testing | Implementing logic, fixing bugs, or changing behavior |
| [context-engineering](skills/context-engineering/SKILL.md) | Feed agents the right information at the right time - rules files, context packing, MCP integrations | Starting a session, switching tasks, or when output quality drops |
| [source-driven-development](skills/source-driven-development/SKILL.md) | Ground every framework decision in official documentation - verify, cite sources, flag what's unverified | You want authoritative, source-cited code for any framework or library |
| [doubt-driven-development](skills/doubt-driven-development/SKILL.md) | Adversarial fresh-context review of every non-trivial decision in-flight - CLAIM → EXTRACT → DOUBT → RECONCILE → STOP, with optional user-authorized cross-model escalation | Stakes are high (production, security, irreversible), working in unfamiliar code, or a confident output is cheaper to verify now than to debug later |
| [frontend-ui-engineering](skills/frontend-ui-engineering/SKILL.md) | Component architecture, design systems, state management, responsive design, WCAG 2.1 AA accessibility | Building or modifying user-facing interfaces |
| [api-and-interface-design](skills/api-and-interface-design/SKILL.md) | Contract-first design, Hyrum's Law, One-Version Rule, error semantics, boundary validation | Designing APIs, module boundaries, or public interfaces |

### Verify - Prove it works

| Skill | What It Does | Use When |
|-------|-------------|----------|
| [browser-testing-with-devtools](skills/browser-testing-with-devtools/SKILL.md) | Chrome DevTools MCP for live runtime data - DOM inspection, console logs, network traces, performance profiling | Building or debugging anything that runs in a browser |
| [debugging-and-error-recovery](skills/debugging-and-error-recovery/SKILL.md) | Five-step triage: reproduce, localize, reduce, fix, guard. Stop-the-line rule, safe fallbacks | Tests fail, builds break, or behavior is unexpected |

### Review - Quality gates before merge

| Skill | What It Does | Use When |
|-------|-------------|----------|
| [code-review-and-quality](skills/code-review-and-quality/SKILL.md) | Five-axis review, change sizing (~100 lines), severity labels (Nit/Optional/FYI), review speed norms, splitting strategies | Before merging any change |
| [code-simplification](skills/code-simplification/SKILL.md) | Chesterton's Fence, Rule of 500, reduce complexity while preserving exact behavior | Code works but is harder to read or maintain than it should be |
| [security-and-hardening](skills/security-and-hardening/SKILL.md) | OWASP Top 10 prevention, auth patterns, secrets management, dependency auditing, three-tier boundary system | Handling user input, auth, data storage, or external integrations |
| [performance-optimization](skills/performance-optimization/SKILL.md) | Measure-first approach - Core Web Vitals targets, profiling workflows, bundle analysis, anti-pattern detection | Performance requirements exist or you suspect regressions |
| [accessibility-engineering](skills/accessibility-engineering/SKILL.md) | Audit an existing interface for WCAG 2.2 AA conformance and remediate the violations found - axe-core and pa11y commands, keyboard and screen reader testing, severity triage | Auditing a page or component for accessibility before shipping |

### Ship - Deploy with confidence

| Skill | What It Does | Use When |
|-------|-------------|----------|
| [git-workflow-and-versioning](skills/git-workflow-and-versioning/SKILL.md) | Trunk-based development, atomic commits, change sizing (~100 lines), the commit-as-save-point pattern | Making any code change (always) |
| [ci-cd-and-automation](skills/ci-cd-and-automation/SKILL.md) | Shift Left, Faster is Safer, feature flags, quality gate pipelines, failure feedback loops | Setting up or modifying build and deploy pipelines |
| [deprecation-and-migration](skills/deprecation-and-migration/SKILL.md) | Code-as-liability mindset, compulsory vs advisory deprecation, migration patterns, zombie code removal | Removing old systems, migrating users, or sunsetting features |
| [documentation-and-adrs](skills/documentation-and-adrs/SKILL.md) | Architecture Decision Records, API docs, inline documentation standards - document the *why* | Making architectural decisions, changing APIs, or shipping features |
| [observability-and-instrumentation](skills/observability-and-instrumentation/SKILL.md) | Structured logging, RED metrics, OpenTelemetry tracing, symptom-based alerting - instrument as you build | Adding telemetry, or shipping anything that runs in production |
| [shipping-and-launch](skills/shipping-and-launch/SKILL.md) | Pre-launch checklists, feature flag lifecycle, staged rollouts, rollback procedures, monitoring setup | Preparing to deploy to production |

---

## Agent Personas

Pre-configured specialist personas for targeted reviews:

| Agent | Role | Perspective |
|-------|------|-------------|
| [code-reviewer](agents/code-reviewer.md) | Senior Staff Engineer | Five-axis code review with "would a staff engineer approve this?" standard |
| [test-engineer](agents/test-engineer.md) | QA Specialist | Test strategy, coverage analysis, and the Prove-It pattern |
| [security-auditor](agents/security-auditor.md) | Security Engineer | Vulnerability detection, threat modeling, OWASP assessment |
| [web-performance-auditor](agents/web-performance-auditor.md) | Web Performance Engineer | Core Web Vitals audit with Quick/Deep modes and a metric-honesty rule; run it via `/webperf` |
| [accessibility-auditor](agents/accessibility-auditor.md) | Accessibility Engineer | WCAG 2.2 AA audit with a scorecard and findings ranked by real user impact; run it via `/a11y` |
| [design-reviewer](agents/design-reviewer.md) | Senior Product Designer | Evidence-backed design critique against the brief, flows, states, and tokens, with the stage each problem returns to; run it via `/critique` |

See [docs/agents.md](docs/agents.md) for the decision matrix, orchestration rules, and how personas compose with skills and slash commands.

---

## Reference Checklists

Quick-reference material that skills pull in when needed:

| Reference | Covers |
|-----------|--------|
| [definition-of-done.md](references/definition-of-done.md) | Project-wide standing bar every change clears, contrasted with per-task acceptance criteria |
| [testing-patterns.md](references/testing-patterns.md) | Test structure, naming, mocking, React/API/E2E examples, anti-patterns (JavaScript/TypeScript) |
| [security-checklist.md](references/security-checklist.md) | Pre-commit checks, auth, input validation, headers, CORS, OWASP Top 10 |
| [performance-checklist.md](references/performance-checklist.md) | Core Web Vitals targets, frontend/backend checklists, measurement commands |
| [accessibility-checklist.md](references/accessibility-checklist.md) | Keyboard nav, screen readers, visual design, ARIA, testing tools |
| [observability-checklist.md](references/observability-checklist.md) | On-call questions, structured logging, RED/USE metrics, tracing, symptom-based alerting, pre-launch gate |
| [ux-heuristics-checklist.md](references/ux-heuristics-checklist.md) | Ten usability heuristics as checkable questions, cognitive walkthrough, severity scale |
| [state-coverage-checklist.md](references/state-coverage-checklist.md) | Screen and control states, data extremes, feedback timing |
| [visual-quality-checklist.md](references/visual-quality-checklist.md) | Hierarchy, spacing, type, color, and the generic AI-output patterns to catch |
| [orchestration-patterns.md](references/orchestration-patterns.md) | Endorsed multi-persona orchestration patterns, anti-patterns, and the "personas don't invoke personas" rule |

---

## How Skills Work

Every skill follows a consistent anatomy:

```
┌─────────────────────────────────────────────────┐
│  SKILL.md                                       │
│                                                 │
│  ┌─ Frontmatter ─────────────────────────────┐  │
│  │ name: lowercase-hyphen-name               │  │
│  │ description: Guides agents through [task].│  │
│  │              Use when…                    │  │
│  └───────────────────────────────────────────┘  │                                                                                                
│  Overview         → What this skill does        │
│  When to Use      → Triggering conditions       │
│  Process          → Step-by-step workflow       │
│  Rationalizations → Excuses + rebuttals         │
│  Red Flags        → Signs something's wrong     │
│  Verification     → Evidence requirements       │
└─────────────────────────────────────────────────┘
```

**Key design choices:**

- **Process, not prose.** Skills are workflows agents follow, not reference docs they read. Each has steps, checkpoints, and exit criteria.
- **Anti-rationalization.** Every skill includes a table of common excuses agents use to skip steps (e.g., "I'll add tests later") with documented counter-arguments.
- **Verification is non-negotiable.** Every skill ends with evidence requirements - tests passing, build output, runtime data. "Seems right" is never sufficient.
- **Progressive disclosure.** The `SKILL.md` is the entry point. Supporting references load only when needed, keeping token usage minimal.

---

## Project Structure

The portable core stays in shared directories. Host-specific paths are native discovery conventions, not branding aliases; renaming or merging them would break the tools that scan those exact locations.

| Layer / consumer | Repository paths | Purpose |
|---|---|---|
| Shared workflow core | `skills/` (38 skills) | Portable `SKILL.md` workflows used by every integration |
| Shared review material | `agents/` (6 personas), `references/` (11 checklists) | Specialist reviewers and pack-level checklists carried by whole-repo installs |
| Claude Code adapter | `.claude/commands/` (14 commands), `.claude-plugin/`, `hooks/` | Slash-command wrappers, marketplace metadata, and lifecycle hooks |
| Gemini CLI adapter | `.gemini/commands/` (14 commands) | Gemini-native TOML command wrappers |
| Antigravity CLI adapter | `commands/` (14 commands), `plugin.json` | Legacy TOML wrappers and the root plugin manifest; see the [known wrapper limitation](docs/antigravity-setup.md#lifecycle-workflows-and-command-compatibility) |
| Codex adapter | `.codex-plugin/`, `.agents/plugins/` | Codex plugin metadata and marketplace registration; Codex consumes `skills/` directly |
| GitHub Copilot CLI adapter | `plugin.json` | Root plugin metadata; Copilot CLI discovers `skills/` by convention and does not register the lifecycle wrappers |
| Contributor tooling | `scripts/`, `evals/` (38 case files), `.github/workflows/` | Validation, routing evals, and CI |
| Documentation | `docs/` | Universal guidance and per-tool setup guides |

Tools without a checked-in adapter directory install or copy the shared `skills/` core into their own native location. The [Quick Start](#quick-start) links the setup guide for each supported host.

---

## Why Agent Skills?

AI coding agents default to the shortest path - which often means skipping specs, tests, security reviews, and the practices that make software reliable. Agent Skills gives agents structured workflows that enforce the same discipline senior engineers bring to production code.

Each skill encodes hard-won engineering judgment: *when* to write a spec, *what* to test, *how* to review, and *when* to ship. These aren't generic prompts - they're the kind of opinionated, process-driven workflows that separate production-quality work from prototype-quality work.

Skills bake in best practices from Google's engineering culture — including concepts from [Software Engineering at Google](https://abseil.io/resources/swe-book) and Google's [engineering practices guide](https://google.github.io/eng-practices/). You'll find Hyrum's Law in API design, the Beyonce Rule and test pyramid in testing, change sizing and review speed norms in code review, Chesterton's Fence in simplification, trunk-based development in git workflow, Shift Left and feature flags in CI/CD, and a dedicated deprecation skill treating code as a liability. These aren't abstract principles — they're embedded directly into the step-by-step workflows agents follow.

---

## How it compares

Wondering how this stacks up against [Superpowers](https://github.com/obra/superpowers) or [Matt Pocock's skills](https://github.com/mattpocock/skills)? See **[docs/comparison.md](docs/comparison.md)** for an honest, side-by-side look at how the three are shaped differently and when to reach for each — including a link to a controlled [head-to-head experiment](https://www.linkedin.com/pulse/superpowers-vs-agent-skills-faster-shipping-safer-reasoning-om-mishra-dzakf/).

---

## Contributing

Skills should be **specific** (actionable steps, not vague advice), **verifiable** (clear exit criteria with evidence requirements), **battle-tested** (based on real workflows), and **minimal** (only what's needed to guide the agent).

See [docs/skill-anatomy.md](docs/skill-anatomy.md) for the format specification, [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines, and [docs/advanced-per-agent-configuration.md](docs/advanced-per-agent-configuration.md) for applying model routing, tool restrictions, and other per-agent runtime controls without breaking the portable `SKILL.md` frontmatter.

---

## Credits and Upstream

Vendored design references and their licenses are listed in [THIRD_PARTY.md](THIRD_PARTY.md).

- **Maintainer:** [Alex Kustan](https://github.com/alexkustan), who owns the design workflow and this library's direction.
- **Engineering skills:** [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) by Addy Osmani and collaborators, MIT licensed. The upstream files are kept unmodified except for a few wiring lines (routing in `using-agent-skills`, a pointer in `frontend-ui-engineering`, and `DESIGN.md` hooks in `/plan` and `/build`), listed in [CHANGELOG-DESIGN.md](CHANGELOG-DESIGN.md), so upstream updates can be merged.
- **Product skills:** adapted from [deanpeters/Product-Manager-Skills](https://github.com/deanpeters/Product-Manager-Skills) by Dean Peters, CC BY-NC-SA 4.0. Rewritten and trimmed to this library's format; templates and examples are vendored with a provenance header. Changes: merged problem-framing-canvas and problem-statement, merged assumption-mapping and the proof-of-life probe skills, merged the two roadmap skills, folded proto-persona into jobs-to-be-done and feature-investment into prioritization.
- To pull upstream updates: `git remote add upstream https://github.com/addyosmani/agent-skills && git fetch upstream && git merge upstream/main`, then re-run the checks in [CONTRIBUTING.md](CONTRIBUTING.md).

---

## License

This library is mixed-license:

- **MIT** for the engineering skills, the design workflow, and the vendored design references (each source's license is kept in `third_party/`).
- **CC BY-NC-SA 4.0** for the ten product skills (`problem-framing`, `jobs-to-be-done`, `opportunity-solution-tree`, `assumption-testing`, `discovery-interviews`, `research-synthesis`, `prioritization`, `user-story-mapping`, `user-story-splitting`, `now-next-later-roadmap`) and their references, which are adapted from Dean Peters' Product-Manager-Skills. Their frontmatter says `license: CC-BY-NC-SA-4.0`. Use them freely in your own work, including at a for-profit employer; do not sell them or package them into a paid product; share adaptations under the same license with attribution. See [third_party/deanpeters-Product-Manager-Skills/NOTICE.md](third_party/deanpeters-Product-Manager-Skills/NOTICE.md). Work you produce with them (specs, roadmaps, analyses) is yours.
