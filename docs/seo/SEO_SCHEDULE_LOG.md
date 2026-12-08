# SEO schedule execution log

Source of truth for the scheduled SEO tasks (see `SEO_SCHEDULE_RUNBOOK.md`). Every run reads this first
and updates its own row. Statuses: `pending`, `running`, `completed`, `missed`, `failed`, `blocked`,
`skipped`. "Timing" is `on time` or `recovered`. Times are GST (Asia/Dubai).

## Status

| Run ID | Scheduled | Started | Completed | Status | Timing | PR / commits | Deploy |
|---|---|---|---|---|---|---|---|
| SEO-T1-2026-12-22-indexing | 2026-12-22 09:00 | | | pending | | | not applicable |
| SEO-T2-2026-12-28-ramadan-prep | 2026-12-28 09:00 | | | pending | | | needs approval |
| SEO-T3-2027-01-05-release-review | 2027-01-05 09:00 | | | pending | | | not applicable |
| SEO-T4-2027-01-15-ramadan-publication | 2027-01-15 09:00 | | | pending | | | not applicable |
| SEO-T5-monthly-2027-01 | 2027-01-08 09:00 | | | pending (guard: skip) | | | not applicable |
| SEO-T5-monthly-2027-02 | 2027-02-08 09:00 | | | pending | | | not applicable |

Add a `SEO-T5-monthly-YYYY-MM` row each month.

## Run details

One section per run, newest last. Each section has:
- Work performed
- Files changed
- Tests
- Indexing requests made (URLs)
- Remaining blockers

## Setup record

| Date | Event |
|---|---|
| 2026-12-08 | Runbook, log and setup file created (branch `docs/seo-schedule`). Desktop scheduled tasks are created from `docs/seo/schedule/SETUP.md` in a Claude Desktop Code session. |
| 2026-12-08 | Five Desktop scheduled tasks created and verified (folder `/Users/mansour/Dev/mynutririse-website`, permission mode `auto`, Chrome allowed, all enabled, Mac timezone Asia/Dubai). Task IDs: `mnr-seo-t1-indexing-review` (one-time 2026-12-22 09:00), `mnr-seo-t2-ramadan-prep` (one-time 2026-12-28 09:00), `mnr-seo-t3-release-review` (one-time 2027-01-05 09:00), `mnr-seo-t4-ramadan-publication` (one-time 2027-01-15 09:00), `mnr-seo-t5-monthly-review` (cron `0 9 8 * *`, first fire 2027-01-08, skipped by the runbook guard until 2027-02-08). No task was run at setup. |
