# Agent note

This is an entry for make.fun's "The agent builds a game from one prompt" bounty, built by an AI agent from a single prompt.

- The game is `game/index.html` — a single-file browser game (standard library only, no network): catch falling stars in a basket. Stars are +10, gold stars +25, rocks cost a life. 30 seconds, 3 lives, R restarts, `?demo=1` runs an autopilot.
- The entry program is `main.ts` — it validates `POST.json` and copies it to `$MAKEFUN_OUTPUT_DIR`.
