---
name: form-design
description: Designs forms end to end, covering field selection, labels and help text, input types, grouping, validation timing, error and success messages, submit behavior, and recovery after failure, so people can finish them on any device. Use when deciding what a signup, checkout, settings, or filter form should ask and how it should validate, before it is built.
---

# Form Design

## Overview

Forms are where users give something and expect something back, and where most products lose them. A form fails through avoidable decisions: too many fields, labels that vanish, validation that scolds while you type, errors that do not say what to do, and a submit that loses data on failure. This skill makes those decisions on purpose, before code.

It specifies the form. It does not build it; implementation follows `frontend-ui-engineering`, and the state matrix for each field comes from `interaction-states`.

## When to Use

- Designing a signup, login, checkout, settings, or filter form
- A form has low completion and the cause is unclear
- Reviewing a form for field count, validation, and error handling

**When NOT to use:**

- Wording alone: use `content-and-microcopy`
- Contrast, focus, and keyboard operation audit: use `accessibility-engineering`
- Writing the validation code or API: use `frontend-ui-engineering` or `api-and-interface-design`

## The Process

### Step 1: Justify Every Field

List every field and the requirement or downstream use that needs it. Remove a field when nothing needs it now, when it can be inferred (country from locale, name from email), or when it can be asked later. Mark optional fields by marking them "optional", not by asterisking required ones. Read `references/forms.md` for the field-count and sequencing defaults.

### Step 2: Choose the Control and Input Type

Pick the control from the data, not from habit: free text, select, radio, checkbox, toggle, stepper, date, segmented choice. Set the input type, autocomplete token, and mobile keyboard for each (email, tel, numeric, one-time code). `references/form-controls.md` covers when each control fits and the sizes and states it needs.

### Step 3: Lay Out and Label

One column by default. Labels above fields and always visible; placeholders are examples, not labels. Group related fields under a heading, order by the user's mental sequence, and put help text where the decision is made, not in a tooltip. Place the primary action at the end of the flow with a specific verb, and make the secondary action visibly secondary.

### Step 4: Specify Validation

For each field record the rule, when it runs, and what the user sees. Defaults: validate on blur or on submit, never while the user is still typing the first time; clear an error as soon as the value becomes valid; accept formats people actually type (spaces in phone numbers and cards) and normalize them for the user. Prevent errors first (constraints, defaults, formatting), then catch them.

### Step 5: Write Error and Success Behavior

An error says what happened and what to do, sits next to the field, is announced to assistive technology, and does not rely on color alone. On submit failure keep every entered value, move focus to the first error or an error summary, and say what was and was not saved. Specify the success state and what happens next.

### Step 6: Cover the Hard Cases

Specify: double submit, slow network and timeout, server-side error that maps to a field, session expiry mid-form, back button and reload, autofill and password managers, paste, and long or non-Latin input. Add every case to the field and form rows of the state matrix in `DESIGN.md`.

### Step 7: Record the Result

Write one table in `DESIGN.md` under `## Structure` or `## Content`: field, control, input type, required, validation rule and timing, error message, help text. Do not paste the form as code.

## Supporting References

| File | Read it when |
|---|---|
| [forms.md](references/forms.md) | Steps 1, 3 and 4: field count, layout, validation timing, and error message defaults |
| [form-controls.md](references/form-controls.md) | Step 2: which control fits which data, with sizes and states |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "We might need that field later" | Every field costs completion. Ask when it is needed. |
| "Placeholders save space" | They vanish while typing and fail contrast. Use a visible label. |
| "Validate live so errors are caught early" | Errors shown before the user finishes feel like scolding. Validate on blur or submit. |
| "A red border is enough" | Color alone fails users who cannot see it and says nothing about the fix. |
| "Clear the form on error, they can retype" | Losing entered data is the fastest way to lose the user. |

## Red Flags

- Fields no requirement needs
- Placeholder text doing the job of a label
- Errors shown only as color, or far from the field
- Generic messages ("Invalid input") with no fix
- Submit clears or loses entered data
- No behavior specified for double submit, timeout, or server errors
- Desktop-only keyboard and input assumptions

## Verification

After designing a form, confirm:

- [ ] Every field traces to a requirement or a downstream use
- [ ] Each field has a control, input type, autocomplete token, and label
- [ ] Validation rules state timing and message
- [ ] Error messages say what happened and what to do, are announced, and do not rely on color
- [ ] Submit failure keeps data and moves focus
- [ ] Double submit, timeout, server error, and reload are specified
- [ ] The field table is saved in `DESIGN.md`
