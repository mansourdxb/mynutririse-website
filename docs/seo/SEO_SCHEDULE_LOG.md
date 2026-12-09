# SEO schedule execution log

Source of truth for the scheduled SEO sprint checkpoints (see `SEO_SCHEDULE_RUNBOOK.md`). Every run reads
this first and updates its own row. Statuses: `pending`, `running`, `completed`, `missed`, `failed`,
`blocked`, `skipped`. "Timing" is `on time` or `recovered`. Times are GST (Asia/Dubai).

## Status (10-day sprint, 2026-12-09 → 2026-12-18)

| Checkpoint | Days | Scheduled | Started | Completed | Status | Timing | PR / commits | Deploy |
|---|---|---|---|---|---|---|---|---|
| SPRINT-C1-2026-12-09-start | D1–D3 | 2026-12-09 09:00 | 2026-12-09 09:12 | 2026-12-09 09:21 | completed | on time | #23 (draft): 5343247, docs commits | not deployed |
| SPRINT-C2-2026-12-12-indexing | D4–D6 | 2026-12-12 09:00 | | | pending | | | not deployed |
| SPRINT-C3-2026-12-16-content | D7–D9 | 2026-12-16 09:00 | | | pending | | | not deployed |
| SPRINT-C4-2026-12-18-final | D10 | 2026-12-18 09:00 | | | pending | | | not deployed |

## Run details

One section per checkpoint, newest last. Each section has:
- Work performed, per day (D1–D10), with the evidence used
- Files changed
- Tests and verification
- Indexing requests made (URLs)
- Remaining blockers

### SPRINT-C1-2026-12-09-start (started 2026-12-09 09:12, completed 2026-12-09 09:21, on time)

Startup: no earlier checkpoints; C1 was `pending`. Docs PR #22 already merged, so `seo-sprint/2026-12` was
created from `origin/main` (ee26df5) in worktree `../mnr-seo-sprint`. Search Console read through Claude
in Chrome (signed in, property `sc-domain:mynutririse.com`).

- **D1:** 28-day totals 61 clicks / 9,740 impr / 0.6% / pos 37.7, window 2026-11-09 → 2026-12-06. Same as
  the 12-08 baseline: Search Console had no data after 12-06 on 12-09. Indexed-page count not re-read.
  Five ranked sprint priorities written to the tracker.
- **D2:** Queries per language (URL-prefix filter, 500 rows): RU 485 queries, AR 182, DE 93, ES 385, FR 384;
  EN from the property-wide list. Shortlist of 10 (positions 5–20) with ranking page in the tracker.
  Cannibalization: RU "дефицит" queries split between `/ru/tools/calorie-deficit-calculator` (157 impr,
  55.2) and `/ru/tools/calorie-calculator` (56, 52.0); recorded, no change.
- **D3:** One page changed: `/ar/tools/calorie-calculator` title + description (evidence in the tracker).
  Not changed: the seven pages whose titles were rewritten 2026-12-01 (too little post-change data),
  `/blog/calories-in-kunafa` (title set 12-01), `/fr/tools/calorie-calculator` (no visible queries),
  `/de/tools/calorie-deficit-calculator` (visible queries rank 34–96).
- **Files changed:** `src/i18n/messages/ar/tools.ts`, `docs/seo/SEO_GROWTH_TRACKER.md`,
  `docs/seo/SEO_SCHEDULE_LOG.md`.
- **Tests:** lint ✅, `tsc --noEmit` ✅ (after build generated route types), `npm test` 56/56 ✅,
  `build:cloudflare` ✅, `verify-seo.mjs --base http://localhost:8788` (wrangler dev on `out/`): 225 sitemap
  URLs, 226 internal links all 200; 4 failures that exist on `main` too (title > 60: `/ru/recipes` 64,
  Ramadan guide 65, Gulf-dishes guide 68; description > 160: `/ru/meal-planner` 162). Changed page:
  title 57, description 146, `lang="ar" dir="rtl"`. Metadata-only change, so no visual/mobile change.
- **Indexing requests:** none (C1 has no indexing step).
- **Blockers / notes:** `npm ci` in the new worktree skipped install scripts (allow-scripts policy). The
  build and wrangler still worked. The 4 metadata-length failures were left for C3 D9.
- **Deployment:** not deployed. PR #23 is a draft, not merged.

## Setup record

| Date | Event |
|---|---|
| 2026-12-08 | Runbook, log and setup file created (PR #20, merged 704c5da) for a long-term schedule (Dec 22 → monthly from Feb 2027). |
| 2026-12-08 | Five Desktop tasks created for that schedule: `mnr-seo-t1-indexing-review`, `mnr-seo-t2-ramadan-prep`, `mnr-seo-t3-release-review`, `mnr-seo-t4-ramadan-publication`, `mnr-seo-t5-monthly-review`. None ran. |
| 2026-12-08 | Long-term schedule cancelled by the owner and replaced by the 10-day sprint (2026-12-09 → 2026-12-18). Runbook, setup, log and tracker rewritten on branch `docs/seo-10-day-sprint`. |
| 2026-12-08 | The five long-term Desktop tasks were deleted. Four sprint tasks were created and verified with `list_scheduled_tasks` and the app's task store. All are one-time and enabled, use folder `/Users/mansour/Dev/mynutririse-website` and permission mode `auto`, with Chrome allowed. IDs: `mnr-seo-sprint-c1-start` (2026-12-09 09:00), `mnr-seo-sprint-c2-indexing` (2026-12-12 09:00), `mnr-seo-sprint-c3-content` (2026-12-16 09:00), `mnr-seo-sprint-c4-final` (2026-12-18 09:00). No task was run at setup. |
