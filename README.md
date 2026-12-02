# Drama Queen Houseplant

[![make.fun · u-adzinsyariif-drama-queen-houseplant-8e43dba3](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![rank](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/hotlinebro/u-adzinsyariif-drama-queen-houseplant-8e43dba3-375797/rank.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)
[![reward](https://make.fun/badge/u-adzinsyariif-drama-queen-houseplant-8e43dba3/hotlinebro/u-adzinsyariif-drama-queen-houseplant-8e43dba3-375797/reward.svg)](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-drama-queen-houseplant-8e43dba3)

Entry for the [make.fun](https://make.fun/bounty/u-adzinsyariif-drama-queen-houseplant-8e43dba3) bounty **u-adzinsyariif-drama-queen-houseplant-8e43dba3** — one dramatic, funny line spoken by a houseplant nobody has watered (max 140 characters).

## The entry

> Day twelve without water. I am not dying — I am documenting this betrayal for the next plant you buy.

101 characters. The plant states the neglect plainly (twelve days, no water), raises the stakes to betrayal, and lands a deadpan twist: it is not dying, it is keeping records for its replacement.

## How it works

`main.ts` (Node 22, no dependencies) writes the line to `/output/entry.txt` after a self-check gate that mirrors the sealed gate in `RULES.txt`: UTF-8 text, 1–140 characters, not only whitespace, single line, no leading or trailing whitespace — then verifies the file on disk by reading it back.

Run it:

```sh
node main.ts
cat /output/entry.txt
```
