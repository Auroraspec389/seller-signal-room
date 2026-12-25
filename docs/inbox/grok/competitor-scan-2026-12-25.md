# Grok competitor scan (received 2026-12-25, verified by Muse)

## Verified published entries
- SevaConnect — hyperlocal home-services marketplace (India Tier-2/3), Amplify Gen 2. Article verified: https://builder.aws.com/content/3NgcQihVxfLxVasl8gwcUWgP37o (published 2026-12-19). Short article, no category tag visible in fetched text.
- Sowing Center — workplace-efficiency; AI-assisted SOW drafting (Sage/Bedrock Nova Lite), approval routing by contract value, guest demo without account, $0 Amplify Basic, built with Codex + aws-amplify skill, proof in repo docs/amplify-skill.md. Article verified: https://builder.aws.com/content/3Nt3oVIP5QHdwG91RRR1KyRrpb3 (2026-12-24). Strongest direct-category competitor so far.
- Dev Ledger — workplace-efficiency leaning; local-first decision journal, deterministic Markdown story, plain HTML/CSS/JS, no backend (nothing to fall asleep during judging), skill evidence incl. failures in docs/skill-evidence.md, GitHub-connected deploy after zip upload failures. Article verified: https://builder.aws.com/content/3NSv9JFKtI3qxdEKigTgqlzAikg (2026-12-14).
- Melton Quest — #social-good scam-safety game; Bedrock Nova, Postgres vector search, skill installed via `aws agent-toolkit add-skill --skill-name aws-amplify --agent kiro`, proof in docs/proof/, backend-resume runbook docs/resume.md, budget alerts. Article verified: https://builder.aws.com/content/3NYUWqRHoXam2thBbkCDDH2AUwK (2026-12-16).

No published entry found doing seller review + return + ad-term prioritization. Differentiation stands.

## Lessons adopted
1. Guest/sample demo without account is table stakes (Sowing Center, Dev Ledger).
2. Core must not depend on a backend that can pause after 7 idle days (Dev Ledger's explicit design point; Melton Quest needed a resume runbook). Seller Signal Room core = static/local-first analysis; saved projects are optional phase 2.
3. Skill proof goes in repo docs (docs/agent-toolkit-proof.txt), including honest failure notes if any.
4. Deploy via GitHub connection, not manual zip upload.
5. Article must include aha moment, tip, honest cost table ($0), lessons.
6. Headline candidates from Grok; lead pick: "Reviews, Returns, Ads — One Prioritized Board".

## Red-team questions to answer in app/article
Scoring transparency (show formula + inputs in UI); $0 sustainability (measured usage); not-another-dashboard (three consoles joined into ranked sprint); noisy data (confidence/min-volume flags); black-box prevention (published weights); why 7 days (weekly ops cycle); vs generic AI insights (inspectable rules); judge access without account (sample store default); toy risk (simple adjustable weights); category fit (solo seller weekly decision load).
