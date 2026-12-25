# Impact score v1 (Gemini, validated by Muse 2026-12-25)

Impact Score = (Signal Frequency × Severity Weight) + (Revenue Exposure USD / 25)
- Signal Frequency = review count + return count + zero-order problem-term clicks / 20
- Severity Weight = 1–5 from taxonomy
- Revenue Exposure = cluster refund total + wasted ad spend (all zero-order spend in cluster)

Bands: Fix now ≥100 · This week 40–99 · Monitor <40.
CL10 Positive Delight is excluded from the fix queue; it feeds an "Amplify" lane instead.

Validated on P01 (NorthLoop TrailFlask 750, fictional, $24.95):
- CL02 Durability & Hardware: freq 46.25, score 265.35 → Fix now
- CL07 Compatibility: 62.98 → This week
- CL06 Odor & Material: 40.91 → This week
- CL03 Packaging 21.99, CL01 Sizing 14.99, CL04 Instructions 14.00, CL05 Performance 10.00 → Monitor
All CSV row counts (10/25/10/20), cluster references, refund totals and revenue = orders × 24.95 verified by script.
Sample data saved in data/sample/.
