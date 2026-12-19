# Visual Quality Checklist

Quick reference for judging the visual quality of an interface. Use during `/design` to check decisions before they are final and during `/critique` (`design-critique`) to inspect a rendered result. Items are observable: you can answer them by looking at a screenshot or measuring the rendered page.

## Table of Contents

- [Hierarchy](#hierarchy)
- [Spacing and Alignment](#spacing-and-alignment)
- [Typography](#typography)
- [Color and Contrast](#color-and-contrast)
- [Shape, Depth, and Imagery](#shape-depth-and-imagery)
- [Consistency With the System](#consistency-with-the-system)
- [Generic Output Patterns](#generic-output-patterns)
- [Rendering Checks](#rendering-checks)

## Hierarchy

- [ ] **Squint test:** blur the screenshot (or squint). The most important element is still the most prominent, and the main groups are still distinguishable.
- [ ] One primary action per view, visually distinct from secondary actions.
- [ ] Hierarchy is built with several levers (size, weight, color, spacing, position), not size alone.
- [ ] De-emphasized content is lighter in contrast or weight, not just smaller.
- [ ] Related items are grouped by proximity before borders or backgrounds are added.

## Spacing and Alignment

- [ ] Spacing values come from the spacing scale. No one-off values like 13px or 37px.
- [ ] Space inside a group is smaller than the space between groups.
- [ ] Elements share a small number of alignment edges. Nothing is "almost" aligned.
- [ ] Padding is consistent across repeated items (cards, rows, list items).
- [ ] Content is not cramped against container edges and not floating in unstructured whitespace.

## Typography

- [ ] A small, defined set of sizes and weights (generally no more than 5-6 sizes in use).
- [ ] Body text is at least 16px (or the platform equivalent) with a line height around 1.4-1.6.
- [ ] Line length for reading text is roughly 45-75 characters.
- [ ] Headings are distinguished by more than size (weight, spacing, or tracking).
- [ ] Numbers in tables and metrics use tabular figures so columns align.
- [ ] No more than two type families, each with a stated job.
- [ ] Text is left-aligned for reading (center only short, isolated text).

## Color and Contrast

- [ ] Color has defined roles: neutral ramp, one primary accent, semantic (success, warning, danger, info). Not decorative variety.
- [ ] Text contrast is at least 4.5:1 (3:1 for large text), and UI component boundaries at least 3:1. See `references/shared/accessibility-checklist.md`.
- [ ] State is never conveyed by color alone (add icon, text, or shape).
- [ ] The accent color is used sparingly enough to keep its meaning.
- [ ] Dark mode, if supported, is designed (separate semantic mapping), not inverted.

## Shape, Depth, and Imagery

- [ ] Corner radius is consistent and drawn from a small set.
- [ ] Shadows come from an elevation scale and communicate layering, not decoration.
- [ ] Borders and dividers are used only where spacing and background cannot separate content.
- [ ] Icons share one style (stroke weight, corner treatment, size grid) and have labels where meaning is not universal.
- [ ] Imagery has a stated job (explain, identify, set tone) and consistent treatment, with a fallback when missing.

## Consistency With the System

- [ ] Every color, size, space, and radius in the render maps to a token. Spot-check with computed styles.
- [ ] A component looks and behaves the same everywhere it appears.
- [ ] New components are justified: nothing in the existing system could do the job.
- [ ] Deviations from the existing product are intentional and recorded.

## Generic Output Patterns

These are defaults that AI-generated interfaces fall into. Each is acceptable only as a conscious, recorded choice that fits the product. If it was never chosen, treat it as a finding.

- [ ] Purple-to-blue gradients, or a gradient blob behind a centered hero
- [ ] One typeface (often a system or geometric sans) used at every level with no hierarchy logic
- [ ] Cards nested inside cards nested inside cards, each with a border and shadow
- [ ] Identical three-column feature grids with an icon, a bold title, and two lines of text
- [ ] Emoji or decorative icons standing in for meaningful iconography
- [ ] Glassmorphism, heavy blur, or glow effects sprinkled without a system
- [ ] Rounded-everything with identical large radii on elements of every size
- [ ] Placeholder-quality copy ("Streamline your workflow", "Unlock the power of...")
- [ ] Stock charts and dashboards that show data nobody asked for
- [ ] Every section the same height and the same structure, producing a monotone scroll

## Rendering Checks

Verify on the rendered result, not from reading the code.

- [ ] Rendered at 360, 768, and 1280 px widths, with no horizontal scroll, overlap, or clipped content.
- [ ] Rendered at 200% zoom and with larger text settings without loss of content or function.
- [ ] Every state in the state matrix was actually rendered, not assumed.
- [ ] Real or realistic content was used, including long and short extremes. No lorem ipsum.
- [ ] Focus rings are visible on every interactive element against its actual background.
