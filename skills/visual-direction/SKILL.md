---
name: visual-direction
description: Chooses a deliberate visual direction for an interface from specific references and named trade-offs, then records the type, color, density, shape, and motion decisions and screens them against generic AI-default patterns. Use when deciding what an interface should look and feel like, when output keeps coming out as a generic template, or before defining tokens and layouts.
---

# Visual Direction

## Overview

Without a decision, generated interfaces converge on the same look: a centered hero, a purple gradient, three identical feature cards, one sans-serif at every level. Visual direction replaces that default with explicit choices tied to the product's users and principles, so the result looks designed for this product rather than for any product.

The skill makes decisions and records them. It does not paint screens: that is `/design`'s later work. It runs first in `/design`, before `design-tokens` and `responsive-layout`.

## When to Use

- Starting the visual design of a new product, feature, or page
- The result looks generic, templated, or "like every AI-made site"
- Deciding between visual approaches
- Introducing a new area into an existing product that needs its own character within the system

**When NOT to use:**

- Within a product that has a documented, maintained design system and the decision is **Adopt** (see `design-system-extraction`): follow the system
- Backend or non-visual work

## The Process

### Step 1: Gather the Constraints

Read `DESIGN-BRIEF.md`: the design principles, users and their context, the constraints, and the **Adopt / Extend / Deviate** decisions from `design-system-extraction`. In an existing product, the direction is the existing system plus the stated delta, and the rest of this process shrinks accordingly. Read the content priority per screen from `## Structure` in `DESIGN.md`, since the direction must serve it.

### Step 2: Collect Specific References

Gather 3-5 references, at least one outside the product's category. For each, record the URL, and extract **specific, observable attributes**, never adjectives alone:

- Type: families, scale contrast, weight use
- Density: how much per screen, spacing rhythm
- Color: how many hues, where the accent appears, neutral warmth
- Shape: radius, border and shadow usage
- Imagery and iconography treatment
- Motion character, if observable

"Clean and modern" is not an attribute. "Two weights, 1.5x scale jumps, one accent used only on the primary action, hairline borders instead of shadows" is.

If a browser is available, capture screenshots of the references and store the paths in the record.

### Step 3: Propose Distinct Directions

For a new visual identity, propose **three directions** that differ on named axes, not just hue:

| Axis | Examples of poles |
|---|---|
| Density | Spacious and calm vs compact and information-rich |
| Tone | Serious and institutional vs warm and conversational |
| Contrast | Quiet and low-contrast vs bold and high-contrast |
| Form | Soft and rounded vs sharp and geometric |
| Voice of type | Editorial serif vs neutral grotesque vs technical mono |

For each direction write: a one-line personality ("X, not Y"), the choice on each axis, a rationale that cites a brief principle and the user's context, and the main risk. Present them and let the user choose. Do not pick for them when the choice is genuinely about taste. For work inside an existing system, skip to one direction.

### Step 4: Fix the Decisions

For the chosen direction, record concrete decisions (these become tokens in `design-tokens`):

1. **Personality sentence** and three adjectives, each paired with a "not" ("confident, not loud")
2. **Type:** families and their jobs (display, body, data), the scale ratio, weights in use
3. **Color roles:** neutral ramp temperature, one primary accent and where it is allowed, semantic colors, how dark mode will be handled
4. **Density and spacing rhythm:** the base unit and typical component padding
5. **Shape and depth:** radius family, border vs shadow, elevation levels
6. **Imagery and iconography:** style, source, how missing images are handled
7. **Motion character:** fast or slow, springy or linear, purpose of animation

Limit the decisions that need to be remembered: fewer, stronger choices outlast many mild ones.

### Step 5: Screen for Generic Defaults

Read `references/shared/anti-defaults.md` and scan `references/shared/ai-design-tells.md` before screening.

Go through the "Generic Output Patterns" list in `references/shared/visual-quality-checklist.md`. Each pattern that appears must be either **removed**, or **kept as a recorded decision** with a reason tied to the brief. A pattern that was never decided is the default speaking.

Also apply the squint test to a rough layout of the most important screen: is the most important element still the most prominent, and is hierarchy built from several levers (weight, color, space) rather than size alone?

### Step 6: Record the Direction

Write `## Visual Direction` in `DESIGN.md`: the references (with URLs and extracted attributes), the options considered, the chosen direction and why, the decisions from Step 4, the generic-pattern screening result, and the user's approval. Mark approval explicitly, since later tokens and layouts depend on it.

## Supporting References

Direction contract, conventions, and the catalogs of generic defaults.

| File | Read it when |
|---|---|
| [visual-direction.md](references/visual-direction.md) | Steps 1-4: register, visitor mode, change depth, concept, and the direction contract that names the lane and dimensions |
| [conventions.md](references/conventions.md) | Step 4: style dimensions and lanes for the product type, with each lane's fail-if list |
| [anti-defaults.md](references/shared/anti-defaults.md) | Step 5: the catalog of generated-look defaults, the predict-then-refuse procedure, and system-level fixes |
| [ai-design-tells.md](references/shared/ai-design-tells.md) | Step 5: the full catalog of about 100 AI design tells to screen against |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "I'll make it modern and clean" | Those words describe no decision. Every generated interface claims them. Name type, color roles, density, and shape. |
| "Pick a nice palette and font and go" | Choices made without a reference or a principle cannot be defended, and converge on the default. |
| "One direction is faster" | One direction presented as the only option is a decision made for the user. Three take little more effort and reveal what they actually want. |
| "The gradient hero is what people expect" | Expected is not the same as right for this product. Keep it only as a recorded decision. |
| "More decorative effects make it feel premium" | Effects without a system read as noise. Premium usually comes from restraint, hierarchy, and spacing. |
| "Direction is subjective, so skip the rationale" | The rationale ties each choice to a user and a principle, which is what makes it reviewable. |

## Red Flags

- References described only with adjectives
- All references from the product's own category
- Directions that differ only in accent color
- No user choice recorded
- A chosen direction with no tie to a brief principle
- Gradient hero, nested cards, uniform three-column grid, or a single typeface at every level that no one decided on
- Decorative effects (blur, glow, heavy shadow) used with no system
- A new product look introduced inside an existing system with no Deviate decision

## Verification

After setting the direction, confirm:

- [ ] 3-5 references recorded with URLs and specific attributes, at least one outside the category
- [ ] For a new identity, three directions differing on named axes were presented and the user chose
- [ ] The personality sentence, type, color roles, density, shape, and motion decisions are written down
- [ ] Each decision cites a brief principle or user need
- [ ] Every generic pattern found was removed or recorded as a deliberate decision
- [ ] The squint test was applied to the key screen
- [ ] `## Visual Direction` is saved in `DESIGN.md` with explicit approval
