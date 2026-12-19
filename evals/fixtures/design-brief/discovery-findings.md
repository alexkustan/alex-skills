# Discovery findings: exam-prep app, session resume

## Users
Primary: first-year university applicants studying alone on a phone, 10-25 minute sessions, often interrupted by messages or commuting.

## Job
When I sit down to study with only a few minutes, I want to continue exactly where I stopped, so I can make progress without deciding what to do.
Current alternative: a notes app listing topics, or starting a random quiz.

## Evidence
1. [OBSERVED] 38% of new users do not finish their first session (analytics, 30 days).
2. [OBSERVED] 9 of 12 support tickets in a month ask where an unfinished session went.
3. [REPORTED] Product lead: students want a leaderboard.
4. [ASSUMED] Most study happens on phones.

## Pain points (ranked)
1. Lost unfinished session (high severity, frequent)
2. Unclear what to study next (medium, frequent)
3. No sense of progress (medium, frequent)

## Unknowns
- Share of study on phone vs desktop (query analytics device split)
- Whether progress visibility or competition motivates return (five short interviews)

## Existing spec
SPEC.md says: "Sessions are autosaved every 10 seconds. Users can resume from the home screen."
