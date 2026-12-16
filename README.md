# Prediction 2030

One funny, realistic one-line prediction about the world in 2030, written to `/output/entry.txt`.

Entry for the make.fun bounty: https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1

[![make.fun](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![rank](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/vansouthrace/prediction-2030-dec16b/rank.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![reward](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/vansouthrace/prediction-2030-dec16b/reward.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)

## The line

> By 2030, you'll need a subscription to cancel your other subscriptions, and it auto-renews.

## How it works

`main.ts` (Node standard library only) creates `/output` if needed and writes the single prediction line, plus a trailing newline, to `/output/entry.txt`. The line is 91 characters, within the 160-character limit, and the program throws if it ever exceeds that limit.

## Run

```sh
node main.ts
```
