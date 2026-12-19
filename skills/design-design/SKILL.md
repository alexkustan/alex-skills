---
name: design-design
description: Turn an approved UX structure into a coherent, accessible, responsive interface using the product's design system and explicit visual and interaction specifications. Use after Structure.
---

# Design

## Purpose

Translate the experience model into a clear, consistent, usable interface. The work includes visual hierarchy, layout, typography, components, responsive behavior, content presentation, and detailed UI states—not decoration alone.

Workflow position:

`DEFINE → STRUCTURE → DESIGN → VERIFY`

## Use this skill when

- The problem and UX structure are sufficiently defined.
- A new screen, feature, or flow needs a visual design.
- Existing UI needs a coherent redesign grounded in user needs.
- A design system or component library needs to be applied to a specific experience.
- A verified issue requires a targeted interface change.

Do not use this stage to hide unresolved product decisions with polished mockups. Return to Define or Structure when necessary.

## Inputs

- Design brief and success criteria.
- UX specification, journeys, screen inventory, and state matrix.
- Existing product UI and design system.
- Brand and content guidelines.
- Platform, responsive, accessibility, and technical constraints.
- Available design/code/browser tools.

If a source artifact is unavailable, state that limitation. Do not claim to have inspected a Figma file, codebase, or live product unless you actually did.

## Procedure

### 1. Audit the existing interface and design system

1. Inspect relevant screens and components when accessible.
2. Identify tokens for color, typography, spacing, sizing, radii, elevation, and motion.
3. Identify reusable components and their variants.
4. Note existing conventions, inconsistencies, and accessibility issues.
5. Determine what should be reused, extended, or deliberately changed.

Do not introduce a parallel design system without a reason.

### 2. Establish the visual direction

1. Translate the product's brand and user context into a small set of visual principles.
2. Define the desired hierarchy, density, tone, and emphasis.
3. Use references only to explain a design decision; do not copy a reference blindly.
4. Ensure visual choices reinforce the task and content hierarchy.
5. Record intentional departures from existing patterns.

Avoid choosing aesthetics before understanding the content and interaction priorities.

### 3. Design the layout and hierarchy

For each screen:

1. Establish the primary task and most important information.
2. Place content in the order users need it.
3. Use spacing, alignment, typography, contrast, and grouping to communicate hierarchy.
4. Make primary and secondary actions distinguishable.
5. Keep related information together and reduce unnecessary visual noise.
6. Check content density and scanability at realistic data lengths.
7. Include navigation and orientation cues where users need them.

### 4. Specify components and behavior

For each component, define as relevant:

- Purpose and semantic role.
- Anatomy and content rules.
- Variants and sizes.
- Default, hover, focus, active, selected, disabled, and loading behavior.
- Validation and error behavior.
- Keyboard interaction and accessible name/state.
- Responsive behavior.
- Reuse versus screen-specific rationale.

Do not invent variants that conflict with an established component library without recording why.

### 5. Design real states and realistic content

Use the UX state matrix. Design the relevant states, not only the ideal populated screen.

Use plausible content lengths and realistic data shapes. Check:
- Long and short labels.
- Missing or incomplete data.
- Empty lists and first-use guidance.
- Validation messages.
- Loading and delayed responses.
- Errors and retry paths.
- Permission differences.
- Success and confirmation feedback.

Do not use lorem ipsum when actual content meaning changes layout or comprehension.

### 6. Design responsive and accessible behavior

1. Identify supported viewport ranges and device contexts from the product requirements.
2. Define what reflows, stacks, collapses, scrolls, or becomes sticky.
3. Preserve task priority across viewport sizes.
4. Check text resizing, contrast, focus visibility, target size, and keyboard access.
5. Use semantic structure and meaningful labels.
6. Do not rely on color, hover, or position alone to convey meaning.
7. Consider reduced motion and assistive technology where relevant.

If exact accessibility compliance cannot be tested, state what was inspected and what remains unverified.

### 7. Produce the UI specification or design artifact

Use `templates/ui-specification.md` when useful. Include:

- Screen and state references.
- Layout and hierarchy rationale.
- Design tokens and components used.
- Component variants and behavior.
- Responsive rules.
- Content and interaction notes.
- Accessibility considerations.
- Intentional deviations and open questions.

If working directly in design software or code, keep the artifact aligned with the specification and name the relevant frames, components, or routes clearly.

### 8. Self-review before handoff

Inspect the complete flow, not only isolated screens:

- Visual consistency across screens.
- Clear hierarchy and action priority.
- Realistic content and data.
- Complete relevant states.
- Responsive behavior.
- Accessibility basics.
- Alignment with the UX specification and design brief.

Record unresolved items rather than silently omitting them.

## Deliverable

A coherent design artifact or UI specification that is implementable and verifiable. It must cover the relevant screens, states, components, interactions, and responsive behavior.

## Quality gate

The work is ready for Verify when:

- It follows the approved UX structure or records justified changes.
- The hierarchy makes the primary task clear.
- Components are consistent with the design system.
- Relevant states are designed.
- Responsive and accessibility behavior is specified.
- Content is realistic enough to evaluate.
- A downstream implementer can understand expected behavior without guessing.

## Loop-back rules

- If visual design exposes missing content or unclear hierarchy, revisit Structure.
- If the proposed experience cannot satisfy the user need, revisit Define.
- If a design-system limitation forces a trade-off, document it and agree on the change.
- Do not treat a polished static mockup as proof that the experience is complete.
