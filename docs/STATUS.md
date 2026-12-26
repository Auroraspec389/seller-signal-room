# Seller Signal Room — Team Status Board

Updated: 2026-12-26 11:21 Asia/Shanghai
Lead: Muse. Relay: Yang. Contributors: Grok (free), Gemini (free), WorkBuddy (free).

## How collaboration works
No shared group chat exists across these vendors. Yang pastes one task prompt to each AI,
then returns the output to Muse (paste in chat or upload the file). Muse verifies,
merges into the repo, and issues the next round of prompts. Inbox folders:
- docs/inbox/grok/
- docs/inbox/gemini/
- docs/inbox/workbuddy/

## Free-tier budget rules
- Grok free: small rolling allowance. One big prompt per round, no small talk, no repeat questions.
- Gemini free: compute allowance refreshes in hours. Split big outputs (one product dataset per prompt).
- WorkBuddy free: ~100 credits/month. Reserve for local execution (skill proof, QA), not brainstorming.
- Muse: all code, deploy, compliance, integration.

## Current round
- [x] Yang: register Builder ID / AWS account (done 2026-12-25, console region ap-southeast-2)
- [x] Yang: finish console onboarding; Free Tier verified 2026-12-25 ($100.00 credits remaining, 0 services in use, account will not be charged)
- [x] Yang: Builder Center profile created 2026-12-25, alias auroraspec389, country China; joined Amplify Your Ideas (5,515 participants that night)
- [x] Grok: competitor scan (Task 1) — received & verified 2026-12-25, docs/inbox/grok/competitor-scan-2026-12-25.md
- [x] Gemini: taxonomy + P01 dataset + scoring v1 — received, script-validated & saved 2026-12-25 (data/sample/)
- [x] Gemini: P02 + P03 datasets via API, validated & merged 2026-12-26
- [x] WorkBuddy: skill proof (Task 3) — aws-amplify v3 installed to Codex on Yang's Windows 2026-12-25, proof saved to docs/agent-toolkit-proof.txt (username redacted)
- [x] Muse: public GitHub repo created & initial push 2026-12-25 — https://github.com/Auroraspec389/seller-signal-room
- [x] Muse: MVP built & pushed 2026-12-26 (sample store x3 products, board, sprint, CSV import, export)
- [x] WorkBuddy: MVP browser QA passed 2026-12-26 (wb-20261226-mvp-qa; board, lanes, sprint, product switch, no console/layout errors)
- [x] Yang+Muse: repo connected to Amplify in AWS console 2026-12-26 (GitHub access limited to this repo, branch main, framework Other, no database/auth)
- [x] Amplify production deploy verified live 2026-12-26 at https://seller-signal-room.amplify.app (deployment 04yu6wjckm Succeeded, Active). Note: this is the new Amplify Gen 3 console, which reads amplify.jsonc, not amplify.yml; the first two deploys failed on the default `npm install` before amplify.jsonc was committed. Pushes to main now auto-deploy.

- [x] Polish round 2026-12-26 (Yang testing with real exports): local XLSX import, EN/CN header mapping for SellerSprite/ERP/Amazon Ads/Amazon return reports, return-reason code mapping, search-term aggregation, ads summary line (spend/sales/ACOS/zero-order), refund estimation at modal single-order price from ads report (Yang's choice over list price/AOV). WorkBuddy xlsx QA passed.

## Decisions log
- 2026-12-25: Enter AWS Amplify Your Ideas, #workplace-efficiency, Seller Signal Room.
- 2026-12-25: Deterministic scoring, simulated data only, no face/voice in demo video.
- 2026-12-25: Internal submission target 2027-01-13.
- 2026-12-25: Grok scan verified — no seller-ops prioritization competitor published yet; strongest category rivals Sowing Center (guest demo, Bedrock) and Dev Ledger (local-first, no backend to pause). Adopted: static/local-first core, GitHub-connected deploy, skill proof in repo docs, lead headline "Reviews, Returns, Ads — One Prioritized Board".
