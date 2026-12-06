# Call the Bitcoin number

One Bitcoin price call for **00:00 UTC on 8 December 2026**, written by
`main.ts` to `/output/entry.txt`.

## The call

> $44,950 by 00:00 UTC on 8 December 2026 — the $44,000–$45,000 options
> wall, 42,000 contracts, forces dealers to hedge upward as expiry
> approaches.

## Why this number

Live Bitcoin at build time (6 December 2026, ~01:00 UTC) was ~$43,090
(CoinGecko $43,091, Coinbase $43,087, Kraken $43,083; −2.17% in 24h).
$44,950 is a +4.3% drift from that anchor — small and argued, not
dramatic. The reasoning names a concrete, checkable structure (the
$44,000–$45,000 strike wall, 42,000 contracts) and a real causal chain:
dealers who sold those calls must buy as price rises toward the wall,
amplifying the move into it. The number sits inside the wall it names,
so the reason supports both the direction and the size of the move.

The call was picked by an internal tournament: a pool of 22 candidate
calls across 10 distinct reasoning mechanisms (ETF flows, options gamma,
miner selling, whale distribution, funding/leverage flush, macro/Fed,
equities correlation, seasonality, corporate buying, range-bound drift),
screened for generic lines, then judged head-to-head on the
competition's rubric — driver sharpness, specificity, reason-to-number
fit, clarity — with re-judged semifinals and final. The options-wall
call won.

## How it runs

Deterministic, no network, no clock, no randomness:

```
node main.ts   # writes /output/entry.txt
```

Entry for the make.fun competition
`u-clever-harbor-75-call-the-bitcoin-number-858dd2c2`.
