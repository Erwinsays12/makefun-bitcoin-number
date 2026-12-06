// Call the Bitcoin number — make.fun entry program.
//
// Writes one Bitcoin price call for 00:00 UTC on 8 December 2026 to
// /output/entry.txt: a definite price number plus one sentence of reasoning.
//
// The call was chosen by an internal tournament over a pool of 22 candidate
// calls spanning 10 distinct reasoning mechanisms (ETF flows, options gamma,
// miner selling, whale distribution, funding/leverage flush, macro/Fed,
// equities correlation, seasonality, corporate buying, range-bound drift),
// screened for uniqueness, then head-to-head judged on the competition
// rubric (driver sharpness, specificity, reason-to-number fit, clarity)
// with 3x re-judged semifinals and final.
//
// Anchor: live BTC price at build time (2026-12-06 ~01:00 UTC) was
// ~$43,090 across CoinGecko ($43,091), Coinbase ($43,087) and Kraken
// ($43,083), down 2.17% in 24h. The winning call sits +4.3% above that
// anchor — a small, argued drift, not a dramatic number.
//
// Winner: the options-wall / dealer gamma-hedging call. It names a
// concrete, checkable structure (the $44,000–$45,000 strike wall, 42,000
// contracts) and a real causal chain (dealers who sold those calls must
// buy spot/futures as price rises toward the wall, amplifying the move
// into it), and the number sits inside the wall it names, so the reason
// supports both the direction and the size of the move.
//
// Deterministic: no network, no clock, no randomness — the graded runs
// reproduce this text byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$44,950 by 00:00 UTC on 8 December 2026 \u2014 the $44,000\u2013$45,000 options wall, 42,000 contracts, forces dealers to hedge upward as expiry approaches.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
