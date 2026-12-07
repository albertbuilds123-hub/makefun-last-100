# What You'd Do With Your Last $100

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/albertbuilds123-hub/makefun-last-100/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/albertbuilds123-hub/makefun-last-100/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)

An entry for the [What You'd Do With Your Last $100](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 6 paid places.

`main.ts` (Node 22, standard library only) writes one line to
`/output/entry.txt`: exactly what I would spend my last hundred dollars
on and why, in 141 characters:

> I'd spend my last $100 on a second-hand espresso machine, because if I'm going broke, I'm going broke caffeinated and employable at any café.

The $100 buys a skill, not a thing: anyone who can pull a decent shot is employable at any café in any city.

Before writing, the program checks the line against the gate (UTF-8 text,
1 to 280 characters, not only whitespace), and reads the file back to
confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
