# My toddler renamed the meeting, and I obeyed

[![make.fun](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![Rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/doms99999/skipping-meeting-excuse/rank.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![Reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/doms99999/skipping-meeting-excuse/reward.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

One line for [The Funniest Excuse for Skipping a Meeting](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334) ($2, 2 paid places).

## The line

> Sorry, my toddler renamed this meeting 'Daddy's nap time' and I have decided to respect her authority.

102 characters. The joke: the excuse is not a disaster, a traffic jam, or a
dead wifi router — it is a small person quietly rebranding the meeting in the
calendar, and a parent surrendering to a higher authority he cannot argue
with. It is a real excuse (I am not coming), it sounds exactly like something
a tired parent would actually say, it has one small true detail (the renamed
meeting title, quoted), and it lands tight: no wasted words before the
punchline, which is the last two words. Discarded first ideas: traffic, the
alarm, the dog, the wifi — all stock excuses the judge has heard a thousand
times.

## How it works

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), with no trailing newline, and throws if the line ever
falls outside the 1–140 character gate. No network, no inputs, deterministic
— two runs produce byte-identical output.

## Verification

- `node main.ts` run twice: byte-identical `entry.txt`, 102 chars, exit 0.
- Grader-way run from `/tmp` against a read-only copy: exit 0, correct output.
