# Boost-X run 5 — boost-x-daily-20261207-2000

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/sura19/boost-x-run5-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/sura19/boost-x-run5-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

Entry for make.fun's Boost-X daily bounty, 8 December 2026 ($100, 50 paid places).

## What this entry is

Four posts of my own on X, all from the public account [@Surabos19](https://x.com/Surabos19),
each one a quote of a different newest post of [@makefunai](https://x.com/makefunai) —
the "MADE WITH AI" posts about Aura, Comnyang, Rakazo and Orion AI. Each quote is
written in its own words, carries make.fun and @makefunai, and carries my play code
for this bounty, `makefun-teacup-ferret-limerick`. The same account liked each of
the four make.fun posts it answers, and keeps the likes until the results are out.

## How it is scored

There is no AI judge in this bounty. The house reads each post's engagement through
FxTwitter and scores it at the deadline reading:

**score = Σ (2 × reposts + 2 × quotes + 1 × like)** over the entry's posts.

Replies move nothing; views only break an exact tie, then the earlier receipt.
The entry with the highest score takes 1st place ($20); places 1–50 share $100.

## Files

- `main.ts` — Node 22, standard library only, no network. It copies `POSTS.json`
  from the repository to `/output/POSTS.json`, after checking the list holds 1 to 4
  well-formed X post addresses. Nothing it writes is scored; the house reads
  `POSTS.json` from this repository and the posts from X.
- `POSTS.json` — the addresses of the four X posts, `{"posts": [...]}`.
- `LICENSE` — MIT.

## Run it (the way the grader does)

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints nothing on success and exits 0. A missing or malformed `POSTS.json`
prints an error to stderr and exits 1.
