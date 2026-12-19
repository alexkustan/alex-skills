---
name: data-display
description: Designs how data is shown, covering tables, lists, charts, KPIs, and dashboards, including density, sorting, filtering, pagination, column behavior, chart type selection, labeling, color, and the empty, loading, and extreme-data cases. Use when designing a table, a chart, a dashboard, an admin screen, or any view whose job is to let people read, compare, or act on many values.
---

# Data Display

## Overview

Data screens fail by showing everything, so nothing stands out; by choosing a chart that hides the comparison; and by designing for ten rows and shipping for ten thousand. A table or dashboard exists so a particular person can answer a particular question quickly. This skill starts from the question and works to the view.

It specifies the display. Build follows `frontend-ui-engineering`; query and API performance follows `performance-optimization`.

## When to Use

- Designing a table, list, chart, KPI row, or dashboard
- An admin or analytics screen feels dense and unreadable
- Choosing a chart type or deciding what belongs on a dashboard

**When NOT to use:**

- A form that collects data: use `form-design`
- Tokens, grid, and breakpoints in general: use `responsive-layout`
- Fixing a slow query behind a screen: use `performance-optimization`

## The Process

### Step 1: Write the Questions the View Answers

List the three to five questions the user asks of this data ("Which orders need action today?", "Is this week better than last?"), who asks them, and how often. Each element on the screen must answer one. Anything that answers none is cut or moved behind a click.

### Step 2: Pick the Form From the Question

- Look up or act on specific records: a table
- Compare categories: bars sorted by value
- Show change over time: a line, with a baseline
- Show parts of a whole with few parts: a stacked bar or a single number
- Monitor one value against a target: a number with context, not a gauge
- Show many values at once for scanning: a table with in-row visuals

Reject pie charts beyond a few slices, dual axes, 3D, and decoration. `references/data-viz.md` has the selection and honesty rules.

### Step 3: Design the Table

Choose density by use: scanning and comparing wants compact, reading and acting wants comfortable. Align text left and numbers right with consistent units and decimals; keep the identifying column fixed when scrolling; set the default sort to match the question. Specify sorting, filtering, search, column visibility, selection, bulk actions, row actions, and pagination or virtualization with the thresholds. `references/tables.md` lists the details.

### Step 4: Design the Dashboard

Order by importance: the single most important number first, then context, then detail. Group related metrics, label each with what it is, the period, and the comparison. Limit the count: if everything is a KPI, nothing is. Make every metric answer "so what": a target, a trend, or a link to act. Read `references/dashboards.md`.

### Step 5: Label, Color, and Annotate Honestly

Direct labels over legends, zero baselines for bars, consistent scales across panels that are compared, and color that carries meaning only once and never alone. Provide a table or text alternative for every chart. Check contrast and color-blind safety with `design-tokens`, and read `references/shared/design-accessibility-floors.md`.

### Step 6: Specify the Extremes

For each view define: empty (no data yet versus no match), loading (skeleton rows or chart frame, no layout jump), error and partial data, one row versus ten thousand, very long values and truncation with access to the full text, negative and zero values, and stale data with its timestamp. Add them to the state matrix.

### Step 7: Adapt Small Screens

Say what a table becomes at 360px (cards, priority columns, or horizontal scroll with a fixed first column), and what happens to charts (simplified, rotated, or linked out). Do not just shrink.

### Step 8: Record It

Write the question list, the form chosen for each, the table and dashboard specs, and the extremes in `DESIGN.md` under `## Layout` and `## Structure`.

## Supporting References

| File | Read it when |
|---|---|
| [data-viz.md](references/data-viz.md) | Steps 2 and 5: chart selection, labeling, color, and honesty rules |
| [tables.md](references/tables.md) | Step 3: table conventions |
| [dashboards.md](references/dashboards.md) | Step 4: dashboard conventions |
| [design-accessibility-floors.md](references/shared/design-accessibility-floors.md) | Step 5: contrast and non-color encoding |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Show all the columns, users can ignore them" | Every column competes. Start from the question. |
| "A pie chart looks nice" | People compare lengths better than angles. Use bars. |
| "Truncate the axis so the change is visible" | A non-zero baseline on bars exaggerates. State the scale or change the form. |
| "Ten rows is enough for the mockup" | The failure is at zero, one, and ten thousand. Design those. |
| "Colors make it easier to read" | Color used for decoration or alone fails many users. |

## Red Flags

- A view with no stated question
- More than a handful of KPIs with equal weight
- Charts chosen for appearance, with no comparison to support
- No empty, loading, error, or overflow case
- Numbers left-aligned or with mixed units and decimals
- Meaning carried by color alone, or no text alternative
- The table is just shrunk on mobile

## Verification

After designing a data view, confirm:

- [ ] Each element answers a listed question
- [ ] Each chart type matches the comparison it supports
- [ ] Tables specify alignment, default sort, filtering, selection, and pagination thresholds
- [ ] Dashboard metrics have a label, period, and context
- [ ] Every chart has a text alternative and does not rely on color alone
- [ ] Empty, loading, error, one-row, and very large cases are specified
- [ ] The 360px behavior is defined
- [ ] The spec is saved in `DESIGN.md`
