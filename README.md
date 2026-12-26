# Seller Signal Room

**Reviews, Returns, Ads — One Prioritized Board**

Built for the AWS Amplify Your Ideas Competition (#workplace-efficiency).

**Live demo:** https://seller-signal-room.amplify.app — no sign-up, click
**Try the sample store**. **Demo video:** https://youtu.be/jN6mDwTLcTo

Solo marketplace sellers and small ops teams jump between three consoles every week:
customer reviews, return reasons, and advertising search terms. Each one alone is
noise. Seller Signal Room joins all three, clusters the underlying issues, scores
their impact with a transparent deterministic formula, and turns the result into a
prioritized 7-day operations sprint: **Fix now / This week / Monitor**.

## How it works

1. Click **Try the sample store** — fictional data loads instantly, no account needed.
2. See issue clusters with evidence from all three signal types, impact scores with
   the exact formula and inputs shown, and a ranked priority queue.
3. Or paste CSVs / upload CSV or XLSX exports (reviews, return reasons, ad
   search terms) — including SellerSprite review exports, ERP return exports,
   Amazon return reports, and Amazon Ads search-term reports, with English or
   Chinese headers. Parsing (including a hand-written local XLSX reader) and
   analysis happen in your browser; your data never leaves your machine.
   Search terms are aggregated across dates/campaigns. If the return export
   has quantity but no refund amount, refunds are estimated at the most
   common single-order price from the ads report (manual/ASIN price override
   available), and labelled as estimated.
4. Act on the **Ad action plan**: negative-keyword tiers (urgent negative-exact
   for irrelevant zero-order terms, watch-and-cap for irrelevant-but-converting,
   bid-down candidates for high-ACOS relevant terms) and a scale-up table of
   proven low-ACOS terms to fund with the freed budget.
5. Drag frequency/money **weight sliders** to re-rank live, copy an evidence
   summary per cluster, check off the 7-day sprint, dismiss false positives,
   and save weekly **snapshots** to see score deltas — all persisted locally.
6. Export PDF/PNG/CSV/Markdown reports (board + ad plan + sprint).
7. UI in **14 languages** (the seller-console language set); import headers in
   English, Chinese, Spanish, German, French, Italian, Portuguese, Japanese.

## Impact score (deterministic, inspectable)

```
Impact Score = (Signal Frequency × Severity Weight) + (Revenue Exposure USD / 25)
Signal Frequency  = review count + return count + zero-order problem-term clicks / 20
Severity Weight   = 1–5 from the published cluster taxonomy
Revenue Exposure  = cluster refund total + problem-term spend (zero orders, 10+ clicks)
```

Bands: Fix now ≥ 100 · This week 40–99 · Monitor < 40.
Positive-delight signals feed a separate "Amplify" lane instead of the fix queue.

## Data & privacy

All sample data is fictional (e.g. "NorthLoop TrailFlask 750"). No real brands,
marketplaces, or company data are used anywhere in this project. User CSVs are
processed locally in the browser by default.

## Cost

Designed to run at **$0/month** on the AWS Amplify Basic (free) plan: static
hosting, local-first analysis, no paid AI API in the core loop.

## AWS Agent Toolkit

Built with the `aws-amplify` skill from the AWS Agent Toolkit.
Installation proof: [docs/agent-toolkit-proof.txt](docs/agent-toolkit-proof.txt)

## Status

Work in progress for the competition (submission target 2027-01-13).
Project brief: [docs/PROJECT_BRIEF.md](docs/PROJECT_BRIEF.md)

## Tests

```bash
node --test tests/core.test.mjs
```

7 tests cover sample-store shape, scoring, FBA responsibility banding,
CSV parsing, Chinese/Spanish header mapping, keyword clustering, and
ad negative-tier/scale-up logic. No dependencies.
