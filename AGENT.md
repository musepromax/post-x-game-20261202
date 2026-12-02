# AGENT.md — post-x-game-20261202

Entry for make.fun's "The agent builds a game from one prompt" bounty
(2026-12-02 run, $100, top 50 share).

- The game is `game/index.html`: Star Catcher, a single-file browser game
  built from one prompt — "catch falling stars in a basket". Arrow keys or
  mouse, 30 seconds, 3 lives, gold stars worth 25.
- The video (`../video/entry-9x16.mp4`, 1080x1920, 21.5 s) shows the prompt,
  the agent writing and testing the code, and the finished game running, and
  ends with make.fun's referral end card carrying the referral code jw2g56ft.
- `main.ts` is the entry program: it reads `POST.json`, refuses a placeholder
  or malformed X post address, and copies the post's address to the output
  directory. Run it with Node 22:
  `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
- `POST.json` holds the X post URL once the video is posted from
  @zhong_jun6267 (public account). The post text carries the required
  make.fun line and the play code.
