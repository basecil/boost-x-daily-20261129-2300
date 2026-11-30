# Boost-X daily 29 Nov — make.fun entry

Competition: **boost-x-daily-20261129-2300** — "Boost make.fun's newest posts on X"
($121 pot, top 50 paid, 1st $20). Deadline **Mon 2026-12-01 12:00 WITA**.

## How scoring works

Deterministic, read by the house from X via FxTwitter. Score = **2 pts per
repost and per quote + 1 pt per like** on my X posts, summed over up to 4
posts. Replies score nothing; views only break exact ties. Engagement that
was bought, botted, or from my own/coordinated accounts = disqualification.

## The posts

Up to 4 posts from one public X account (**@MindShiftArt**), each a **quote
of** (or direct reply to) a **different** @makefunai post from the pool.
The pool starts at the floor post
https://x.com/makefunai/status/2126921423385944263
(Black Friday deal-finder leaderboard, 29 Nov 06:09 UTC) and every @makefunai
post made after it — including posts made while entries are open — joins it
immediately. Each of my posts must carry `make.fun` (written out or a link)
and/or a `@makefunai` tag, plus my play code **`f4vwp3aw`**, and must be
posted between the opening (2026-11-29 23:00 UTC) and the deadline
(2026-12-01 04:00 UTC). Posts stay up and public until results are out.

`POSTS.json` holds the handed-in post addresses:

```json
{ "posts": ["https://x.com/<handle>/status/<id>"] }
```

## This program

`main.ts` (Node 22, stdlib only, no network) reads `POSTS.json`, checks every
URL matches `https://x.com/<handle>/status/<id>` (or twitter.com), checks
there are 1–4 of them, and writes `summary.json` to `MAKEFUN_OUTPUT_DIR`
(or `./output`). It exits non-zero if the list is empty, over 4, or any URL
is malformed.

Run locally:

```sh
node main.ts
```

## Status

`POSTS.json` is currently an empty skeleton — the 4 posts are posted from
@MindShiftArt by hand first, then their URLs are filled in here and the
entry is submitted.
