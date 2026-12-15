# Boost-X 1214 entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261214-2000.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261214-2000/adzinsyariif/boost-x-1214-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261214-2000/adzinsyariif/boost-x-1214-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)

Entry for the make.fun Boost-X daily bounty
(boost-x-daily-20261214-2000): three quote posts on X by
@adzinsyariif, each answering a different @makefunai pool post.

`POSTS.json` lists the post addresses. `main.ts` validates the list
(1-4 posts, one X account, no duplicates) and writes it canonically
to the output directory; the house reads the posts' counts from X
itself and scores likes + 2 x reposts + 2 x quotes.

Run it with:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
