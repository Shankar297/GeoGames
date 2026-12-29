# Game Mechanic: Map Location

## Overview
The player is prompted with a target entity name (e.g. "Find France" or "Where is Madagascar?") and must click on the corresponding map polygon.

## Lifecycle States
1. **Ready / Instructions**: Displays prompt, game title, and total question count.
2. **Question Active**: Current target entity highlighted in HUD. Map is interactive with hover highlights.
3. **Correct Answer**: Target polygon flashes green (#22c55e), audio chime triggers, score increments, streak advances. Next question is loaded after 400ms.
4. **Incorrect Answer**: Clicked polygon flashes red (#ef4444) with label of incorrect entity. Player has up to 3 attempts before target polygon pulses gold (#eab308) to reveal answer.
5. **Completion**: Results summary displaying accuracy percentage, time taken, correct on first try, and star rating (1 to 3 stars).
