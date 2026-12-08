# Create the sprint scheduled tasks in Claude Desktop

Claude Desktop's local scheduler can only be written by Claude Desktop itself: through its Schedule page,
or through the `create_scheduled_task` tool that Desktop gives its own Code sessions. A terminal Claude Code
session has neither.

**One-time setup:** open Claude Desktop → Code → start a session with the folder
`/Users/mansour/Dev/mynutririse-website`, and send:

> Read docs/seo/schedule/SETUP.md and create the four sprint scheduled tasks exactly as specified. Then
> list the scheduled tasks and confirm each one's name, schedule, folder and enabled state.

The tasks of the cancelled long-term schedule (`mnr-seo-t1-indexing-review`, `mnr-seo-t2-ramadan-prep`,
`mnr-seo-t3-release-review`, `mnr-seo-t4-ramadan-publication`, `mnr-seo-t5-monthly-review`) must not exist.
Delete any that do.

## Instructions for the Desktop session

Create these four one-time tasks with `create_scheduled_task`, from a session whose folder is
`/Users/mansour/Dev/mynutririse-website` (the task's folder comes from the session). Use the `fireAt` shown.
Desktop uses the Mac's local time, which is Asia/Dubai. Don't run any task now. After creating them, call
`list_scheduled_tasks` and report each task's ID, next run time and enabled state. Then add a row to the
"Setup record" in `docs/seo/SEO_SCHEDULE_LOG.md` with the Desktop task IDs.

Before creating the tasks, ask the user which permission mode and Chrome permission the tasks should use.
Explain that a run which stops at a permission prompt waits for them, and does not finish unattended.
A task is saved in Auto mode only if the creating session is in Auto mode.

| taskId | title | fireAt | equals |
|---|---|---|---|
| `mnr-seo-sprint-c1-start` | MyNutriRise SEO Sprint C1: Start and prioritize | `2026-12-09T09:00:00+04:00` (1796792400000) | 2026-12-09 09:00 GST |
| `mnr-seo-sprint-c2-indexing` | MyNutriRise SEO Sprint C2: Indexing and implementation | `2026-12-12T09:00:00+04:00` (1797051600000) | 2026-12-12 09:00 GST |
| `mnr-seo-sprint-c3-content` | MyNutriRise SEO Sprint C3: Content and localization | `2026-12-16T09:00:00+04:00` (1797397200000) | 2026-12-16 09:00 GST |
| `mnr-seo-sprint-c4-final` | MyNutriRise SEO Sprint C4: Final review and next sprint | `2026-12-18T09:00:00+04:00` (1797570000000) | 2026-12-18 09:00 GST |

Prompt for each task. Replace `<ID>` with the checkpoint ID shown below:

```
You are the MyNutriRise scheduled SEO sprint checkpoint <ID>.
Repository: /Users/mansour/Dev/mynutririse-website. Timezone: Asia/Dubai.
Run `git fetch origin`, then read docs/seo/SEO_SCHEDULE_RUNBOOK.md from the first of these that exists:
`git show origin/seo-sprint/2026-12:docs/seo/SEO_SCHEDULE_RUNBOOK.md`,
`git show origin/docs/seo-10-day-sprint:docs/seo/SEO_SCHEDULE_RUNBOOK.md`,
`git show origin/main:docs/seo/SEO_SCHEDULE_RUNBOOK.md`.
Follow its Startup protocol first: duplicate check, interrupted-run resume and overdue earlier checkpoints.
Then run section <ID>, then its Finish protocol. Do not merge, deploy, contact anyone or spend money.
```

Checkpoint IDs: C1 `SPRINT-C1-2026-12-09-start`, C2 `SPRINT-C2-2026-12-12-indexing`,
C3 `SPRINT-C3-2026-12-16-content`, C4 `SPRINT-C4-2026-12-18-final`.
