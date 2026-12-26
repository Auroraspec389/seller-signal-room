# WorkBuddy task: wb-20261226-fba-export-qa

Goal: verify FBA mode + PDF/PNG/CSV export buttons on Seller Signal Room (index.html).

Steps:
1. `git pull`, open `index.html` in Chrome (headless + CDP fine).
2. Click `#trySample`. Confirm `#fulfillment` exists, defaults to `fba`,
   and export buttons `#exportPdf`, `#exportPng`, `#exportCsv`, `#exportMd` exist.
3. Switch `#fulfillment` to `fbm` and back to `fba`; confirm no console errors
   and the board re-renders each time.
4. Click `#exportPng` and `#exportCsv` with downloads allowed to a temp dir;
   report downloaded file names and sizes (PNG should be > 10 KB, CSV should
   start with a BOM and contain a `return_share_pct` column).
5. Do NOT click `#exportPdf` if it would hang headless print; just confirm the button exists.
6. Write results to `docs/queue/workbuddy/done/wb-20261226-fba-export-qa.result.md`,
   move this task to done, commit, push.

Rules: simulated data only. No login, no credentials, no publishing/submitting,
do not modify files other than the result file and this task move.
