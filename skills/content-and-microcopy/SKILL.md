---
name: content-and-microcopy
description: Writes the real interface text for a design, including button labels, errors, empty states, confirmations, and hints, in a defined voice and a consistent vocabulary, and tests it against long and translated strings. Use when a design contains placeholder text or lorem ipsum, when labels or error messages are vague, or when localizing or checking how copy affects layout.
---

# Content and Microcopy

## Overview

Interface text is part of the interface. "Submit", "Error occurred", and "No data" are not neutral defaults: they leave users unsure what will happen and what to do. Placeholder text also hides layout problems that real strings reveal, so a design reviewed with lorem ipsum has not really been reviewed.

This skill writes the actual copy, tied to the glossary from `information-architecture` and the states from `interaction-states`. It is the fourth part of `/design`.

## When to Use

- A design contains placeholder text
- Writing buttons, labels, errors, empty states, confirmations, tooltips, or onboarding text
- Users misread or hesitate at a label
- Preparing for translation, or testing text-length effects on layout
- Setting the voice of a product

**When NOT to use:**

- Long-form marketing or editorial content (that is a content project, not interface text)
- Backend log or error messages that users never see

## The Process

### Step 1: Define the Voice

From the brief's principles and the visual direction's personality, write three voice attributes, each with a "not" and an example line ("Direct, not blunt: 'That email is already registered. Sign in instead?'"). Decide how formal the product is, whether it uses first person, and how it treats mistakes (never blames). The voice must hold from an empty state to an error.

### Step 2: Fix the Vocabulary

Take the glossary from `information-architecture`. One term per concept, everywhere, including buttons, headings, errors, and help. Add terms to the glossary as new concepts appear. Decide casing (sentence case is the safe default), punctuation rules, and how dates, numbers, currency, units, and times are formatted.

### Step 3: Write Each Piece of Text From a Pattern

Write real text for every element in each screen and every state in the matrix. Use these patterns:

| Element | Pattern | Avoid |
|---|---|---|
| Button or link | Verb plus object: "Save changes", "Start session" | "Submit", "OK", "Click here", "Yes/No" for non-trivial choices |
| Page or section heading | Names what the user will find or do | Internal or marketing names |
| Field label | Noun, persistent, visible | Placeholder as the only label |
| Hint | What format or why it is needed, shown before the error | Repeating the label |
| Validation error | What is wrong and how to fix it, next to the field: "Password needs at least 8 characters" | "Invalid input", error codes, blame |
| System error | What happened, what is preserved, what to do, how to get help | "Something went wrong" with no action |
| Empty state | What this area is for, why it is empty, the next action | "No data", a blank space |
| Confirmation | The consequence, in the button label: "Delete 3 files" | "Are you sure?" with OK/Cancel |
| Success | What was done and what comes next | "Success!" alone |
| Loading, long operations | What is happening, and roughly how long | An indefinite "Loading..." |

Keep each string as short as it can be without losing meaning, and put the most important words first.

### Step 4: Test Against Length and Locale

Strings change layouts. Test with:

- The **longest realistic** string and the **shortest** for each label and heading
- **Expansion** of about 30-40% for translation, and text in a long-word language
- **Right-to-left** text, if the product could ever support it
- Numbers and dates in other formats
- A user-entered value with no spaces and 200 characters

Where text does not fit, change the design (wrapping, flexible width, a truncation rule with the full text available), not the meaning of the copy. Never put text in images, and never build strings by concatenating fragments, since word order differs between languages.

### Step 5: Write for Assistive Technology

Check that text works when read aloud: links and buttons make sense out of context, icon-only controls have an accessible name, status changes have text for a live region, and page titles differ per screen. Avoid directional words that depend on layout ("click the button on the right").

### Step 6: Record the Copy

Write `## Content` in `DESIGN.md`: the voice attributes, the glossary, the formatting rules, and a copy table by screen, element, and state with the final text and any length constraints. Engineering uses this table, so it is the source of strings, not the screenshots.

## Supporting References

Pattern libraries and checklists for interface text.

| File | Read it when |
|---|---|
| [content.md](references/content.md) | Steps 1-3: UI content as design material: labels, actions, status, errors, empty states, notifications, and i18n length budgets |
| [patterns-detailed.md](references/patterns-detailed.md) | Step 3: extended before-and-after examples of titles, buttons, errors, and empty states across three voices |
| [voice-chart-template.md](references/voice-chart-template.md) | Step 1: a template for defining voice attributes and tone by situation |
| [content-usability-checklist.md](references/content-usability-checklist.md) | Verification: a 0-10 rubric for rating the finished copy |
| [writing-accessibility-guidelines.md](references/writing-accessibility-guidelines.md) | Step 5: writing for screen readers, cognitive accessibility, and plain language |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Lorem ipsum is fine until the real copy arrives" | Placeholder text hides overflow, wrapping, and hierarchy problems, and the real copy never arrives in time. Write real text. |
| "'Submit' is clear enough" | It says nothing about what happens next. A verb plus object does. |
| "Error messages are the developers' job" | Users read them at the worst moment. The words are design. |
| "Short copy is always better" | Short but vague fails. Short and specific works. |
| "We can fix translation later" | Layouts built for English-length strings break when text grows. Test expansion now. |
| "Keep the label inside the placeholder to save space" | The label disappears when the user types, and the field fails WCAG 3.3.2. |

## Red Flags

- Lorem ipsum or generic placeholder strings in the design
- Buttons labeled Submit, OK, or Click here
- Errors that say only "Invalid" or show system codes
- Empty states with no explanation or next action
- The same concept named two ways in one flow
- Text embedded in images, or sentences built from concatenated fragments
- No length test on the longest realistic string
- Directional instructions that depend on layout

## Verification

After writing copy, confirm:

- [ ] Voice attributes are written, each with an example line
- [ ] The glossary is applied: one term per concept across all screens and states
- [ ] Every element in every state in the matrix has real text, with no placeholders
- [ ] Buttons use verb plus object, errors say what is wrong and how to fix it, empty states give a next action
- [ ] Longest, shortest, and expanded strings were tested against the layout
- [ ] No text lives in images or is built by concatenation
- [ ] Copy reads sensibly out of context for assistive technology
- [ ] `## Content` is saved in `DESIGN.md`
