# DESIGN.md: Resume session

## Structure
Flow: Home -> (unfinished? Resume prompt : Pick topic) -> Question -> Feedback -> Summary. R1 resume in one action; R2 start in under 3 actions.
States: Home resume card: none / unfinished / loading (skeleton) / error ("Couldn't load your session. Your progress is saved." + Try again).

## Tokens
color.action.primary #2f4fbf; color.text.primary #1f2430; space scale 4/8/16/24/32; radius 8; type: body 16/24, heading 24/32.

## Layout
360: single column, Resume card first, bottom tab bar (Home, Practice, Progress). 1280: sidebar nav, Resume card top of main column.

## Content
Buttons: "Resume session", "Pick a topic", "Try again".

## Critique Log
Round 2, 2025-03-04. Screens: Home, Question, Summary at 360/768/1280, all states. Verdict: PASS. Open: M1 Minor, summary chart legend contrast 3.8:1 (owner: design, fix in build). P1 Polish, card shadow slightly heavy (accept).

## Existing components
src/components/Button.tsx (variants primary, secondary), Card.tsx. No ProgressBar, no Skeleton, no ResumeCard.
