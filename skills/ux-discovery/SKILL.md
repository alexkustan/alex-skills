---
name: ux-discovery
description: Establishes who the target users are, the job they are trying to get done, and what evidence supports it, separating observed facts from assumptions using feedback, analytics, support tickets, and comparable products. Use when starting design on a feature, when a request names a solution instead of a user problem, or when someone asserts users want something with no evidence.
---

# UX Discovery

## Overview

Most bad interfaces are well-made answers to the wrong question. Discovery makes the question explicit before anyone draws a screen: who is this for, what are they trying to get done, what do they do today, and how do we know. The output is evidence-tagged findings, not opinions, so every later design decision can be traced back to something real.

This skill covers the research half of `/discover`. `design-brief` turns the findings into the brief that the rest of the design workflow depends on.

## When to Use

- Starting design on a new feature, flow, or product
- The request names a solution ("add a dashboard", "make onboarding a wizard") without a user problem
- Stakeholders disagree about what users want
- A redesign is requested and nobody can say what is wrong with the current design
- Success cannot be stated in terms of user behavior

**When NOT to use:**

- A bug fix or visual tweak with an unambiguous target ("button text is clipped on mobile")
- Backend, API, or library work with no user interface
- The brief already exists and is current: go to `/structure`

## The Process

### Step 1: Name the User and Their Situation

Write down one primary user, and at most two secondary users. For each:

- **Who:** role or relationship to the product, not demographics for their own sake
- **Context:** device, location, interruptions, time pressure, frequency of use
- **Skill level:** with this product and with the domain
- **State of mind:** what they are feeling when they arrive (anxious, rushed, curious, obliged)

"Everyone" is not a user. If you cannot choose a primary user, that is the first thing to resolve with the stakeholder, using `interview-me`.

### Step 2: Inventory the Evidence and Tag It

Look for what already exists before proposing new research. Check, in this order:

1. The repository and tracker: issues, support notes, feature requests, prior specs, analytics instrumentation
2. Analytics and recordings if a tool is connected (funnels, drop-off, search terms, rage clicks)
3. Support tickets, reviews, community threads, sales call notes
4. The existing interface, rendered, not just read as code
5. Earlier research or interviews, if any

Tag every claim you record:

| Tag | Meaning | Example |
|---|---|---|
| `[OBSERVED]` | Seen directly in data or behavior | "41% leave on step 2 (analytics, last 30 days)" |
| `[REPORTED]` | Someone says it is so, no direct evidence | "Support says users are confused by billing" |
| `[ASSUMED]` | Plausible but unchecked | "Students study mostly on phones" |

A finding with only `[ASSUMED]` support stays on the list, but the brief must mark it as a risk.

### Step 3: Frame the Problem as a Job

Write the core job as a single sentence:

```
When [situation], I want to [motivation], so I can [outcome].
```

Then record the **current alternative**: what the user does today to get this done (a spreadsheet, a competitor, asking a colleague, giving up). The current alternative is the real competition, and it defines the bar your design must clear.

### Step 4: Scan Comparable Products

Pick 3-5 products that solve the same job, including at least one from outside your product category. For each, record:

- The pattern used for the core task (with a link and the date viewed)
- What it does well for the user
- Where it creates friction
- What is worth borrowing as a *principle*, not a layout

Do not copy interfaces. The goal is to learn what the problem space has already taught people to expect.

### Step 5: Rank Pain Points and Surface Unknowns

List pain points and rank each by severity (blocks the job, slows it, annoys) multiplied by frequency (how many users, how often). Evidence-backed items outrank intuition-backed ones.

Then list the **biggest unknowns**: facts that would change the design if they turned out differently. For each, propose the cheapest way to learn it (an analytics query, five short user sessions, a fake-door test, a question to a stakeholder). Ask the user the questions they can answer now; do not invent answers.

### Step 6: Write the Findings

Produce a findings summary for `design-brief` to consume:

```markdown
## Discovery Findings

### Users
[Primary and secondary, with context]

### Job to Be Done
[One-sentence job. Current alternative.]

### Evidence
| # | Finding | Tag | Source |
|---|---------|-----|--------|

### Pain Points (ranked)
| Rank | Pain | Severity | Frequency | Evidence |
|------|------|----------|-----------|----------|

### Comparable Products
[Pattern, strengths, friction, takeaway for each]

### Unknowns
| Unknown | Why it matters | Cheapest way to learn it |
|---------|----------------|--------------------------|
```

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "We already know our users" | Teams know their opinions about users. Tagging each claim `[OBSERVED]`, `[REPORTED]`, or `[ASSUMED]` shows how much is actually known. |
| "The stakeholder told us what to build" | A stated solution is a hypothesis about a problem. Find the problem, then check the solution fits it. |
| "There is no time for research" | Reading existing tickets, analytics, and the current UI takes under an hour and often reverses the first design instinct. |
| "We have no users yet, so there is nothing to study" | Comparable products, the current alternative, and the stakeholder's own domain knowledge are all evidence. Tag it honestly. |
| "Competitors do it this way, so users expect it" | Competitors may be wrong, or serve different users. Record what the pattern does for the user, then decide. |
| "Research will just confirm the obvious" | If it confirms the obvious, it costs an hour. If it does not, it saves a redesign. |

## Red Flags

- The findings contain no `[OBSERVED]` items and nobody says so
- The primary user is "all users" or a persona with invented demographics and no evidence
- The problem statement contains the solution ("users need a dashboard")
- Competitor screenshots collected with no analysis of why the pattern works
- Unknowns are listed without a way to learn them, or are silently resolved by assumption
- The current alternative is missing, so the design bar is undefined
- Discovery output is a narrative with no ranking, so nothing can be prioritized

## Verification

After completing discovery, confirm:

- [ ] One primary user is named, with context of use
- [ ] The job-to-be-done sentence is written and contains no solution
- [ ] The current alternative is recorded
- [ ] Every finding carries an evidence tag and a source
- [ ] Pain points are ranked, with severity and frequency stated
- [ ] At least three comparable products are analyzed, at least one outside the product category
- [ ] Each unknown has a proposed cheapest check, and the user has answered what only they can
- [ ] The findings are written in a form `design-brief` can consume directly
