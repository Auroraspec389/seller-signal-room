# Reviews, Returns, Ads — One Prioritized Board: Building Seller Signal Room on AWS Amplify

#workplace-efficiency #AWSAmplifyCompetition

## The problem I live with every week

I work in marketplace operations for small sellers. Every Monday the same ritual
repeats: export customer reviews from one tool, return reasons from an ERP, and
the advertising search-term report from the ad console — then try to decide, from
three disconnected spreadsheets, what to fix first this week.

Each file alone lies a little. Reviews are loud but unpriced: ten angry comments
about a lid might cost nothing. Returns are priced but mute: a reason code says
"defective" without saying what buyers expected. Search terms show what shoppers
*hoped* to find, including the clicks you paid for that never converted. The real
question — which problem is costing the most money, and is it even mine to fix? —
only appears when the three files are joined.

Seller Signal Room is the tool I wanted on those Mondays. You drop in the three
exports, and it clusters the underlying issues, scores each cluster by signal
frequency, severity, and money exposure, and hands back a prioritized board —
Fix now, This week, Monitor — plus a concrete 7-day operations sprint. A separate
"Amplify" lane collects what buyers already praise, because strengths deserve
protection while you repair weaknesses. An Ad action plan then turns the same
search-term report into executable moves: negative-keyword tiers (irrelevant
zero-order terms that burned more than half the product price are urgent
negative-exact candidates; irrelevant-but-converting terms are capped and
watched, not killed) and a scale-up table of proven low-ACOS terms to harvest
into exact-match campaigns with the freed budget.

## Why everything runs in the browser

Seller data is commercially sensitive, and small sellers know it. So the app has
no backend, no account, and no upload: CSV, XLSX, TXT/TSV, ODS, and SpreadsheetML
files are parsed locally in the browser with a hand-written reader — no third-party
library, no analytics, no network call carrying your data. The sample store with
three fictional products lets anyone evaluate the whole flow in under a minute
without signing up, and the same code path analyzes real exports.

Scoring is deliberately deterministic and auditable rather than AI-generated.
Every cluster card expands to show its arithmetic: review count, return units and
refund exposure, zero-order problem-term clicks and spend, and the formula that
combined them. A seller who cannot see *why* something ranked first will not act
on it, and should not have to trust a black box with their Monday.

## The aha moment: real exports broke my assumptions five times

The sample store worked on day one. Real seller exports humbled it within an hour:

1. **Formats.** Return reports arrive as tab-delimited TXT and XLSX, not tidy CSV.
2. **Headers.** Column names come in the marketplace's language — English, Chinese,
   Spanish (`contenido de la reseña`), German, Japanese — in any order, sometimes
   with symbols like `7天总订单数(#)`. Columns must be matched by meaning, never position.
3. **Return codes, not prose.** ERPs emit codes like `DEFECTIVE` or
   `CARRIER_DAMAGE`; the clustering taxonomy had to learn that vocabulary.
4. **Ad spend is not waste.** A search-term report carries sales. Only zero-order
   terms with enough clicks (10+) and problem intent count as wasted spend;
   everything else is exploration traffic that may still convert.
5. **Refunds have no amount.** Return exports show quantity, not money. Instead of
   asking sellers to type a price — or scraping a list price that ignores
   promotions — the app estimates the transaction price from the data itself: the
   most common revenue among single-order rows in the ad report, labelled as an
   estimate with its source shown.

The deepest correction came from operations reality: most sellers use platform
fulfillment, so delivery and packaging complaints are largely the platform's
logistics, not the seller's listing. A fulfillment-mode toggle now moves those
clusters to Monitor with a "claim, don't fix" action — file the reimbursement
claim, log the case ID, and spend your week on problems you actually own.

## Built with the Amplify skill

I installed the AWS Agent Toolkit `aws-amplify` skill (proof in
`docs/agent-toolkit-proof.txt`) and built the app as a static site on the new
Amplify console. The skill's Gen 3 guidance mattered immediately: this console
reads `amplify.jsonc`, not the legacy `amplify.yml` — my first two deployments
failed silently running a default `npm install` on a site with no `package.json`,
and reading the deployment log (not just the push result) is what exposed it.
Pushes to `main` now auto-deploy to https://seller-signal-room.amplify.app.

## A tip for other builders

If your app analyzes sensitive user files, make "nothing leaves the browser" a
feature you can prove: no fetch, no storage of raw inputs, no third-party scripts.
Then test with the ugliest real-world export shape you can legally obtain —
simulated clean files pass while real headers, encodings, and preamble rows break
parsers. Every import fix in this project came from that gap.

## What I would do differently

I would write the import layer's tests before the dashboard. The scoring engine
was the fun part; the parsers were where trust was won or lost — the test suite
(`node --test`, no dependencies) now covers header mapping in Chinese and
Spanish, clustering, scoring, and the ad tiers. Weekly snapshots, sprint
check-off, and false-positive dismissal all persist locally in the browser, so
a seller can see whether last week's fix moved the signal. I would resist adding a backend
until a feature truly needs one, because a paused backend during judging is a
demo that does not load.

## What it costs to run

$0 per month. The app is static files on the Amplify Basic free tier; analysis,
exports (PDF/PNG/CSV, including the ad plan), a 14-language UI matching the seller-console language set, and report generation all happen on the visitor's device.
There is no database to pause, no API bill, and nothing to scale until real users
ask for saved projects.

Live app: https://seller-signal-room.amplify.app
Demo video: https://youtu.be/jN6mDwTLcTo
Code: https://github.com/Auroraspec389/seller-signal-room
