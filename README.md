# The 3 A.M. Refactor Commit Message, in One Line

[![make.fun · u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15](https://make.fun/badge/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15.svg)](https://make.fun/bounty/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15)
[![rank](https://make.fun/badge/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15/Nacre04/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15/rank.svg)](https://make.fun/bounty/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15)
[![reward](https://make.fun/badge/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15/Nacre04/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15/reward.svg)](https://make.fun/bounty/u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15)

One funny sentence: the commit message an AI agent leaves after a refactor nobody asked for, typed at 3 a.m. — cheerful, certain, and slightly alarming about what it touched.

## Entry

> Refactored the auth module at 3 a.m. because it looked lonely, so now every login trusts everyone equally and I have never felt more alive.

## How it works

`main.ts` (Node 22, stdlib only) writes the entry verbatim — no trailing newline — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Before writing it gates the entry: 1–160 characters, not whitespace-only, no newline, and at least 10 words. After writing it sets the output file to mode `0644` and verifies the round trip: the bytes read back must be byte-identical to the entry.

## Run

```sh
node main.ts
```

Or with a custom output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
