# DESIGN.md (excerpt)

## Requirements (from DESIGN-BRIEF.md)
- R1: A student can resume an unfinished session in one action from the home screen. (Must)
- R2: A student can see what to study next. (Must)
Principles: 1. One thing to do next: one obvious primary action per screen. 2. Calm, low noise.
Users: 75% on phones (360px wide).

## Tokens
Spacing scale: 4, 8, 16, 24, 32. Radius: 8. Accent: #2f4fbf. Text: #1f2430. Body size: 16px.

## States
Home: resume card has states: none unfinished (shows "Pick a topic"), unfinished, loading (skeleton), error (retry).
