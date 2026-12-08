# SEO schedule runbook

Instructions executed by the MyNutriRise scheduled tasks in Claude Desktop (local, Code tab).
Each scheduled task's prompt only says "run task `<ID>` from this runbook". Everything else is here,
so the instructions can be reviewed and changed in git.

- Repository: `/Users/mansour/Dev/mynutririse-website` · production branch `main` · Cloudflare Workers
- Timezone: Asia/Dubai (GST, UTC+4). The Mac's system timezone is Asia/Dubai, so Desktop cron times are GST.
- Languages: EN (no prefix), AR, DE, ES, FR, RU
- Search Console: property `sc-domain:mynutririse.com`, through Claude in Chrome
- Log: `docs/seo/SEO_SCHEDULE_LOG.md` · Tracker: `docs/seo/SEO_GROWTH_TRACKER.md`

## Task IDs

| ID | Name | Due (GST) | Depends on |
|---|---|---|---|
| `SEO-T1-2026-12-22-indexing` | MyNutriRise SEO Indexing Review | 2026-12-22 09:00 | — |
| `SEO-T2-2026-12-28-ramadan-prep` | MyNutriRise Ramadan SEO Preparation | 2026-12-28 09:00 | — |
| `SEO-T3-2027-01-05-release-review` | MyNutriRise First SEO Release Performance Review | 2027-01-05 09:00 | T1 |
| `SEO-T4-2027-01-15-ramadan-publication` | MyNutriRise Ramadan SEO Publication Check | 2027-01-15 09:00 | T2 |
| `SEO-T5-monthly-YYYY-MM` | MyNutriRise Monthly International SEO Growth Review | 8th of each month 09:00, first 2027-02-08 | T3 (first run) |

T5's run ID includes the month, for example `SEO-T5-monthly-2027-02`. It is one Desktop task (cron `0 9 8 * *`).
**T5 guard:** if today is before 2027-02-08, record `skipped (not yet active)` for that month and stop.

## Startup protocol (every task, every run)

1. **Find the current docs.** `git fetch origin`. Read the log, this runbook and the tracker from the working
   tree. If a file is missing there, read it with `git show origin/main:<path>`, then
   `git show origin/docs/seo-schedule:<path>`. Also read the log from every remote branch matching
   `seo-schedule/*` and take the newest entry per run ID: task branches may not be merged yet.
2. **Duplicate check.** If this run ID is `completed` in the log, add a short "skipped: already completed"
   note to the session reply, change nothing, and stop.
3. **Interrupted run.** If it is `running` or `failed`, look at the steps it recorded, its branch
   (`seo-schedule/<ID>`) and any PR for it (`gh pr list --head seo-schedule/<ID> --state all`), and resume
   from the last verified step. Never open a second PR or repeat an external action such as an indexing
   request that the log already shows.
4. **Overdue earlier tasks.** If an earlier task in the table is still `pending` and its due time has
   passed, it was missed. Run it first if its dependencies are met, record it as `recovered`, then continue
   with this one. Never run a task whose due time is still in the future.
5. **Record start.** Before working, set this run's row to `running` with the scheduled time, actual start
   time (`TZ=Asia/Dubai date '+%Y-%m-%d %H:%M'`) and `on time` (started within 2 hours of due) or `recovered`.
6. **Working tree.** `git status`. Never discard, stash-drop or overwrite changes you did not make. If
   unrelated uncommitted changes exist, work in a separate git worktree
   (`git worktree add ../mnr-<ID> origin/main -b seo-schedule/<ID>`) instead of touching them.

## Finish protocol

- Update this run's log row: completion time, status (`completed`, `failed` or `blocked`), work done, files
  changed, tests, commits/PRs, deployment status (always "not deployed" unless the user approved a deploy),
  remaining blockers.
- Commit doc changes on branch `seo-schedule/<ID>` (conventional commit, trailer
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`), push, and open or update a single PR whose body
  ends with `🤖 Generated with [Claude Code](https://claude.com/claude-code)`. Do not merge.
- End the session reply with a short report: done, not done, blockers, PR link.

## Global rules

- Use the existing repository. Never force-push. Never commit to `main` directly.
- Never invent Search Console data, search volumes, indexing or ranking results. If Search Console or Chrome
  is unavailable, record `blocked: Search Console unavailable`, do every other check, and say so.
- **Needs explicit user approval (never do it inside a scheduled run):** merging into `main`, deploying,
  outreach or contacting anyone, spending money or subscribing, changing pricing, domains, DNS, hosting,
  secrets or infrastructure, changing app functionality, work outside SEO.
- **Allowed without asking:** reading files and Search Console, research, inspecting the live site, analysis,
  updating SEO docs, drafting content, tests and builds, branches, commits, PRs for review.
- Preserve all six languages and existing URLs. No low-value mass content. Follow Google's spam policies.
  Don't claim success until verified.
- Search Console access: the owner has authorised Search Console use in Chrome for these tasks. If Google
  shows an account chooser, pick the already signed-in owner account. Never type a password, verification code
  or recovery detail. If Google asks for one, stop the Search Console steps, record
  `blocked: Search Console sign-in needs the owner`, and finish the other checks.
- Search Console indexing requests: about 10 per day; never re-request a URL the log or tracker shows was
  already requested or is indexed.

## T1 — `SEO-T1-2026-12-22-indexing`

1. Read the tracker's "New-page monitoring list (release #18)": 18 URLs.
2. For each: `curl` status must be 200; confirm it is in `https://www.mynutririse.com/sitemap.xml`.
3. URL Inspection for each. Record the exact status ("URL is on Google" or the not-indexed reason).
4. Request indexing for unindexed URLs that were never requested, up to the daily limit, in this order: RU,
   then EN/AR, then DE, ES, FR. Log every request.
5. Fill the 12-22 column of the monitoring list. Docs-only PR. No content changes, no deploy.

## T2 — `SEO-T2-2026-12-28-ramadan-prep`

1. Pages: `/blog/ramadan-weight-loss-without-losing-muscle`, `/blog/ramadan-nutrition-guide`, `/ramadan-diet-plan`
   in EN, AR and RU (check `src/data/pages.ts` for which exist), plus any other Ramadan URL in
   `SEO_CONTENT_INVENTORY.md`.
2. Read `KEYWORD_MAP.md`, the inventory and the tracker. Check the pages' current Search Console queries.
3. Confirm the expected start of Ramadan 2027 (1448 AH) from at least two reliable sources (for example an
   official astronomical or Islamic-authority calendar). State it as expected, subject to moon sighting.
4. Improve the existing pages only: dates and year in content and metadata, accuracy, internal links (to the
   calorie, protein and TDEE tools and the meal planner), app CTA. Keep every URL, slug and canonical.
5. Same changes in EN, AR and RU. Verify Arabic RTL and mobile (390 px). Titles ≤60 characters including
   brand, descriptions ≤160.
6. `npm run lint`, typecheck, `npm test`, `npm run build:cloudflare`; serve `out/` locally and run
   `node scripts/verify-seo.mjs --base http://localhost:8788`.
7. Open a PR for review. **Do not merge or deploy.** Update the tracker change log as "PR open, awaiting approval".

## T3 — `SEO-T3-2027-01-05-release-review`

1. Read the "Monitoring baseline" and monitoring list in the tracker. Search Console lags about 2 days; say
   which dates the data covers.
2. Same reads as the baseline (last 28 days): per language (URL prefix), device, country, top queries and pages.
3. The 18 new URLs separately from existing pages: indexing status, impressions, clicks, CTR, position, top query.
4. Investigate `/ru/meal-planner`, the hummus/kunafa/shawarma guides (all languages), `/blog/ai-photo-calorie-tracking`
   and the calories-burned calculator. List pages gaining and losing visibility against the baseline.
5. Evaluate each item of the tracker's "Next-release plan" against its gate. Mark it go, wait or drop, with the evidence.
6. Update the tracker (01-05 column, a new Totals row, plan decisions). If a next release is justified, write the
   implementation plan into the tracker; open an implementation PR only for items that passed their gate. No deploy.

## T4 — `SEO-T4-2027-01-15-ramadan-publication`

1. Find T2's PR in the log. Check its review and merge state (`gh pr view`).
2. If merged **and** deployed (live content matches the PR), check the EN, AR and RU pages live: content,
   title, description, canonical, hreflang, sitemap, internal links, mobile layout and Arabic RTL.
3. If it is not approved, merged or deployed, record the exact blocker (for example "PR #N awaiting review").
   Do not merge or publish.
4. Update the tracker and log.

## T5 — `SEO-T5-monthly-YYYY-MM`

1. Guard: before 2027-02-08, record a skip and stop. On the first run, check that T3 is completed, or record it as a dependency gap.
2. Search Console for all six languages: last 28 days vs the previous 28 days vs the original baseline. Clicks,
   impressions, CTR, position, indexed pages (Pages report), countries, devices.
3. Landing pages and keyword clusters from `KEYWORD_MAP.md`: keywords at positions 11–20 (approaching the top 10),
   keywords that entered the top 10, pages losing visibility, and cannibalization (two URLs of ours sharing a query).
4. Review new pages and changes since the last run (tracker change log).
5. App-store visits and installs only if a reliable analytics source is available in this environment. Otherwise
   write "not available".
6. Recommend the three highest-impact actions for next month. Label actual results and estimates separately.
7. Update the tracker (Totals row, priority keywords) and the log. Docs-only PR.
