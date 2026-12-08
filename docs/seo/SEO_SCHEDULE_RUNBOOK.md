# SEO sprint runbook (10 days, 2026-12-09 → 2026-12-18)

Instructions executed by the MyNutriRise scheduled tasks in Claude Desktop (local, Code tab).
Each scheduled task's prompt only says "run checkpoint `<ID>` from this runbook". Everything else is
here, so the instructions can be reviewed and changed in git.

The earlier long-term schedule (Dec 22, Dec 28, Jan 5, Jan 15 and a monthly review from Feb 2027) was
cancelled on 2026-12-08 and replaced by this sprint. Its Desktop tasks were deleted.

- Repository: `/Users/mansour/Dev/mynutririse-website` · production branch `main` · Cloudflare Workers
- Timezone: Asia/Dubai (GST, UTC+4). The Mac's system timezone is Asia/Dubai, so Desktop times are GST.
- Languages: EN (no prefix), AR, DE, ES, FR, RU
- Search Console: property `sc-domain:mynutririse.com`, through Claude in Chrome
- Log: `docs/seo/SEO_SCHEDULE_LOG.md` · Tracker: `docs/seo/SEO_GROWTH_TRACKER.md`
- Sprint branch: `seo-sprint/2026-12` · one sprint PR into `main`, opened by the first checkpoint, never merged by a run

## Sprint plan

| Day | Date | Step |
|---|---|---|
| D1 | 2026-12-09 | Review baseline, current release (#18) and priorities |
| D2 | 2026-12-10 | Analyze Search Console queries; identify realistic keyword opportunities |
| D3 | 2026-12-11 | Pages with impressions but weak CTR; prepare justified metadata improvements |
| D4 | 2026-12-12 | Indexing review of the 18 release-#18 URLs; request indexing where eligible |
| D5 | 2026-12-13 | Improve one existing high-potential page, based on evidence |
| D6 | 2026-12-14 | Improve relevant internal linking |
| D7 | 2026-12-15 | Review SEO localization across all six languages |
| D8 | 2026-12-16 | Prepare one high-value content improvement or implementation change |
| D9 | 2026-12-17 | Verify technical SEO, mobile, metadata, internal links and builds |
| D10 | 2026-12-18 | 10-day progress report and next-sprint recommendation |

## Checkpoints (the scheduled tasks)

Four one-time Desktop tasks. Each checkpoint runs the days of its block, in order, in one session.
Day steps are dated, not data-dependent, so running D2–D3 on D1 is safe. The exception is indexing:
the Search Console quota is per day, so leftover requests carry to the next checkpoint.

| Checkpoint ID | Desktop task | Runs (GST) | Days |
|---|---|---|---|
| `SPRINT-C1-2026-12-09-start` | `mnr-seo-sprint-c1-start` | 2026-12-09 09:00 | D1, D2, D3 |
| `SPRINT-C2-2026-12-12-indexing` | `mnr-seo-sprint-c2-indexing` | 2026-12-12 09:00 | D4, D5, D6 |
| `SPRINT-C3-2026-12-16-content` | `mnr-seo-sprint-c3-content` | 2026-12-16 09:00 | D7, D8, D9 |
| `SPRINT-C4-2026-12-18-final` | `mnr-seo-sprint-c4-final` | 2026-12-18 09:00 | D10 |

Each checkpoint depends on the previous one.

## Startup protocol (every checkpoint)

1. **Find the current docs.** `git fetch origin`. Read the log, this runbook and the tracker from the
   first of these that exists: `origin/seo-sprint/2026-12` (newest sprint state),
   `origin/docs/seo-10-day-sprint` (sprint docs PR, if not merged yet), `origin/main`.
2. **Duplicate check.** If this checkpoint is `completed` in the log, add "skipped: already completed"
   to the session reply, change nothing, and stop.
3. **Interrupted run.** If it is `running` or `failed`, read the steps it recorded and the sprint PR
   (`gh pr list --head seo-sprint/2026-12 --state all`), and resume from the last verified step. Never
   open a second PR or repeat an indexing request the log already shows.
4. **Overdue earlier checkpoint.** If an earlier checkpoint is still `pending` and its time has passed,
   run its days first, record it as `recovered`, then continue with this one. Never run a checkpoint
   whose time is still in the future.
5. **Past the sprint.** If today is after 2026-12-18 and C4 is `completed`, stop.
6. **Record start.** Set this checkpoint's row to `running`, with the actual start time
   (`TZ=Asia/Dubai date '+%Y-%m-%d %H:%M'`) and `on time` (within 2 hours) or `recovered`.
7. **Working tree.** `git status`. Never discard, stash-drop or overwrite changes you did not make. Work in
   a separate worktree on the sprint branch:
   `git worktree add ../mnr-seo-sprint seo-sprint/2026-12`. On C1, if the branch doesn't exist, create it
   from `origin/docs/seo-10-day-sprint` when that PR is still unmerged (so the sprint docs are on it),
   else from `origin/main`. Reuse the worktree if it is already there, after `git pull --ff-only`.

## Finish protocol

- Update this checkpoint's log row: completion time, status (`completed`, `failed` or `blocked`), and a
  "Run details" section: work done per day, evidence used, files changed, tests, indexing requests,
  blockers. Deployment status is always "not deployed".
- Commit on `seo-sprint/2026-12` (conventional commits, one logical change each, trailer
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`), push, and update the single sprint PR. C1
  opens it as a draft; its body ends with `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.
  Do not merge.
- End the session reply with a short report: done, not done, blockers, PR link.

## Global rules

- **Evidence first.** Every change cites its evidence (Search Console query/page numbers with the date
  range, or a verified technical defect). No evidence, no change.
- **No unnecessary content.** No new pages or articles in this sprint. Improve existing pages only.
- **Don't repeat completed audits.** Release #18 checks (all 18 URLs 200, sitemap, initial indexing,
  baseline read on 2026-12-08) are done; reuse those results. Re-check only what can have changed.
- Never invent Search Console data, search volumes, indexing or ranking results. If Search Console or
  Chrome is unavailable, record `blocked: Search Console unavailable`, do every other check, and say so.
- **No ranking claims.** Ten days is too short to see ranking effects of changes, and new pages lag ~2 days
  in Search Console. Report observed numbers only, and say changes are not yet measurable.
- Preserve all existing URLs, slugs, canonicals and all six languages. Follow Google's spam policies.
- **Needs explicit user approval (never inside a scheduled run):** merging into `main`, deploying, outreach
  or contacting anyone, spending money or subscribing, changing pricing, domains, DNS, hosting, secrets or
  infrastructure, changing app functionality, work outside SEO.
- **Allowed without asking:** reading files and Search Console, research, inspecting the live site,
  analysis, editing SEO docs, metadata, internal links and existing page copy on the sprint branch,
  tests and builds, commits, pushing the sprint branch, updating the sprint PR.
- Indexing requests: at most 10 per day; never re-request a URL the log or tracker shows was already
  requested or is indexed.
- Never force-push. Never commit to `main`.

## Verification (any checkpoint that changes site files)

`npm run lint`, `npx tsc --noEmit`, `npm test`, `npm run build:cloudflare`; serve `out/` locally and run
`node scripts/verify-seo.mjs --base http://localhost:8788`. Titles ≤60 characters including brand,
descriptions ≤160. Check Arabic RTL and mobile (390 px) for any page touched.

## C1 — `SPRINT-C1-2026-12-09-start` (D1–D3)

**D1 · Baseline and priorities.**
1. Read the tracker: Totals, Monitoring baseline, Existing pages to watch, New-page monitoring list,
   Next-release plan. Read `KEYWORD_MAP.md` and `SEO_CONTENT_INVENTORY.md`.
2. Search Console: one fresh read of last 28 days (totals only) to note movement since the 2026-12-08
   baseline. State which dates the data covers.
3. Write a ranked "Sprint priorities" list into the tracker (max 5 items), each with its evidence.

**D2 · Query opportunities.**
1. Performance → Queries, last 28 days, per language (URL prefix filter). Find queries at positions 5–20
   with meaningful impressions, and which page ranks for each.
2. Mark each as realistic (existing page already ranks, intent matches) or not, and why. Flag
   cannibalization (two of our URLs on one query).
3. Record the shortlist (max 10) in the tracker's "Priority keywords".

**D3 · Weak-CTR metadata.**
1. Pages with impressions but CTR clearly below what their position suggests (start with
   `/blog/ai-photo-calorie-tracking`: 541 impr, pos 10.0, 0 clicks).
2. For at most 5 pages, rewrite title/description to match the actual query wording, in the page's own
   language. Log old → new and the evidence in the tracker. Run Verification. Commit.

## C2 — `SPRINT-C2-2026-12-12-indexing` (D4–D6)

**D4 · Indexing of the 18 release-#18 URLs.**
1. URL Inspection for each URL in the tracker's monitoring list whose last status is not
   "URL is on Google". Record exact status in the 12-12 column.
2. Request indexing for unindexed URLs never requested, up to 10 today, order: RU, then AR, then DE, ES,
   FR. Log every request in the tracker's "Search Console actions log". Leftovers go to C3.

**D5 · One high-potential page.**
1. Pick one existing page using C1's priorities (candidates: `/ru/meal-planner`, queries at pos 5–10;
   `/blog/ai-photo-calorie-tracking`). Write down why this page.
2. Improve it: answer the ranking queries better, fix weak sections, add FAQ only if the queries ask
   questions. Same improvement in every language edition of that page that has evidence. Keep URL and
   canonical. Run Verification. Commit.

**D6 · Internal linking.**
1. Add links from relevant, related existing pages to the D5 page and to priority pages from C1, with
   natural anchor text in each language. No sitewide link blocks.
2. Check that every release-#18 URL has at least one contextual internal link from its language edition.
   Run Verification. Commit.

## C3 — `SPRINT-C3-2026-12-16-content` (D7–D9)

0. Finish any indexing requests left over from C2 (≤10 today).

**D7 · Localization review (6 languages).**
1. For the priority pages and the D5 page: title, description, `hreflang` set (all six plus
   `x-default`), canonical, `lang`/`dir`, untranslated strings, wrong-language links, Arabic RTL.
2. Fix defects found. List anything that needs a native speaker in the tracker instead of guessing.

**D8 · One high-value improvement.**
1. Choose one content improvement or implementation change on an existing page, justified by C1–C2
   evidence (for example the next item of the tracker's Next-release plan that has evidence today).
   No new pages.
2. Implement it on the sprint branch. Commit.

**D9 · Technical verification.**
1. Run Verification on the whole sprint branch.
2. Mobile check (390 px) of every changed page; metadata lengths; internal links resolve (no 404s);
   sitemap still lists all URLs.
3. Record results. Fix failures or record them as blockers.

## C4 — `SPRINT-C4-2026-12-18-final` (D10)

1. Re-run Verification on the final sprint branch.
2. Search Console: last 28 days totals and the 18 URLs' indexing (18-12 column). Compare with the
   2026-12-08 baseline, observed numbers only.
3. Write "10-day sprint report" in the tracker: what shipped on the branch (with evidence), indexing
   progress, what was not done and why, what is awaiting approval (PR merge, deploy).
4. Recommend the next sprint: 3–5 items ranked by evidence, with gates, and when to measure the effect of
   this sprint's changes (after merge and deploy, 2–4 weeks).
5. Mark the sprint PR "ready for review" (not draft). Do not merge.
