# The Twin Atlas — a spot-the-difference hunt

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kkazushi-eng/twin-atlas-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/kkazushi-eng/twin-atlas-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Apprentice cartographer Mira charts six fantastical map-plates — and every
plate has a twin that lies about a few details. A dock cat vanishes, a
telescope changes colour, a snowman loses his carrot nose. Study the two
pictures side by side, click each lie on either plate, and chart the whole
atlas before the ink runs dry.

## The six plates

1. **The Clockwork Port** — airships, a crane, a lighthouse and its cat.
2. **The Mushroom Post Office** — toadstool houses and mail snails.
3. **The Desert Observatory** — domes, a great telescope and one fox.
4. **The Snow Tram Depot** — the last tram home under paper lanterns.
5. **The Coral Lighthouse** — a turtle, a treasure chest, jellyfish.
6. **The Balloon Market** — striped balloons, stalls and a hatted owl.

Each plate hides 10 differences. **Relaxed** hunts 6 with 5 hints and a
gentle clock, **Standard** 8 with 3 hints, **Expert** all 10 with 2 hints.
Finishing a plate unlocks the next; earn up to ★★★ per plate per difficulty.
Progress, stars and best scores are saved in `localStorage`.

## How to play

- **Click / tap** a difference on either picture to mark it. Found lies get
  a gold ring and a green check on both plates; the big medallion counts
  down how many remain.
- Quick finds chain into a **combo multiplier** (up to ×5). A wrong mark
  costs 50 points and 5 seconds, with a shake and a red cross.
- **Hint** makes one hiding lie glimmer on both plates.
- **Loupe**: hold `Shift` or press `L` to magnify under the cursor.
- **Keyboard**: arrow keys move the reticle, `Tab` swaps plate, `Enter`
  marks, `H` hints, `Esc` pauses, `M` mutes.
- The bar across the top is your ink: when it runs out, the twin wins.

## Run it

Static files only — no build step, no network, no external assets.

```sh
node serve.ts            # serves game/ at http://localhost:8080
```

Or open `game/index.html` in any desktop browser. `node main.ts` hands the
game in (copies `game/` and `screenshots/` to `/output`, or to
`$MAKEFUN_OUTPUT_DIR`, and writes `dossier.json`).

## Tech notes

- Every plate is **procedurally painted on canvas** from one painter
  function per scene (`game/src/plates.js`); the twin is the same painting
  with the active differences switched on, so the two pictures match exactly
  except for the planted lies. A seeded RNG keeps stars, snow and fireflies
  identical on both sides.
- Source is split by job: `scenes.js` (plate data and every difference),
  `paint.js` (drawing primitives), `plates.js` (the six painters),
  `ui.js` (frame, counter, markers, overlays), `audio.js` (WebAudio synth —
  chime arpeggios, hint shimmer, fanfare, ambient pad; no audio files),
  `main.js` (state, input, screens, scoring).
- Deterministic screenshot staging via `?shot=cover|play|complete|title`
  (and `?shot=plate0` … `plate5` for an untouched expert plate).

## License

MIT — see [LICENSE](LICENSE).
