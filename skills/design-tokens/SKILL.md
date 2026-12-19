---
name: design-tokens
description: Defines a three-tier design token system (primitive, semantic, component) for color, type, spacing, radius, elevation, and motion, with numerically verified contrast pairs and a mapping to the project's styling mechanism. Use when turning a visual direction into concrete values, when raw hex and pixel values are scattered through components, or when adding dark mode or theming.
---

# Design Tokens

## Overview

Tokens are named design decisions. Instead of `#2563eb` in forty places, there is `color.action.primary`, defined once, with a stated reason. Tokens make a design consistent, themeable, and checkable: a reviewer can verify that the render uses tokens, and an engineer can change a decision in one place.

This skill converts the decisions from `visual-direction` into values and then into the project's real styling mechanism. It runs second in `/design`.

## When to Use

- After a visual direction is approved
- Components use raw hex, pixel, and font values directly
- Adding dark mode, multiple themes, or white-labeling
- Auditing why the product looks inconsistent
- Setting up styling in a new project

**When NOT to use:**

- The project's existing tokens already cover the work (**Adopt** in `design-system-extraction`): use them
- A one-off prototype that will be discarded

## The Process

### Step 1: Start From What Exists

Read the token inventory from `design-system-extraction` if one exists. New tokens extend that structure and naming. Do not introduce a second naming scheme or a parallel file.

### Step 2: Use Three Tiers

| Tier | Purpose | Example |
|---|---|---|
| **Primitive** | Raw values, named by what they are | `blue-600: #2563eb`, `space-4: 16px` |
| **Semantic** | Roles, named by what they are *for* | `color-action-primary: {blue-600}`, `color-text-muted` |
| **Component** | A component's use of semantic tokens (only when needed) | `button-primary-bg: {color-action-primary}` |

Components reference semantic or component tokens, never primitives. A theme (dark mode, a brand variant) changes the semantic mapping and leaves primitives untouched.

### Step 3: Define Each Scale

- **Color:** a neutral ramp (typically 9-11 steps, tinted toward the brand's temperature), one primary accent ramp, and semantic ramps for success, warning, danger, and info. Define roles: surface (several levels), border, text (primary, secondary, muted, inverse, disabled), action, and focus ring. Use as few hues as the direction allows.
- **Type:** the families from the direction, a scale from a ratio (commonly 1.2 to 1.333) on a 16px base, a weight set, and line-height and tracking per size (tighter for large display, looser for small). Define named styles (display, heading levels, body, label, caption, code) as combinations of those values.
- **Spacing:** one base unit (4 or 8) and a scale of its multiples. Every margin, padding, and gap comes from it.
- **Radius, border, and elevation:** a small set (for example none, small, medium, full) and 3-5 elevation levels with a stated meaning (raised, overlay, modal).
- **Motion:** a few durations (for example 100, 200, 300 ms) and two or three easings, each with a purpose (enter, exit, emphasis).
- **Layout:** breakpoints, container widths, and the z-index scale (named layers, not numbers scattered around).

Resist adding tokens "just in case". Every token needs a role and, ideally, a place it is used.

### Step 4: Verify Contrast Numerically

For every text/background pair and every control-boundary/background pair, compute the ratio. Do not eyeball it:

```bash
bash skills/design-tokens/scripts/contrast-check.sh '#475569' '#ffffff' '#2563eb' '#ffffff'
```

Resolve the script path relative to this skill's directory when installed elsewhere. It prints a table and a JSON array, and exits non-zero if any pair fails AA for normal text.

Requirements to check (see `references/shared/accessibility-checklist.md`):

- Body and small text: at least 4.5:1
- Large text and UI component boundaries or graphical objects: at least 3:1
- Text on every surface level, in default, hover, disabled (still readable), and selected states
- Focus ring against both the element and the surrounding surface
- Both light and dark mappings, if dark mode exists

Record the measured ratios in the token table. A pair that fails is changed, not excused.

### Step 5: Define Dark Mode and Theming on Purpose

If dark mode is required, design the semantic mapping separately: surfaces get lighter with elevation, saturated accents usually need a lighter or desaturated step, and shadows carry less meaning. Do not invert colors mechanically. Re-run Step 4 on the dark mapping. If dark mode is not required, say so, and structure tokens so it could be added.

### Step 6: Map to the Project's Mechanism

Express the tokens in what the project actually uses: CSS custom properties, the Tailwind theme, a theme object, SCSS variables, or a token JSON file. Name the file paths that will change. For a project with none, propose CSS custom properties on `:root` with a `[data-theme]` override, because they work in every stack.

```css
:root {
  /* primitive */
  --blue-600: #2563eb;
  /* semantic */
  --color-action-primary: var(--blue-600);
  --color-text-primary: var(--slate-900);
  /* spacing */
  --space-4: 1rem;
}
```

Write `## Tokens` in `DESIGN.md`: the tables of tokens with contrast results, the dark-mode mapping, and the file paths. Any value in a later component that is not a token is a defect.

## Supporting References

Exact values and construction methods for each scale.

| File | Read it when |
|---|---|
| [color.md](references/color.md) | Step 3 and 5: OKLCH palette construction, neutral ramps, state derivation, semantic roles, dark mode, contrast and gamut checks |
| [typography.md](references/typography.md) | Step 3: type selection, scale, pairing, measure, leading, and display craft with exact defaults |
| [design-tokens.md](references/design-tokens.md) | Steps 2 and 6: token naming, tiers, platform export formats, and governance |
| [design-accessibility-floors.md](references/shared/design-accessibility-floors.md) | Step 4: the design-decidable accessibility floors (contrast, target size, focus, motion, color independence) |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "I'll hardcode the color here, it's just once" | Once becomes forty. Hardcoded values are how the system drifts. |
| "This gray looks readable" | Perception varies by screen and eyesight. Compute the ratio. |
| "Dark mode is just inverting the light theme" | Inversion breaks elevation, saturation, and contrast. Design the mapping. |
| "Three tiers is overengineering" | Two tiers (primitive and semantic) is the minimum that allows theming. A component tier is optional until needed. |
| "More tokens give flexibility" | Tokens without roles invite one-off use. A small, named set is what keeps the product consistent. |
| "The existing tokens are ugly, I'll make a new set" | A parallel set is a second system. Extend the existing one, or record a Deviate decision. |

## Red Flags

- Raw hex, pixel, or font values in component code
- Color names that describe appearance instead of role at the semantic tier (`color-light-blue`)
- A spacing value outside the scale
- Contrast ratios stated but never computed
- Dark mode produced by inverting the light palette
- A new naming scheme beside an existing one
- Tokens defined but not mapped to a real file in the project

## Verification

After defining tokens, confirm:

- [ ] Primitive and semantic tiers exist, and components reference only semantic or component tokens
- [ ] Color, type, spacing, radius, elevation, motion, and layout scales are defined, each token with a role
- [ ] Contrast ratios were computed with the script, not estimated, and every required pair passes
- [ ] The dark mapping, if required, was designed and re-checked
- [ ] Tokens are expressed in the project's actual styling mechanism, with file paths named
- [ ] New tokens extend existing naming rather than starting a parallel scheme
- [ ] `## Tokens` is saved in `DESIGN.md`
