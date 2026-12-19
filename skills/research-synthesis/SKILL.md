---
name: research-synthesis
description: Synthesizes raw interview notes, support tickets, survey comments, or public voice of customer from reviews and forums into coded observations, themes, insights, and opportunity statements, with every claim traced to its source, counted, and sized for confidence, plus a list of what the research does not show. Use when there is a pile of research and the team needs to know what it says before deciding anything.
license: CC-BY-NC-SA-4.0
---

# Research Synthesis

## Overview

Raw notes are not findings. Synthesis separates what people did and said (observation) from what you think it means (interpretation) and from what the team already believed (opinion), then groups, counts, and states how sure you can be. Most weak synthesis is opinion in the costume of observation.

This skill also covers mining public customer voice (reviews, forums, app stores). Public voice skews angry and vocal, so its themes are hypotheses to check with real conversations, never verdicts.

Adapted from Dean Peters' Product-Manager-Skills (`research-synthesis` and `voice-of-customer-miner`). Licensed CC BY-NC-SA 4.0; see `THIRD_PARTY.md`.

## When to Use

- After interviews, calls, or visits and before proposing solutions
- Tickets and interviews seem to disagree
- You need opportunity statements for `opportunity-solution-tree`
- Mining reviews or forums for unmet needs and switching triggers

**When NOT to use:**

- You have no data yet: run `discovery-interviews` first
- You need statistical confidence: this is qualitative
- Usability test results: use `usability-testing`

## The Process

### Step 1: Frame the Research

Write the research question, who was sampled (role, segment, how recruited), the hypotheses held going in, and the source types. Check material is close to what people said; flag secondhand summaries.

### Step 2: Code the Notes

Break the notes into single observations, one idea each, tagged with the participant and source. Keep quotes verbatim. Never invent a quote, a participant, or a count.

### Step 3: Group by Affinity

Cluster similar observations from the data, not from your hypotheses. Name each group in the customer's own words ("the 2 p.m. rebuild"). Theme by underlying need, not by feature ("I cannot get my data where my team works", not "exports are broken").

### Step 4: Write Insights

For each group that matters, write what it means in a sentence the team could be wrong about. "Dispatchers rebuild the day by hand because they cannot see which jobs are movable" is an insight; "Dispatchers use spreadsheets" is a fact. Label each insight as interpretation.

### Step 5: Count and Size Confidence

For each theme record how many participants showed it ("6 of 8"), how strongly (unprompted, emotional, or only when asked), and where it recurs across sources. Do not convert small samples to percentages. Say whether a theme is recurring, concentrated in one thread, or isolated but vivid.

### Step 6: Look for the Opposite

Search for contradicting evidence on each insight. Report contradictions rather than smoothing them. For public sources, note each source's bias (reviewers skew negative, vendor forums skew loyal, app stores over-represent update anger).

### Step 7: Frame Opportunities and Gaps

Restate each strong insight as an unmet need in the customer's words with no solution inside ("I need to know which jobs I can move without calling the customer"). List what the research does not show and the cheapest way to learn it. Save under `## Findings` in `DISCOVERY.md`; next: `opportunity-solution-tree`.

## Supporting References

| File | Read it when |
|---|---|
| [research-synthesis-template.md](references/research-synthesis-template.md) | Steps 2-7: the synthesis document |
| [research-synthesis-example.md](references/research-synthesis-example.md) | A worked synthesis |
| [voice-of-customer-template.md](references/voice-of-customer-template.md) | Public voice sources: the snapshot schema with quality checks |
| [voice-of-customer-example.md](references/voice-of-customer-example.md) | A worked snapshot |

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "I will summarize each interview" | A summary repeats; synthesis finds the pattern. |
| "It confirms what we thought" | Confirmation is the default. Look for the opposite. |
| "75% of customers said it" | 6 of 8 interviewees is not 75% of customers. |
| "A vivid quote is a theme" | One articulate ranter is not a pattern. |
| "No need to list what we do not know" | The gaps list is what keeps the team from overreaching. |

## Red Flags

- Insights nobody could disagree with
- Themes named after features, not needs
- Counts missing, or percentages from tiny samples
- Solutions inside the opportunity statements
- Invented or paraphrased-as-quotes content
- No contradictions or gaps reported

## Verification

After synthesis, confirm:

- [ ] Observations are separated from interpretation and opinion
- [ ] Every insight traces to coded notes with participant counts
- [ ] Contradicting evidence was sought and reported
- [ ] Public-voice themes carry source bias and are marked as hypotheses
- [ ] Opportunity statements contain no solutions
- [ ] A list of what the research does not show is included
- [ ] The result is saved under `## Findings` in `DISCOVERY.md`
