# AI Team Task Pack — Seller Signal Room

Lead: Muse (architecture, code, Amplify deploy, compliance, final integration and QA).
Single source of truth: docs/PROJECT_BRIEF.md and the GitHub repo. Other AIs research and draft; they do not edit code, publish, submit, or touch accounts.

Global rules for every AI:
- Simulated data only. No employer/company data, no marketplace logos or screenshots.
- Do not ask for or handle passwords, verification codes, payment cards, or account credentials.
- Cite sources with links for factual claims. Flag anything uncertain instead of guessing.
- Return output in the exact structure requested so Muse can merge it without rework.

---

## Task 1 — Grok: competitor scan and differentiation
Paste this to Grok:

You are researching competitors for an AWS Amplify Your Ideas hackathon entry in the #workplace-efficiency category. Our entry, Seller Signal Room, joins marketplace reviews, return reasons, and ad search terms into one prioritized 7-day operations sprint for solo sellers and small ops teams, with transparent deterministic scoring and $0 running cost on Amplify Basic.

Search the web and X for already-published Amplify Your Ideas entries, especially workplace-efficiency and seller/e-commerce tools. Return:
1. A table of up to 15 entries: name, category, one-line idea, live app URL, article URL, demo video URL, strongest feature, weakest point.
2. Which ideas are closest to ours and how we can differentiate in one sentence each.
3. What judges seem to reward based on the published entries and official criteria (technical innovation, craft, usefulness, storytelling; 25% each).
4. Five English headline/tagline options for Seller Signal Room, each under 8 words, no hype words like "revolutionary" or "AI-powered" unless justified.
5. A red-team list: the 10 hardest questions a judge could ask about our concept, with a one-line suggested answer each.
Cite every factual claim with a link. Do not invent entries or URLs.

## Task 2 — Gemini: simulated dataset and scoring taxonomy
Paste this to Gemini:

You are designing simulated demo data for Seller Signal Room, a hackathon web app that joins marketplace reviews, return reasons, and ad search terms into a prioritized 7-day operations sprint. All data must be fictional.

Deliver:
1. Three fictional product scenarios (e.g. insulated bottle, posture cushion, LED strip light). For each: 25 customer reviews (rating 1-5, short realistic English text, date), 15 return reasons (reason, count, refund value), 20 ad search terms (term, clicks, spend, orders).
2. A cluster taxonomy of 8-12 issue clusters (e.g. sizing confusion, battery life, packaging damage) with keywords that map reviews/returns/search terms into each cluster.
3. A transparent impact-score formula using frequency, severity, and revenue exposure, with a worked example for one cluster.
4. For each cluster type, three concrete ops actions (listing fix, image brief, negative keyword, QC check, support macro) written as short imperative tasks.
5. Output the datasets as CSV code blocks with headers, ready to save as files.
Keep every brand, product, and number fictional. No real marketplace names or logos in the data.

## Task 3 — WorkBuddy: local execution and QA (Windows)
Only if WorkBuddy can run local commands/files on Yang's Windows PC. Paste this:

You are the local execution assistant for a hackathon project called Seller Signal Room. Do not log into any account, do not handle passwords or payment cards, and do not publish or submit anything.

Tasks:
1. Check whether AWS CLI v2 is installed (`aws --version`). If not, install it from the official AWS installer and report the version.
2. Check which supported coding agents exist on this PC (Codex, Claude Code, Cursor, Kiro). Report what you find; do not install new agents without asking Yang.
3. If a supported agent exists, run:
   `aws agent-toolkit add-skill --skill-name aws-amplify --region us-east-1`
   then `aws agent-toolkit list-installed-skills`
   Save the full terminal output to a text file named agent-toolkit-proof.txt and give it to Yang unchanged.
4. Later, when Yang gives you a public app URL: open it, click through the sample-data flow, and report load time, any errors, and screenshots of each screen.
Report exact command outputs, including errors. Do not paraphrase error messages.

---

## Merge workflow
1. Yang pastes each AI's output back to Muse (or drops files in the project folder).
2. Muse verifies claims/links, merges accepted parts into the repo, and records decisions in the project brief.
3. No other AI edits code or deploys; this avoids conflicting versions and keeps the skill-proof and compliance trail clean.
