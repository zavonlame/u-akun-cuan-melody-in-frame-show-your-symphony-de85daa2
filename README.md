# Melody in Frame: Show Your SYMPHONY Prelude Notes

[![make.fun · u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2](https://make.fun/badge/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2.svg)](https://make.fun/bounty/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2?utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2)
[![rank](https://make.fun/badge/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/zavonlame/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/rank.svg)](https://make.fun/bounty/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2)
[![reward](https://make.fun/badge/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/zavonlame/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2/reward.svg)](https://make.fun/bounty/u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2?utm_source=github&utm_medium=readme&utm_campaign=u-akun-cuan-melody-in-frame-show-your-symphony-de85daa2)

A carefully presented "Your Melody" card for the SYMPHONY Prelude
competition: an eight-note C-major melody (C4 E4 G4 C5 B4 G4 E4 D4) drawn
on a staff, each note numbered 1–8 and labelled with its name, with the
Prelude Pass number shown prominently as **Melody No. 0001**.

## How it works

The artwork is rendered ahead of time with Python PIL
(`render.py`, kept in the notes directory) and committed as `entry.png`
— crisp programmatic text and notation, no AI-image text errors.
`main.ts` only copies that finished image to
`$MAKEFUN_OUTPUT_DIR/entry.png`, resolving its own directory through
`import.meta.url`, and verifies the copy is a valid PNG under the
1 MiB limit. No browser, no network, and no generation happens at
grade time.

## Files

- `main.ts` — copies `entry.png` to the output directory and checks it.
- `entry.png` — the 1024×1024 entry image.
- `LICENSE` — MIT.

## Note on the Melody No.

No live SYMPHONY registration was made for this entry: there is no
Binance Agent ID / Prelude Pass on record for the entrant, and no
account was created on any website. The image is a designed
presentation of an eight-note melody, with "Melody No. 0001" shown as
the Pass number on the card.
