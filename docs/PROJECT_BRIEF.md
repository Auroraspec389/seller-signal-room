# Seller Signal Room — Project Brief

Competition: AWS Amplify Your Ideas
Category: #workplace-efficiency
Internal submission target: 2027-01-13 (Asia/Shanghai)
Official deadline: 2027-01-15 23:59 PT / 2027-01-16 15:59 Asia/Shanghai

## One-line pitch
Seller Signal Room turns scattered marketplace reviews, return reasons, and ad search terms into one prioritized 7-day operations sprint, so a solo seller or small ops team knows what to fix first and why.

## Problem
Marketplace operators export three disconnected signals every week:
- customer reviews (what buyers complain about),
- return reasons (what actually costs money),
- ad search terms (what shoppers intended to buy).

Reading them separately wastes hours and hides the connection: the same defect can appear as a 2-star review, a return reason, and wasted ad spend at once.

## Core experience (judge path, no sign-up required)
1. Landing page explains the problem in one screen with a "Try the sample store" button.
2. Sample dataset loads instantly (fictional store, clearly labelled simulated data).
3. Dashboard shows:
   - Signal clusters (e.g. sizing confusion, battery life, packaging damage) with evidence counts from each source.
   - Impact score per cluster with a transparent formula (frequency × severity × revenue exposure).
   - Priority queue: Fix now / This week / Monitor.
   - 7-day action sprint generated from the top clusters (listing copy fix, image brief, negative keywords, QC check, support macro).
4. User can paste/upload their own CSVs; parsing happens in the browser, nothing is uploaded unless they save a project.
5. Signed-in users can save projects to Amplify Postgres with row-level security and share a read-only report link.
6. Export the sprint as Markdown/CSV.

## Why deterministic scoring (not a paid AI API)
- $0 running cost on Amplify Basic; demo never fails because an API key ran out.
- Every score is explainable to judges and users; no black box.
- Seller data stays private by default (browser-side parsing).
- The article can honestly describe the trade-off and the "aha": joining three weak signals beats summarising one strong one.

## Data safety rules
- Only simulated or user-provided data. No employer/company data, no marketplace logos or screenshots in app, repo, article, or video.
- Sample store is fictional; label it in UI and README.
- Redact any personal data in screenshots.

## Compliance checklist
- [ ] Builder Center profile created by Yang with real identity details
- [ ] AWS account on Amplify Basic free tier; no paid plan, no card unless AWS requires verification
- [ ] Amplify skill installed via AWS Agent Toolkit before app code; proof log committed to docs/agent-toolkit-proof.txt
- [ ] Live public URL on Amplify during judging; weekly wake/resume check Jan 18 – Feb 28, 2027
- [ ] Public GitHub repo with README and run instructions
- [ ] Demo video < 3 min: screen recording + English voiceover + subtitles, verbal mention of the competition, description starts with #AWSAmplifyCompetition, public on YouTube/Vimeo/Youku
- [ ] Article 500+ words on Builder Center: overview, problem, aha moment, tip/resource, lessons, running cost ($0 Basic)
- [ ] Category tag #workplace-efficiency
- [ ] Original, previously unpublished app

## Schedule
- Dec 26: Yang registers Builder ID/AWS; repo created; skill proof captured
- Dec 27 – Jan 2: MVP (sample data, clustering, scoring, sprint, export)
- Jan 3: TokenPocket submission day (pause)
- Jan 4 – 9: Amplify deploy preview → production, auth + saved projects, polish
- Jan 10 – 12: article + video
- By Jan 13: submit; keep app alive through judging
