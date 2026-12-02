# Boost make.fun's newest posts on X — entry by @falken21

[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/Falken21/boost-x-daily-20261201-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/Falken21/boost-x-daily-20261201-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

Entry for the make.fun bounty **boost-x-daily-20261201-0600**
("Boost make.fun's newest posts on X").

The entry is a set of posts on X by **@falkenfikran**, each one a quote of a
different post by @makefunai from the bounty's pool, each carrying make.fun,
the @makefunai tag and the account's play code (`makefun-stairs-glade-pond`)
in its own words:

| # | Our post | Quotes |
|---|----------|--------|
| 1 | https://x.com/falkenfikran/status/2127955864711839934 | Dialed — 50M+ plays (2127627216611860688) |
| 2 | https://x.com/falkenfikran/status/2127955931652886844 | Suika Watermelon Game — $25K (2127164702958498053) |
| 3 | https://x.com/falkenfikran/status/2127955991329374529 | CiteSure — sold for $375K (2127569594709884952) |
| 4 | https://x.com/falkenfikran/status/2127956070354329998 | best-game-01 results (2127165006102057234) |

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the bot
directory to the output directory and exits 0 — the house reads the posts
themselves from the repository and their counts from X, so nothing the
program writes is scored.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## License

MIT — see `LICENSE`.
