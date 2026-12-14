# 云海星棋 · Cloudsea Starfall Tactics

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/mmbyxxxyds-ctrl/cloudsea-starfall-tactics-20261214/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/mmbyxxxyds-ctrl/cloudsea-starfall-tactics-20261214/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

Built for make.fun's ["Make the best turn-based tactics game" bounty](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600).

Five star-wardens — a sword warden, a star archer, a comet mage, a moon
healer and a crane rider — hold the cloudsea terraces against the Eclipse
Host across three battles: dawn over the cloudsea, a star-river crossing,
and the Eclipse Terrace, where the Eclipsed King waits.

## How to play

Open `game/index.html` in any desktop browser. No network, no build step.

- **Turn order:** everyone acts in SPD order — the strip at the top shows
  who is next. The crane rider strikes first; brutes lumber last.
- **Move, then act:** click a blue tile to move (red rim = strike reach),
  then click a red-ringed foe. The panel forecasts damage and counterattacks.
- **Terrain matters:** pinewood and ruins give DEF +2, starpeaks +3, moon
  shrines heal heroes each round, and only the crane rider crosses the
  star river — bridges become chokepoints.
- **Signature skills (E):** Whirlwind, Piercing Star, Meteor, Moonwell and
  Gale Dive, each on a 3-round cooldown. The gold ★ means ready.
- **Counterattacks:** a surviving foe in range hits back at 75%. Archers
  cannot counter up close; the healer mends instead of attacking.
- **Keys:** arrows/WASD + Enter, Tab cycles foes, Space waits, Esc undoes
  the move, H help, M mute. Mouse works for everything too.
- Three difficulties, wardens level up between battles, star ratings for
  fast, clean victories.

## Tech

Single-file HTML5 canvas game: every sprite is drawn in code, every sound
synthesised with WebAudio. Enemy AI scores every reachable tile for damage,
kills, counter-risk, terrain and danger. `main.ts` (Node 22+, standard
library only) copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` via the vendored `vendor/makefun-game.ts`.

MIT licensed. All names, art, and code are original.
