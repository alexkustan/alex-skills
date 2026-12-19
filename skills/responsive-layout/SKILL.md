---
name: responsive-layout
description: Specifies how each screen's layout reflows across viewport widths, covering breakpoints set by content, grid and container rules, reflow and truncation behavior, touch targets, and navigation changes, with wireframes at each width. Use when turning screen structure into layouts, when a design only exists at one width, or when a layout breaks on mobile, tablet, or zoom.
---

# Responsive Layout

## Overview

A layout is not one picture. It is a set of rules for how content arranges itself as space changes, from a 360px phone to a wide monitor and a 200% zoomed browser. A design drawn at one width and "made responsive" later produces hidden actions, clipped content, and unusable tables.

This skill takes the screen inventory and content priority from `/structure` and the tokens from `design-tokens`, and specifies the layout at each width. It is the third part of `/design`.

## When to Use

- Specifying the layout of any screen
- A design exists at only one viewport
- Complaints about mobile, tablet, or zoomed views
- Introducing a table, dashboard, or complex form
- Choosing how navigation behaves across sizes

**When NOT to use:**

- A single fixed-size component with no layout of its own (for example, a badge)
- Native-only work with a platform layout system and no web view (follow the platform's own guidance)

## The Process

### Step 1: Choose the Starting Width and Breakpoints

Start from the smallest supported width (usually 360px) and add space. At each width, ask what content or layout *breaks*, and put a breakpoint there. Breakpoints come from content, not from named devices. Reuse the project's breakpoints from the tokens unless they fail a real screen. Record breakpoints as tokens.

### Step 2: Set the Layout Primitives

Define once, reuse everywhere:

- **Container:** maximum content width and horizontal padding at each breakpoint
- **Grid:** column count, gutter, and margin at each breakpoint (for example, 4 columns at mobile, 8 at tablet, 12 at desktop)
- **Measure:** reading text limited to roughly 45-75 characters per line
- **Vertical rhythm:** which spacing tokens separate sections, groups, and items

### Step 3: Draw Each Screen at Three or Four Widths

For every screen in the inventory, produce a labeled wireframe at about 360, 768, 1024, and 1440px (drop widths where the layout does not change). ASCII or text boxes are enough, if they show **order, grouping, and relative size**:

```
360                    1024
┌────────────┐         ┌──────┬────────────────────┐
│ Header     │         │ Nav  │ Header             │
├────────────┤         │      ├─────────┬──────────┤
│ Primary    │         │      │ Primary │ Context  │
│ task       │         │      │ task    │ panel    │
├────────────┤         │      │         │          │
│ Context    │         └──────┴─────────┴──────────┘
├────────────┤
│ Bottom nav │
└────────────┘
```

The order of content at narrow widths must follow the content priority from `information-architecture`, not the source order of the desktop layout.

### Step 4: Write the Reflow Rules

For each screen, a table of what happens at each breakpoint:

| Element | Narrow | Wide | Rule |
|---|---|---|---|
| Navigation | Bottom bar, 4 items | Sidebar | Collapses below 768 |
| Data table | Stacked cards, key fields first | Full table | Card per row; columns ranked by priority |
| Secondary panel | Below primary, collapsible | Right column | Never hides critical actions |
| Long text | Wraps | Wraps at the measure | No horizontal scroll |

Rules that always apply:

- **Never hide a primary action or the only path to a feature at a smaller size.** Move it, do not remove it.
- Tables get an explicit strategy (stack, priority columns, horizontal scroll with a visible affordance), chosen per table.
- Define what **truncates** (with a full-text affordance), what **wraps**, and what **scales**.
- Images and media have a fixed aspect ratio so loading does not shift layout.

### Step 5: Specify Touch, Zoom, and Input

- **Touch targets:** at least 24 by 24 CSS px to meet WCAG 2.2 AA (SC 2.5.8), with 44 by 44 as a comfortable target for primary controls. Keep adequate space between adjacent targets.
- **Reachability:** on phones, put frequent actions where a thumb reaches, and destructive actions away from them.
- **Reflow and zoom:** content must reflow to a single column at 320 CSS px width and remain usable at 200% zoom with no loss of content or function and no two-dimensional scrolling (WCAG 1.4.10 Reflow, 1.4.4 Resize Text).
- **Orientation, safe areas, and keyboards:** do not lock orientation; respect notches and home indicators; ensure the on-screen keyboard does not hide the focused input.
- **Pointer differences:** no hover-only controls; a visible alternative for any hover reveal.

### Step 6: Define Density and Component Behavior

If the product serves expert, data-heavy use, define a compact density option from the spacing scale rather than ad hoc smaller padding. For reusable components (cards, forms, toolbars), specify how they behave in their container at different widths, so container queries or equivalent can be used where the component sits in varying spaces.

Save `## Layout` in `DESIGN.md`: breakpoints, primitives, per-screen wireframes and reflow tables, touch and zoom rules.

## Supporting References

Layout craft and per-surface conventions.

| File | Read it when |
|---|---|
| [layout-composition.md](references/layout-composition.md) | Steps 2-3: grid, spacing rhythm, hierarchy, density, alignment, and elevation with exact values |
| [surface-webapp.md](references/surface-webapp.md) | The surface is a dashboard, admin, or data tool: density modes, data display, and expert-tool conventions |
| [surface-website.md](references/surface-website.md) | The surface is a marketing or brand site: section craft, hero, and the premium to information dial |
| [make-responsive.md](references/make-responsive.md) | Adapting an existing desktop-oriented UI to mobile and tablet breakpoints |
| [design-accessibility-floors.md](references/shared/design-accessibility-floors.md) | Step 5: zoom, reflow, target size, and reduced-motion floors |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Design desktop first, then shrink it" | Desktop-first designs hide actions and squeeze tables. Starting narrow forces a priority order the wide layout then enriches. |
| "Breakpoints at the standard device sizes" | Devices vary. Put breakpoints where *this* content breaks. |
| "Hide it on mobile, nobody uses that there" | Hidden features are removed features. Move them or justify removal against a requirement. |
| "Horizontal scroll is fine for the table" | It can be, with an explicit design and a visible affordance. Unplanned horizontal scroll is a defect. |
| "Small targets look more refined" | Targets under 24px fail WCAG 2.2 AA and cause mis-taps. |
| "Zoom is an accessibility edge case" | Many users zoom or use large text. Reflow at 320px is a conformance requirement. |

## Red Flags

- A layout drawn at one width only
- Content order on mobile copied from desktop source order, not priority
- A primary action hidden or removed at narrow widths
- Tables with no stated mobile strategy
- Hover as the only way to reveal controls
- Touch targets under 24 CSS px
- Breakpoints named after devices, with no content reason
- Fixed-height containers with text inside them

## Verification

After specifying layouts, confirm:

- [ ] Breakpoints and container, grid, and measure rules are recorded as tokens
- [ ] Every screen has a wireframe at each width where the layout changes
- [ ] Narrow-width order follows content priority
- [ ] Every screen has a reflow table, and tables, long text, and images have explicit rules
- [ ] No primary action is hidden at any width
- [ ] Touch target size, zoom and reflow at 320px and 200%, and hover alternatives are specified
- [ ] `## Layout` is saved in `DESIGN.md`
