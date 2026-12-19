---
name: information-architecture
description: Organizes a product's content and functions into a screen inventory, navigation model, labels, and per-screen content priority, using the users' own vocabulary. Use when deciding what screens exist and how users move between them, when navigation or naming is confusing, or when features are being added with no agreed place for them.
---

# Information Architecture

## Overview

Information architecture (IA) decides what things exist, what they are called, how they are grouped, and how users get to them. Poor IA cannot be rescued by good visuals: users who cannot find a feature do not have that feature.

IA follows `user-flow-mapping` in `/structure`. Flows say what users do. IA says where each step lives, and what the user sees first on every screen.

## When to Use

- Deciding which screens, pages, or sections a feature needs
- Choosing or changing navigation
- Naming features, sections, and actions
- Users report they "can't find" something that exists
- A feature has no obvious home, or two features seem to overlap

**When NOT to use:**

- A change within one existing screen that adds no destination
- Pure visual restyling with no change to structure or labels

## The Process

### Step 1: Inventory the Objects and Actions

From the flows, list the **objects** users deal with (nouns: course, invoice, teammate, report) and the **actions** on them (verbs: create, share, archive). Note how many of each exist and how often each is used. Counts decide the navigation pattern later.

### Step 2: Collect the Users' Vocabulary

For each object and action, write the name users use, with its source (support tickets, search queries, interview quotes, the existing UI). Where internal and user terms differ ("provisioning" vs "set up"), the user's term wins. Record a short glossary. The same word must mean the same thing everywhere, and two words must never mean one thing.

### Step 3: Group and Prioritize

Group objects and actions by the *user's mental model of the task*, not by database table or team ownership. Test each group: could a user guess what is in it from its label? Then rank groups by frequency times importance.

Rules of thumb:

- Keep top-level groups to what a person can scan at once (often 3-7).
- Prefer a broad, shallow structure over a deep one, but never flatten into one undifferentiated list.
- A group name that needs a sentence to explain is the wrong group.
- A catch-all ("Other", "Misc", "More") signals objects that have no home yet. Resolve them rather than listing them.

### Step 4: Choose the Navigation Model

Pick the pattern from the structure, not from habit:

| Pattern | Fits when | Watch for |
|---|---|---|
| Bottom tab bar | 3-5 equal-weight, frequently used destinations on mobile | More than five items; deep tab content |
| Sidebar | Many destinations, desktop-first, frequent switching | Becomes a dumping ground; mobile collapse |
| Top navigation | A small set of top-level sections, content-led sites | Dropdown depth; hover-only menus |
| Hub and spoke | One central task area with independent subtasks | Users needing to hop between spokes |
| Wizard / stepper | A linear task with ordered dependent steps | No way back, no saved progress |
| Command palette / search | Large object counts, expert users | Discoverability; never the only path |

State the choice and the reason, and say how it behaves at each breakpoint (that is finished in `responsive-layout`).

### Step 5: Write the Screen Inventory

For every screen, record:

| Screen | Purpose (one sentence) | Primary action | Entry points | Requirements | Content priority |
|---|---|---|---|---|---|

**Content priority** is an ordered list of what the user must see, in order, on first view: primary information or task, secondary context, tertiary or on-demand. This ordering is what `/design` turns into visual hierarchy. If everything is priority one, nothing has been decided.

Add a route or URL map where the product is web-based, so every screen has a stable, readable address.

### Step 6: Test Findability by Walkthrough

For each top-5 task, pick a user who is new to the product. Starting from each entry point, trace which label they would pick at each level and why. Record steps to reach the destination, and any step with two plausible labels. A task reached in more steps than the flow assumed, or by a label the user would not choose, is a defect in the IA, not in the user.

Save the results under `### Information Architecture` in `## Structure` in `DESIGN.md`: the glossary, grouping, navigation decision, screen inventory, and findability results.

## Supporting References

The depth behind the IA steps.

| File | Read it when |
|---|---|
| [information-architecture.md](references/information-architecture.md) | Steps 1-5: object and relationship model, domain vocabulary, sitemap, navigation, and naming rules with their defaults |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Organize it the way the database is organized" | The database reflects the system's model. Users navigate by their own model of the task. |
| "We'll group it by team or feature owner" | Org-chart navigation is the most common IA failure. Group by the user's task. |
| "Our internal names are fine, users will learn them" | Users never learn, they leave. Use their words, and record the source. |
| "Put it in 'More' for now" | 'More' is where features go to be forgotten. Find the real home. |
| "A search bar fixes findability" | Search helps users who already know the name. It does not help them discover what exists. |
| "Everything on the screen is important" | Without an ordered priority, design cannot create hierarchy. Rank it. |

## Red Flags

- Navigation labels taken from internal terminology or team names
- A catch-all group (Other, Misc, More) with real features in it
- The same concept called two different names on different screens
- A screen with no entry point, or two screens with the same purpose
- Navigation chosen with no stated reason
- No content priority per screen
- No findability check for the top tasks

## Verification

After defining the IA, confirm:

- [ ] A glossary lists each object and action with the user's term and its source
- [ ] Groups are based on user tasks and each label is guessable
- [ ] The navigation pattern is named with a reason
- [ ] Every screen is in the inventory with purpose, primary action, entry points, and requirement IDs
- [ ] Each screen has an ordered content priority
- [ ] No catch-all group, orphan screen, or duplicate-purpose screen remains
- [ ] The top tasks were traced by walkthrough and the step counts are recorded
- [ ] The result is saved in `DESIGN.md` under `## Structure`
