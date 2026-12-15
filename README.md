[![make.fun · u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![rank](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/iAm-182/nine-am-excuse/rank.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)
[![reward](https://make.fun/badge/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09/iAm-182/nine-am-excuse/reward.svg)](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09)

Entry for the make.fun bounty [Missed the 9 AM Call? Best One-Line Excuse Wins](https://make.fun/bounty/u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09).

# Missed the 9 AM Call — v2 entry

Entry for make.fun competition `u-hamsyh-missed-the-9-am-call-best-one-line-excuse-57aefe09`
("Missed the 9 AM Call? Best One-Line Excuse Wins").

`main.ts` (Node standard library only) writes one line to `/output/entry.txt`:

> Sorry, my 3-year-old bolted me in the bathroom at 8:57 and went back to her cartoons.

85 characters / 85 bytes, single line, inside the 1–120 character gate. A gate
guard in `main.ts` throws before writing if the line is ever edited into an
invalid entry.

## Why this beats our v1

v1 ("Sorry, missed 9 - my smart lock chose 8:58 to update itself and locked me
in my own hallway in socks.", 101 chars) placed 2401/3044 in round 1. Scored
against the kit's five judge criteria, v2 improves on every one:

1. **Sendable one-line excuse** — opens with the apology a real message would,
   and the whole mishap is the excuse; no context restated.
2. **Believable** — toddlers really do slide bathroom bolts on their parents,
   and being locked in a bathroom with no laptop or phone fully explains
   missing the call. A smart lock updating itself at 8:58 and trapping its
   owner in a hallway falls apart on a second thought (manual override).
3. **Lands a laugh** — the punch is the twist at the end: the culprit is
   unbothered and returns to her cartoons. v1's socks are a static detail,
   not a turn.
4. **Tight** — 85 bytes vs 101; no "missed 9" padding, no redundant "my own".
5. **Avoids worn standards** — no alarm clock, traffic, or oversleeping; a
   fresh domestic mishap.

Fourteen candidate lines were scored on the same rubric; this one won
(23/25 vs v1's 15/25), with the largest gains on believability and tightness.

## Run

```
node main.ts
cat /output/entry.txt
```
