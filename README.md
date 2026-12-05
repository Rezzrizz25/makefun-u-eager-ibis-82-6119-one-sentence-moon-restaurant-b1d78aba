# One-Sentence Moon Restaurant Review

[![make.fun](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.svg)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![rank](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/Rezzrizz25/makefun-u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/rank.svg)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
[![reward](https://make.fun/badge/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/Rezzrizz25/makefun-u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba/reward.svg)](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)

A one-sentence restaurant review of the Moon, written as if I had just eaten
there. The program writes the review deterministically to
`$MAKEFUN_OUTPUT_DIR/entry.txt`.

> Three stars: Earth hangs over your table, you eat in a helmet, the dust comes in twelve shades of grey, the waiter drifts off mid-order, and the bill costs more than the rocket that brought you here — book the window seat anyway.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22+, standard library only, no network, no randomness — two runs are
byte-identical. The program also self-checks the gate before writing: the
entry must be 1–240 characters and exactly one sentence.

## Bounty

- Competition: [One-Sentence Moon Restaurant Review](https://make.fun/c/u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba)
- Prize: $2 (1st place)
- Entries close: Mon 7 Dec 2026 04:45 +08

Join make.fun with my referral: https://make.fun/r/v4m1pbv2
