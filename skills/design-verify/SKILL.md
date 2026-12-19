---
name: design-verify
description: Evaluate a design or implemented experience against its brief, UX structure, visual quality, interaction behavior, accessibility, and responsive requirements. Use before handoff or release and after significant design changes.
---

# Verify

## Purpose

Establish whether the designed or implemented experience actually meets the agreed user needs and requirements. Find defects, explain their impact, prioritize fixes, and route each issue to the correct earlier stage.

Workflow position:

`DEFINE → STRUCTURE → DESIGN → VERIFY`

Verification is evidence-based. A visual inspection is not a usability test; a prototype is not a production implementation; a passing checklist is not proof of business impact.

## Use this skill when

- A design is ready for review or handoff.
- A feature has been implemented and needs QA from a UX perspective.
- A redesign or experiment needs comparison against its requirements.
- A significant visual, behavioral, or responsive change is made.
- Users report confusion or a drop in task success.

## Inputs

- Design brief and success criteria.
- UX specification and state matrix.
- UI specification, design file, prototype, or implemented product.
- Supported devices, browsers, and viewport ranges.
- Available test accounts, test data, and inspection tools.
- Known issues and prior findings.

Record which artifacts and environments were actually available. If only screenshots are supplied, do not claim to have tested interactions.

## Procedure

### 1. Establish the verification scope

1. List the requirements and user journeys to verify.
2. Identify the exact artifact/version, route, build, or design frame.
3. Record environment, viewport, browser/device, account role, and test data where relevant.
4. Select appropriate methods: spec review, visual inspection, interaction walkthrough, accessibility checks, responsive checks, usability testing, or analytics review.
5. Mark unavailable methods and their limitations.

Scale the review to risk. A high-impact payment or onboarding flow deserves deeper verification than a minor decorative adjustment.

### 2. Build a traceability checklist

For each important requirement, identify:

- Source requirement or user outcome.
- Expected screen, behavior, or state.
- Verification method.
- Pass/fail/blocked status.
- Evidence or observation.

Use the brief, UX specification, and UI specification as the source of truth. If these conflict, record the conflict instead of choosing silently.

### 3. Inspect the experience

When access allows:

1. Walk through the primary journey from its real entry point.
2. Test primary and secondary actions.
3. Check validation, persistence, navigation, cancellation, and recovery.
4. Inspect relevant empty, loading, success, error, disabled, and permission states.
5. Test realistic and edge-case content.
6. Check responsive layouts at supported sizes.
7. Inspect keyboard navigation, focus, labels, contrast, and target sizes.
8. Compare the rendered result with the approved design and system patterns.

Do not state that an interaction passed if you only viewed a static image. Do not invent screenshots, recordings, user quotes, or test results.

### 4. Evaluate usability and comprehension

Ask:

- Can the intended user understand what this screen is for?
- Is the next action apparent?
- Is the language understandable?
- Can users predict the result of an action?
- Are errors preventable and recoverable?
- Is important information visible at the moment it is needed?
- Does the flow create unnecessary effort or uncertainty?

If actual users have not been tested, label these as expert-review observations or hypotheses—not validated user findings.

### 5. Record and prioritize findings

For each issue, capture:

- ID and concise title.
- Requirement or screen/state affected.
- Observed behavior and evidence.
- Expected behavior.
- User and business impact.
- Severity and confidence.
- Recommended fix.
- Owning stage: Define, Structure, Design, or implementation.
- Status.

Suggested severity:

- **Critical:** blocks a core task, creates a serious safety/security/privacy risk, or causes major data loss.
- **High:** prevents a significant user group from completing an important task or creates a severe repeated failure.
- **Medium:** causes meaningful friction, confusion, or inconsistency with a viable workaround.
- **Low:** minor polish or low-impact inconsistency.

Prioritize by impact, frequency, reach, and confidence. Do not label every visual inconsistency as high severity.

### 6. Route issues to the right stage

- **Define:** wrong user, wrong problem, wrong outcome, unsupported premise, or invalid success criteria.
- **Structure:** missing journey, confusing navigation, incorrect hierarchy, missing state, or unclear behavior.
- **Design:** visual hierarchy, component inconsistency, readability, responsive layout, or accessibility defect in the interface.
- **Implementation:** the approved design/spec is clear but the built product behaves or renders differently.
- **Further evidence:** the cause or impact cannot be determined from current inspection.

Fix root causes rather than layering visual patches over structural problems.

### 7. Produce the verification report

Use `templates/verification-report.md`. Include scope, environment, methods, traceability results, prioritized findings, limitations, and a release/handoff recommendation.

### 8. Re-test fixes

1. Verify each accepted fix against the original finding.
2. Check nearby states and flows for regressions.
3. Update finding status with evidence.
4. Re-run relevant checks after material changes.
5. Keep unresolved issues and accepted risks visible.

## Deliverable

A verification report with an evidence-backed pass/fail/blocked status for the agreed scope, prioritized findings, recommended owners, and explicit limitations.

## Quality gate

A design is ready for handoff or release recommendation only when:

- Critical user journeys have been checked with an appropriate method.
- Important requirements map to observable checks.
- Relevant states and supported responsive contexts are covered.
- Critical and high-severity issues are fixed or explicitly accepted by the responsible owner.
- Accessibility checks appropriate to scope have been performed.
- Findings distinguish observed defects from hypotheses.
- Verification limitations and residual risks are documented.

A "pass" means the defined scope passed the checks performed—not that the product is universally usable or defect-free.

## Loop-back rules

Route each finding to the earliest stage that owns its cause. After changes, re-run the affected checks. Verification is a loop, not a final sign-off ritual.
