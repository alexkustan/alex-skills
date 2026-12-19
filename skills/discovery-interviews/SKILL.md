---
name: discovery-interviews
description: Plans customer discovery interviews, covering the research goal, who to talk to, interview method, past-behavior questions with follow-ups, leading-question traps to avoid, consent, and success criteria. Use when you need to learn about customers' real problems and behavior before solutions exist, when validating a problem with people, or before synthesizing research.
license: CC-BY-NC-SA-4.0
---

# Discovery Interviews

## Overview

Customers are poor at predicting what they would buy and good at telling you what they did last time. A discovery interview collects specific past behavior: the last time the problem happened, what they tried, what it cost, what they did next. Bad interviews pitch, lead, and ask for opinions; they produce polite agreement and no evidence.

This skill produces the interview plan and guide. Running the interviews is human work. Synthesis follows in `research-synthesis`.

Adapted from Dean Peters' Product-Manager-Skills (`discovery-interview-prep`). Licensed CC BY-NC-SA 4.0; see `THIRD_PARTY.md`.

## When to Use

- Learning how people handle a problem today
- Validating that a problem is real and painful before solving it
- Preparing for switch or churn interviews
- Before `jobs-to-be-done` or `opportunity-solution-tree` when evidence is thin

**When NOT to use:**

- Testing a design with tasks: use `usability-testing`
- You only need public customer voice: use `research-synthesis`
- Clarifying the request with the requester: use `interview-me`

## The Process

### Step 1: State the Research Goal

One sentence on what you need to learn and the decision it informs ("Do freelancers lose time reconciling invoices, and how do they cope?"). Write the hypotheses you hold so synthesis can check them instead of confirming them.

### Step 2: Choose Who to Talk To

Define the segment by behavior and context, not demographics alone, and include people who left, never adopted, or use an alternative. Set a target (about 5-8 per segment) and how you will reach them. Exclude people close to the product when possible.

### Step 3: Choose the Method

- **Problem exploration or validation:** stories about the last time the problem occurred
- **Jobs-to-be-done or switch interviews:** what triggered a change, what alternatives were considered, what pulled and pushed
- **Existing-product feedback:** specific recent use, not general satisfaction

### Step 4: Write the Guide

- **Opening (about 5 min):** purpose, "this is not a sales call", consent to record and take notes
- **Core (30-40 min):** 5-8 open questions about specific, recent behavior. For each, prepare a follow-up and write the leading version you will avoid. Examples: "Tell me about the last time you [problem]." "What did you try?" "Walk me through what you did step by step." "What happened next?" "What does that cost you in time or money?"
- **Closing (about 5 min):** summarize, check you understood, ask who else to talk to, thank them

### Step 5: Prepare for Bias

Watch for confirmation bias ("Don't you think X is a problem?"), hypotheticals ("Would you pay for...?"), pitching disguised as research, yes or no questions, and taking feature requests literally. Replace each with a request for a story or a past action. Wishes and magic-wand answers are weak evidence; ask why and what they actually did.

### Step 6: Set Success Criteria

You succeed when you hear specific stories with dates, details, and costs, not generic complaints; when at least some participants contradict your hypotheses; and when you can quote them. Decide in advance when you have heard enough (patterns repeat with no new themes).

### Step 7: Hand Off

Give the user the plan, a logistics checklist (scheduling, recording consent, note-taking roles), and the instruction to bring back notes or transcripts. Never fabricate participants or answers. Save the plan in `DISCOVERY.md` under `## Interviews`.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "Ask them what they want" | They will tell you a feature. Ask what they did. |
| "A quick pitch gets better reactions" | It gets politeness, not truth. |
| "Talk to our best customers" | They are the least likely to show you problems. |
| "Five interviews prove it" | They show patterns, not proof. State the sample. |
| "We do not need a guide, we will wing it" | Unprepared interviews lead the witness. |

## Red Flags

- Questions that start with "Would you" or "Don't you think"
- A guide with no follow-ups or traps listed
- Only friendly participants
- The goal is to confirm an idea
- Notes with opinions and no stories
- Fabricated or assumed participant answers

## Verification

After preparing interviews, confirm:

- [ ] The goal names the decision it informs
- [ ] Participants are defined by behavior and include non-users or leavers
- [ ] Core questions are about specific past behavior with follow-ups
- [ ] Leading-question traps are listed and avoided
- [ ] Consent and recording are handled
- [ ] Success criteria and a stopping rule exist
- [ ] No answers or participants were invented
- [ ] The plan is saved in `DISCOVERY.md`
