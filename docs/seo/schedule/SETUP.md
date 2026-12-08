# Create the scheduled tasks in Claude Desktop

Claude Desktop's local scheduler can only be written by Claude Desktop itself: through its Schedule page,
or through the `create_scheduled_task` tool that Desktop gives its own Code sessions. A terminal Claude Code
session has neither.

**One-time setup:** open Claude Desktop → Code → start a session with the folder
`/Users/mansour/Dev/mynutririse-website`, and send:

> Read docs/seo/schedule/SETUP.md and create the five scheduled tasks exactly as specified. Then list the
> scheduled tasks and confirm each one's name, schedule, folder and enabled state.

## Instructions for the Desktop session

Create these five tasks with `create_scheduled_task`. Use `cwd` `/Users/mansour/Dev/mynutririse-website`
for every task, and the exact `fireAt` (epoch milliseconds) or `cronExpression` shown. Desktop cron uses the
Mac's local time, which is Asia/Dubai. Don't run any task now. After creating them, call
`list_scheduled_tasks` and report each task's ID, next run time and enabled state. Then add a row to the
"Setup record" in `docs/seo/SEO_SCHEDULE_LOG.md` with the Desktop task IDs.

Before creating the tasks, ask the user which permission mode and Chrome permission the tasks should use.
Explain that a run which stops at a permission prompt waits for them, and does not finish unattended.

| name | displayName | schedule | equals |
|---|---|---|---|
| `mnr-seo-t1-indexing-review` | MyNutriRise SEO Indexing Review | `fireAt: 1797915600000` | 2026-12-22 09:00 GST |
| `mnr-seo-t2-ramadan-prep` | MyNutriRise Ramadan SEO Preparation | `fireAt: 1798434000000` | 2026-12-28 09:00 GST |
| `mnr-seo-t3-release-review` | MyNutriRise First SEO Release Performance Review | `fireAt: 1799125200000` | 2027-01-05 09:00 GST |
| `mnr-seo-t4-ramadan-publication` | MyNutriRise Ramadan SEO Publication Check | `fireAt: 1799989200000` | 2027-01-15 09:00 GST |
| `mnr-seo-t5-monthly-review` | MyNutriRise Monthly International SEO Growth Review | `cronExpression: "0 9 8 * *"` | 8th of every month 09:00 GST; the runbook skips runs before 2027-02-08 |

Prompt for each task. Replace `<ID>` with the run ID shown below:

```
You are the MyNutriRise scheduled SEO task <ID>.
Repository: /Users/mansour/Dev/mynutririse-website. Timezone: Asia/Dubai.
Read docs/seo/SEO_SCHEDULE_RUNBOOK.md. If it is not in the working tree, run `git fetch origin` and read it with
`git show origin/main:docs/seo/SEO_SCHEDULE_RUNBOOK.md`, or else `git show origin/docs/seo-schedule:docs/seo/SEO_SCHEDULE_RUNBOOK.md`.
Follow its Startup protocol first: duplicate check, interrupted-run resume and overdue earlier tasks. Then run section <ID>,
then its Finish protocol. Do not merge, deploy, contact anyone or spend money.
```

Run IDs: T1 `SEO-T1-2026-12-22-indexing`, T2 `SEO-T2-2026-12-28-ramadan-prep`,
T3 `SEO-T3-2027-01-05-release-review`, T4 `SEO-T4-2027-01-15-ramadan-publication`,
T5 `SEO-T5-monthly-YYYY-MM`, using the current year and month.
