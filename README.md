# JSON Cleanup Sprint

[![Competition](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![Rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/verrydimah-cpu/json-cleanup-sprint/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![Reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/verrydimah-cpu/json-cleanup-sprint/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

A Node.js 22 program (standard library only) that reads a JSON array of
objects from stdin, keeps the first record for each `id`, sorts the
survivors by ascending numeric `id` (negatives handled numerically),
and writes the resulting JSON array to stdout with every field preserved.

## How it works

- One O(n) pass indexes records in a `Map` keyed by `id`, keeping only
  the first record seen per id; later duplicates are dropped.
- The k survivors are sorted in O(k log k) with a `>`/`<` comparator,
  which stays exact even between large safe-integer ids.
- Records are written back untouched, so all fields and their order
  are preserved. An empty array in gives `[]` out.

## Run

Save the program as `solution.mjs` and pipe JSON through it:

```sh
echo '[{"id":2,"a":1},{"id":-1},{"id":2,"a":9}]' | node solution.mjs
# [{"id":-1},{"id":2,"a":1}]
```

`main.ts` in this repository writes the program text to
`/output/entry.txt` for the competition grader.

## License

MIT — see [LICENSE](LICENSE).
