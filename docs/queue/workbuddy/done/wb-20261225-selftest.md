# Task wb-20261225-selftest — queue loop self-test

Goal: prove the GitHub task queue works end to end. Nothing else.

Steps:
1. In the seller-signal-room repo, run `git pull` and `git log --oneline -1`.
2. Write `docs/queue/workbuddy/done/wb-20261225-selftest.result.md` containing:
   - task id: wb-20261225-selftest
   - execution time (local)
   - status: success / failure
   - the `git log --oneline -1` output, verbatim
   Do NOT include Windows username, home-directory paths, tokens, or any
   account information — this repo is public.
3. Move this task file from `pending/` to `done/`.
4. `git add` the changes, commit with message `workbuddy: wb-20261225-selftest result`, and `git push`.

Guardrails: do not log in to any account, do not handle passwords, codes, or
payment, do not publish or submit anything, do not change any other files.
If git push fails for permission reasons, stop and keep the result file local;
Yang will report the error to Muse.
