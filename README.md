# FirstKeep — 1 Map pass keeps the first JSON record per ID, 1 numeric sort orders the survivors

![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)
![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/TanZhiYu98/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/rank.svg)
![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/TanZhiYu98/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reward.svg)

Entry for the make.fun bounty: https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88

`main.ts` writes a short Node 22 CommonJS program to `/output/entry.txt`. That program reads a JSON array of objects from stdin and drops later records that repeat an `id`, keeping the first one in input order. It then sorts the survivors by ascending numeric `id` and prints compact JSON with no trailing newline.

## How to run

```sh
node main.ts                                  # generates /output/entry.txt
echo '[{"id":2},{"id":1},{"id":2,"x":1}]' | node /output/entry.txt
# [{"id":1},{"id":2}]
```
