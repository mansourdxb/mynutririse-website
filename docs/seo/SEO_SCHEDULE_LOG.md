# SEO schedule execution log

Source of truth for the scheduled SEO sprint checkpoints (see `SEO_SCHEDULE_RUNBOOK.md`). Every run reads
this first and updates its own row. Statuses: `pending`, `running`, `completed`, `missed`, `failed`,
`blocked`, `skipped`. "Timing" is `on time` or `recovered`. Times are GST (Asia/Dubai).

## Status (10-day sprint, 2026-12-09 → 2026-12-18)

| Checkpoint | Days | Scheduled | Started | Completed | Status | Timing | PR / commits | Deploy |
|---|---|---|---|---|---|---|---|---|
| SPRINT-C1-2026-12-09-start | D1–D3 | 2026-12-09 09:00 | 2026-12-09 09:12 | 2026-12-09 09:21 | completed | on time | #23 (draft): 5343247, docs commits | not deployed |
| SPRINT-C2-2026-12-12-indexing | D4–D6 | 2026-12-12 09:00 | 2026-12-12 09:30 | 2026-12-12 11:09 | completed | on time | #23 (draft): fe43ba9, 7279ec9, docs commit | not deployed |
| SPRINT-C3-2026-12-16-content | D7–D9 | 2026-12-16 09:00 | 2026-12-16 09:17 | 2026-12-16 16:44 | completed | on time | no open PR (#23 merged 12-13): 9e38bd1, ae68079, docs commits | not deployed |
| SPRINT-C4-2026-12-18-final | D10 | 2026-12-18 09:00 | 2026-12-19 00:14 | | running | recovered | no open PR (#23 merged 12-13) | not deployed |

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

### SPRINT-C2-2026-12-12-indexing (started 2026-12-12 09:30, completed 2026-12-12 11:09, on time)

Startup: C1 `completed`, C2 `pending`, no overdue checkpoint. Worktree `../mnr-seo-sprint` reused (clean,
up to date). The "running" row could not be committed at start (the tool permission check gave no verdict
twice), so the row went straight from `pending` to `completed`. `gh pr list` failed once with a network
reset. Search Console read through Claude in Chrome (signed in, property `sc-domain:mynutririse.com`).

- **D4:** URL Inspection of the 12 release-#18 URLs not indexed on 12-08: all 12 "URL is on Google" /
  "Page is indexed". 18/18 indexed. No indexing requests needed or made; nothing carries to C3. Overview
  card: 198 indexed / 34 not indexed (12-08: 188 / 29); the not-indexed list was not opened.
- **D5:** `/ru/meal-planner` (priority 1). Evidence: page-filtered queries, last 28 days 2026-11-13 →
  2026-12-10, 29 clicks / 560 impr / pos 9.3; free / weekly-menu-online / grocery-calculation queries at
  pos 3–10. Added a grocery-calculation section, reworded the free-planner FAQ, rewrote the description
  (162 → 153 chars). RU only (no other edition with evidence).
- **D6:** `/ru/weight-loss-app` and `/ru/muscle-gain-app` now link `/ru/meal-planner` in body text (1 → 3
  in-body RU links). Release-#18 check on the built site: all 12 guides have in-body links in their
  language; the calories-burned calculator (AR/DE/ES/FR/RU) had them only from `/tools`, so the
  calories-to-lose-weight guide now links it in those five languages.
- **Files changed:** `src/i18n/landing/meal-planner/ru.ts`, `src/i18n/landing/weight-loss-app/ru.ts`,
  `src/i18n/landing/muscle-gain-app/ru.ts`, `src/i18n/posts/how-many-calories-to-lose-weight/{ar,de,es,fr,ru}.ts`,
  `docs/seo/SEO_GROWTH_TRACKER.md`, `docs/seo/SEO_SCHEDULE_LOG.md`.
- **Tests:** lint ✅, `tsc --noEmit` ✅ (after build), `npm test` 56/56 ✅, `build:cloudflare` ✅,
  `verify-seo.mjs --base http://localhost:8788` (wrangler dev): 225 sitemap URLs, 226 internal links all 200;
  3 failures, all pre-existing title lengths (`/ru/recipes` 64, Ramadan guide 65, Gulf-dishes guide 68) left
  for C3 D9; the `/ru/meal-planner` description failure is fixed. Mobile 390 px: `/ru/meal-planner` new
  section renders, no horizontal overflow; `/ar/blog/how-many-calories-to-lose-weight` `dir="rtl"`, no overflow.
- **Indexing requests:** none (all 18 already indexed).
- **Blockers / notes:** the new AR sentence (calories-burned link) should get a native check in C3 D7.
  Effects not measurable: changes are not deployed.
- **Deployment:** not deployed. PR #23 is a draft, not merged.

### SPRINT-C3-2026-12-16-content (started 2026-12-16 09:17, completed 2026-12-16 16:44, on time)

Startup: C1 and C2 `completed`, C3 `pending`, no overdue checkpoint. Worktree `../mnr-seo-sprint` reused
(clean, at `origin/seo-sprint/2026-12`; `git pull` failed once with a network reset, the earlier
`git fetch` had succeeded). **PR #23 was merged into `main` by the owner on 2026-12-13** (ece96ec), so
there is no open sprint PR to update. Per the runbook no second PR was opened: C3 commits are pushed to
`seo-sprint/2026-12` only and need the owner's decision (new PR into `main`, or wait for C4). Long run time
is mostly slow shell/build steps. No Search Console read in C3 (not needed: no indexing leftovers).

- **Step 0:** no indexing leftovers (C2: 18/18 indexed). No requests.
- **D7:** localization review of the priority pages and the D5 page on the built site (hreflang sets,
  canonicals, `lang`/`dir`, wrong-language links, untranslated strings, metadata). No defect found;
  nothing changed. Native-speaker items listed in the tracker (AR C2 sentence, RU titles/copy).
- **D8:** EN Ramadan guide (priority 2): FAQ worded to the observed question queries ("can you lose
  weight during ramadan" 13.3, "best way to lose weight in ramadan" 18.6; C1 window to 12-06). One FAQ
  reworded, one added from the guide's existing rules. Commit 9e38bd1.
- **D9:** fixed the three title-length failures open since C1 (`/ru/recipes` 64 → 51, Ramadan guide
  65 → 58, Gulf-dishes guide 68 → 58), commit ae68079. Full verification passed (below).
- **Files changed:** `src/i18n/posts/ramadan-weight-loss-without-losing-muscle/en.ts`,
  `src/i18n/posts/calories-in-gulf-arabic-dishes/en.ts`, `src/i18n/messages/ru/recipes.ts`,
  `docs/seo/SEO_GROWTH_TRACKER.md`, `docs/seo/SEO_SCHEDULE_LOG.md`.
- **Tests:** lint ✅, `tsc --noEmit` ✅, `npm test` 56/56 ✅, `build:cloudflare` ✅,
  `verify-seo.mjs --base http://localhost:8788` (wrangler dev): 225 sitemap URLs 0 failing, 226 internal
  links all 200. Mobile 390 px: Ramadan guide FAQ renders, no overflow.
- **Indexing requests:** none.
- **Blockers / notes:** no open PR for the C3 commits (see startup). Effects not measurable: not deployed.
- **Deployment:** not deployed.

## Setup record

| Date | Event |
|---|---|
| 2026-12-08 | Runbook, log and setup file created (PR #20, merged 704c5da) for a long-term schedule (Dec 22 → monthly from Feb 2027). |
| 2026-12-08 | Five Desktop tasks created for that schedule: `mnr-seo-t1-indexing-review`, `mnr-seo-t2-ramadan-prep`, `mnr-seo-t3-release-review`, `mnr-seo-t4-ramadan-publication`, `mnr-seo-t5-monthly-review`. None ran. |
| 2026-12-08 | Long-term schedule cancelled by the owner and replaced by the 10-day sprint (2026-12-09 → 2026-12-18). Runbook, setup, log and tracker rewritten on branch `docs/seo-10-day-sprint`. |
| 2026-12-08 | The five long-term Desktop tasks were deleted. Four sprint tasks were created and verified with `list_scheduled_tasks` and the app's task store. All are one-time and enabled, use folder `/Users/mansour/Dev/mynutririse-website` and permission mode `auto`, with Chrome allowed. IDs: `mnr-seo-sprint-c1-start` (2026-12-09 09:00), `mnr-seo-sprint-c2-indexing` (2026-12-12 09:00), `mnr-seo-sprint-c3-content` (2026-12-16 09:00), `mnr-seo-sprint-c4-final` (2026-12-18 09:00). No task was run at setup. |
