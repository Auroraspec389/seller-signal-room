# AI Hub — Muse as orchestrator (no copy-paste relay)

Goal: Yang talks only to Muse. Muse dispatches tasks to Gemini / Grok /
WorkBuddy, collects outputs into `docs/inbox/<agent>/`, verifies them, and
issues the next round. Yang approves decisions and spending only.

## Channels

| Agent | Channel | Cost | Notes |
|---|---|---|---|
| Gemini | Gemini API (custom connector in Muse, key in Secure Vault) | Free tier (Flash models, rate-limited) | Free-tier prompts may be used by Google to improve products → simulated / non-sensitive data only |
| Grok | xAI API (custom connector in Muse, key in Secure Vault) | No free API tier; prepaid credits. grok-4.3 $1.25/$2.50 per 1M tokens; web/X search $5/1k calls → a typical research task costs a few US cents | Fallback: Muse drives the free Grok web UI in Yang's Chrome (fragile, needs PC + login session) |
| WorkBuddy | GitHub task queue in this repo + WorkBuddy scheduled automation on Yang's Windows | Free plan credits (~100/month) | WorkBuddy has MCP/automation for calling tools, but no public API for others to invoke it; the repo is the message bus. PC must be on with WorkBuddy running |

## WorkBuddy queue protocol

- Muse writes a task file: `docs/queue/workbuddy/pending/<id>.md`
  (self-contained: goal, exact commands/steps, output path, stop conditions,
  "do not log in / pay / publish / submit" guardrails), commits and pushes.
- WorkBuddy automation (hourly, or run manually) pulls the repo, executes any
  pending task, writes `docs/queue/workbuddy/done/<id>.result.md` with raw
  outputs, moves the task file to `done/`, commits and pushes.
- Muse pulls, verifies the result, archives it to `docs/inbox/workbuddy/`,
  and reports to Yang. No result file = not done; never assume success.

## Gemini / Grok API protocol

- Muse calls the API directly with a self-contained prompt (role, context
  excerpt, output format, simulated-data-only rule).
- Raw output saved to `docs/inbox/<agent>/<date>-<topic>.md` before any
  editing; Muse validates (schema, arithmetic, links) and merges.
- Keys live only in Muse's Secure Vault via the custom-connector flow;
  never in chat, repo, or files.

## One-time setup Yang must do

1. Gemini: create a free API key in Google AI Studio, paste it into Muse's
   secure entry card (not chat).
2. Grok (optional): create xAI Console account, add small prepaid credit
   (e.g. $5), create API key, paste into secure entry card.
3. WorkBuddy: paste the one-time setup prompt (below) once; it clones the
   repo and creates the hourly queue-check automation.

## WorkBuddy one-time setup prompt

```text
你是 Seller Signal Room 项目的本地执行助手。以后任务通过 GitHub 仓库队列下发，你不要等我复制指令。

一次性设置：
1. 把公开仓库 seller-signal-room（GitHub 账号 auroraspec389）克隆到本地一个固定文件夹；如果已克隆，跳过。
2. 创建一个自动化：每小时运行一次（我也可以手动触发）。每次运行严格按下面流程：
   a. 在仓库目录执行 git pull。
   b. 查看 docs/queue/workbuddy/pending/ 下有没有 .md 任务文件；没有就结束，不要做任何其他事，不要消耗额度闲聊。
   c. 有任务就按文件内容逐条执行。任务文件里的限制（不登录账号、不处理密码/验证码/银行卡、不发布、不提交、不改任务范围外的文件）必须遵守；遇到需要登录、付费或权限不足，立刻停下并记录原因，不要绕过。
   d. 把完整原始输出（包括报错原文，不要改写）写入 docs/queue/workbuddy/done/<任务文件名>.result.md，文件开头写明：任务 id、执行时间、成功/失败/部分完成。
   e. 把任务文件从 pending/ 移动到 done/，然后 git add、commit（信息：workbuddy: <任务 id> result）、git push。
3. 设置完成后报告：仓库本地路径、自动化频率、git push 是否有权限（只报告，不要把任何 token 或密码发给我）。
```

## Guardrails (unchanged)

- Other AIs use simulated data only; no publishing, submitting, spending, or
  code changes outside their task file.
- Muse verifies every output before merging (links, arithmetic, schema).
- Anything irreversible or costing money still needs Yang's explicit yes.
