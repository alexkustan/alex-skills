---
name: design-system-extraction
description: Inventories the visual system an existing interface already uses, measuring real color, type, and spacing usage in styles and rendered screens, then records whether to adopt, extend, or deviate from it. Use when designing inside an existing product, when asked to match the current look, or when styles have drifted into near-duplicates.
---

# Design System Extraction

## Overview

Inside an existing product, the most common design failure is not an ugly screen. It is a screen that is almost, but not quite, consistent with everything around it: a new blue, a new radius, a third kind of button. This skill reads the system that already exists, in the code and on screen, so new design extends it deliberately.

The extraction records what *is*, including its flaws, and then makes an explicit decision about what to keep. It does not clean up the product.

## When to Use

- Designing a feature inside a product that already has UI
- The request says "match our style", "keep it consistent", or "use our design system"
- Before defining tokens (`design-tokens`) in a codebase that may already have them
- Taking over a codebase with no documented system

**When NOT to use:**

- A greenfield product with no existing interface (go straight to `visual-direction`)
- A project that ships a maintained, documented design system and the task is to use it as published: read its docs instead

## The Process

### Step 1: Locate the Sources of Truth

Search the codebase for where visual decisions live:

- Token and theme files: CSS custom properties, Tailwind config, theme objects, SCSS variables, design-token JSON, Figma token exports
- Component libraries: a UI components directory, a Storybook, a third-party library in `package.json` (and how it is themed)
- Global styles: resets, typography, base elements
- Documentation: a style guide, brand guidelines, design notes in the repository

Record the file paths. These are what the extraction cites, and what `/design` will extend.

### Step 2: Extract the Values Actually in Use

Declared tokens and used values drift apart. Measure the real usage. For example, for colors in CSS-based projects:

```bash
# Distinct hex colors by frequency across source styles
grep -rhoE '#[0-9a-fA-F]{3,8}\b' src --include='*.css' --include='*.scss' --include='*.tsx' --include='*.jsx' \
  | tr 'A-F' 'a-f' | sort | uniq -c | sort -rn | head -40
```

Adapt the pattern to the project: spacing and font-size values, border radii, shadows, breakpoints, z-index. Where the project uses a utility framework, list the classes in use, not raw values.

Group near-duplicates (`#333`, `#343434`, `#2f2f2f`) and note that they are likely one intended color with drift.

### Step 3: Render the Real Interface

Code reading alone misses what users see. Render 3-5 representative screens (one data-rich, one form, one empty or error state if reachable, one on mobile width) and capture screenshots. If the Chrome DevTools tooling from `browser-testing-with-devtools` is available, use it; otherwise use a headless browser the project already has.

Look for: the real type scale, real spacing rhythm, the density, the visual personality, and the places where screens disagree with each other.

### Step 4: Inventory Components and Patterns

For each component family in use (buttons, inputs, selects, cards, tables, modals, navigation, toasts, tabs, empty states):

| Component | Variants found | States covered | Where defined | Issues |
|---|---|---|---|---|

Also note recurring page-level patterns: page header, filter bar, list-detail, form layout, settings page. These are what new screens will be composed from.

### Step 5: Record Inconsistencies and Gaps

List, with evidence:

- Values used that match no token
- Components that exist in two or three slightly different versions
- Missing states (no focus style, no disabled style, no error style)
- Contrast failures against the accessibility target
- Patterns the new work needs that the system lacks

### Step 6: Decide Adopt, Extend, or Deviate

For the work at hand, record one decision per area (color, type, spacing, components, motion):

| Decision | When | Rule |
|---|---|---|
| **Adopt** | The existing system covers the need | Use it exactly. No new values. |
| **Extend** | It covers most of the need but has a gap | Add the missing piece in the existing style and record it as an addition. |
| **Deviate** | The existing system conflicts with a requirement (for example, fails accessibility) | Justify against a numbered requirement from the brief, and flag it for the user. |

Default to Adopt. Deviation without a requirement behind it is taste, not design.

### Step 7: Write the Extraction

Add an `## Existing System` section to `DESIGN-BRIEF.md` (or to `DESIGN.md` if the brief is already approved) with: source file paths, the token inventory with usage counts, the component table, the inconsistency list, screenshots paths, and the decision table.

## Supporting References

Worked procedures for reading an existing system.

| File | Read it when |
|---|---|
| [design-system-extract.md](references/design-system-extract.md) | Steps 1-4: how another skill pack reads a codebase and writes down what it already decided as a durable artifact, including the output layout |
| [design-systems.md](references/design-systems.md) | Step 6, when the decision is Extend or Deviate and you need the token, component, and DESIGN.md contract conventions to extend into |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "I'll just pick colors that look right" | New values next to old ones are how inconsistency starts. Measure what exists first. |
| "The design system file says what is used" | Declared tokens and used values drift. Measure usage in the code and in the render. |
| "The current UI is a mess, so I'll start fresh" | Starting fresh inside a product creates a second system. Record the mess, then decide on the specific areas to deviate. |
| "Reading the code is enough" | Code does not show how screens actually look together. Render representative screens. |
| "A new component is quicker than finding the existing one" | A duplicate component doubles maintenance and drifts. Search the inventory first. |
| "We can reconcile later" | Reconciliation after the fact is a migration project. Extending correctly now is cheaper. |

## Red Flags

- New colors, sizes, or radii introduced with no check against existing values
- Extraction based only on reading code, with no rendered screens
- A component proposed that already exists under another name
- "Deviate" chosen with no requirement or accessibility failure cited
- No file paths recorded, so the extraction cannot be re-checked
- The extraction tries to fix the product instead of describing it

## Verification

After the extraction, confirm:

- [ ] Source-of-truth file paths for tokens, components, and global styles are recorded
- [ ] Real usage was measured (counts of colors, sizes, spacing), not only declared tokens
- [ ] 3-5 representative screens were rendered and screenshots saved
- [ ] The component inventory lists variants and missing states
- [ ] Inconsistencies are listed with evidence
- [ ] Every area has an Adopt, Extend, or Deviate decision, and each Deviate cites a requirement
- [ ] The extraction is written into `DESIGN-BRIEF.md` or `DESIGN.md`
