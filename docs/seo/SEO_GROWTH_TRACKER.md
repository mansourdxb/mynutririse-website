# SEO growth tracker

Single place for MyNutriRise organic-search baselines, targets and what changed when.
Search Console property: `sc-domain:mynutririse.com` (Domain property). All numbers below were
read in Search Console by hand; nothing is estimated. Search Console anonymises rare queries,
so query rows add up to less than the totals.

## How to update

Once a month (first week), add a row to **Totals**, refresh **Priority keywords** (positions
from Performance → Queries, last 28 days, filter by query), and log anything you shipped in
**Change log**. Compare 28-day windows, not single days: this site is young and daily numbers
swing a lot.

## Totals (Web search)

| Read on | Window | Clicks | Impressions | CTR | Avg position | Indexed pages | Notes |
|---|---|---|---|---|---|---|---|
| 2026-12-08 | Last 7 days | 32 | 4,230 | 0.8% | 27.5 | 188 | |
| 2026-12-08 | Last 28 days | 61 | 9,740 | 0.6% | 37.7 | 188 | |
| 2026-12-08 | Last 3 months | 79 | 13,600 | 0.6% | 42.9 | 188 | Data starts early Oct 2026 |
| 2026-12-09 | Last 28 days | 61 | 9,740 | 0.6% | 37.7 | not read | Sprint C1. Data still ends 2026-12-06 (window 2026-11-09 → 2026-12-06), so identical to the 12-08 read: no movement measurable yet |
| 2026-12-19 | Last 28 days | not read | not read | not read | not read | not read | Sprint C4: blocked, Search Console unavailable (Chrome extension not connected; built-in browser not signed in). No number invented |
| 2026-12-21 | Last 28 days | 100 | 23.6K (as shown) | 0.4% | 28 | 214 | Sprint C4 resume. Window 2026-11-22 → 2026-12-19. Page indexing overview: 214 indexed / 40 not indexed |

12-month comparison is not possible yet: the property has data from early October 2026 only.

**Trend at baseline:** strongly up. The last 7 days hold 40% of all clicks since October, and
average position improved from 42.9 (3 months) to 27.5 (7 days).

### Index coverage (2026-12-08)

- Indexed: 188. Sitemap `https://www.mynutririse.com/sitemap.xml`: Success, 207 URLs discovered (read 2026-12-01).
- Not indexed: 29.
  - 17 "Discovered – currently not indexed": normal for a young domain. Includes `/ar/blog`, `/ar/download`, `/ar/quiz`, three `/compare/*` pages, `/es/press`, `/es/support`, `/es/tools/calorie-deficit-calculator`, and `/ru/tools/macro`, `protein` and `tdee`.
  - 3 "Crawled – currently not indexed".
  - 4 404s: old `/screenshots/*` image URLs. Harmless, no action.
  - 3 redirects (expected: `/en/*` → `/`).
  - 2 noindex: `/embed/tools/*`. Intentional.

### Countries (3 months)

| Country | Clicks | Impressions | Avg position |
|---|---|---|---|
| Russia | 39 | 1,764 | 35.0 |
| United States | 0 | 1,285 | 37.0 |
| France | 2 | 1,164 | 57.0 |
| Ukraine | 6 | 1,144 | 44.7 |
| Spain | 2 | 1,078 | 64.2 |
| Germany | 2 | 870 | 48.3 |
| Saudi Arabia | 1 | 604 | 48.6 |
| Canada | 1 | 401 | 43.4 |
| Egypt | 1 | 331 | 40.6 |
| United Kingdom | 1 | 309 | 50.5 |
| UAE | 3 | 262 | 33.0 |
| Belarus | 5 | 155 | 21.6 |

Russian-speaking markets produce most of the clicks. FR, ES and DE get impressions but rank on
pages 5–7.

## Top landing pages at baseline (3 months)

> Re-read 2026-12-08: every row below is identical to the 28-day window (data to 2026-12-06), so treat this table as "last 28 days". For comparisons use the **Monitoring baseline** section, which states its window explicitly.

| Page | Clicks | Impressions | Avg position | Note |
|---|---|---|---|---|
| /fr/tools/ideal-weight-calculator | 2 | 1,150 | 60.7 | |
| /ru/tools/ideal-weight-calculator | 9 | 1,064 | 42.9 | |
| /es/tools/ideal-weight-calculator | 1 | 890 | 60.0 | |
| /ru/tools/calorie-calculator | 6 | 858 | 48.1 | |
| /tools/calorie-calculator | 0 | 728 | 50.7 | Google uses it for "calorie deficit calculator" queries (302 impressions) |
| /ar/tools/ideal-weight-calculator | 0 | 684 | 50.7 | |
| /tools/ideal-weight-calculator | 0 | 598 | 38.6 | |
| /blog/ai-photo-calorie-tracking | 0 | 541 | 10.0 | Page 1 but 0 clicks. Queries: "photo calorie tracker" (pos 8), "ai food photo calorie estimator" (9) |
| /es/tools/bmr-calculator | 0 | 445 | 58.9 | |
| /ru/meal-planner | 22 | 437 | 9.8 | Best page on the site |
| /ar/tools/calorie-calculator | 0 | 260 | 18.6 | |
| /ar/arabic-calorie-counter | 2 | 218 | 6.8 | |
| /ru/tools/bmr-calculator | 5 | 189 | 18.2 | |
| /blog/ramadan-weight-loss-without-losing-muscle | 0 | 177 | 21.8 | Seasonal: Ramadan 2027 starts around 8 Feb |
| /de/tools/calorie-deficit-calculator | 0 | 150 | 14.0 | |
| /blog/calories-in-gulf-arabic-dishes | 1 | 105 | 8.8 | |
| /fr/tools/calorie-calculator | 0 | 100 | 9.5 | |
| /blog/calories-in-kunafa | 0 | 58 | 9.2 | |

## Sprint priorities (C1, 2026-12-09)

Ranked by evidence. Search Console, Web, last 28 days = 2026-11-09 → 2026-12-06 (no newer data on 12-09).

| # | Priority | Evidence | Sprint step |
|---|---|---|---|
| 1 | `/ru/meal-planner`: answer the weekly-menu queries better | Best page: 22 clicks, 437 impr, pos 9.8, CTR 5%. Menu queries at pos 5–10: "составить меню на неделю онлайн для похудения" 5.6, "составить рацион питания на неделю онлайн" 6.6, "планировщик питания" 7.3, "рассчитать рацион на неделю" 7.7 (1 click), "расчет продуктов на неделю онлайн" 9.5. Queries containing "меню": 24 impr at 13.7, all on this page | C2 D5 page candidate |
| 2 | EN Ramadan guide `/blog/ramadan-weight-loss-without-losing-muscle` | 150 impr from "ramadan" queries at 24.2, 0 clicks; question queries at 13–19 ("can you lose weight during ramadan" 13.3, "how to maintain weight during ramadan" 15.2, "best way to lose weight in ramadan" 18.6). Season starts ~8 Feb. Title already rewritten 2026-12-01 | C2 D5 alternative / C3 D8 (content, not title) |
| 3 | `/blog/ai-photo-calorie-tracking` CTR | 541 impr, pos 10.0, 0 clicks. Only ~29 of the 541 impressions show a query (photo calorie counter 25.1, photo calorie tracker 8.0, food calorie estimator from photo 6.7, ai food photo calorie estimator 9.0). Title/description were rewritten 2026-12-01 (958eea3); ≤5 days of post-change data exist, so not rewritten again | Re-read in C4; judge the 12-01 title only with ≥4 weeks of data |
| 4 | `/ar/tools/calorie-calculator` CTR | 130 impr, pos 10.6, 0 clicks; queries use "حساب السعرات الحرارية … لإنقاص/لخسارة الوزن", "حاسبة السعرات اليومية" | Done in C1 D3 (metadata) |
| 5 | Metadata length defects on 4 pages | `verify-seo.mjs` on 12-09: `/ru/recipes` title 64, `/blog/ramadan-weight-loss-without-losing-muscle` title 65, `/blog/calories-in-gulf-arabic-dishes` title 68, `/ru/meal-planner` description 162 (limits 60 / 160). Pre-existing on `main` | C3 D9 (or with D5 if the page is chosen) |

## Priority keywords

"Pos" is average position over the stated window. "—" means no impressions yet. Volumes are
not recorded: no free, credible per-keyword volume source was available, and none are invented.

| Keyword | Lang/market | Target URL | Pos at baseline (3 mo) | Impr. | Next check |
|---|---|---|---|---|---|
| calorie deficit calculator | EN | /tools/calorie-calculator | 68.6 | 108 | 2026-12-10 (D2) |
| weight loss calculator | EN | /tools/calorie-calculator | 20.7 | 42 | 2026-12-10 (D2) |
| body fat calculator | EN | /tools/body-fat-calculator | 56.8 | 57 | 2026-12-10 (D2) |
| bmr | EN | /tools/bmr-calculator | 21.0 | 26 | 2026-12-10 (D2) |
| hummus calories | EN | /blog/calories-in-hummus | 17.5 | 22 | 2026-12-10 (D2) |
| kunafa calories | EN | /blog/calories-in-kunafa | 14.1 | 8 | 2026-12-10 (D2) |
| shawarma calories | EN | /blog/calories-in-shawarma | 19.5 | 6 | 2026-12-10 (D2) |
| photo calorie tracker | EN | /blog/ai-photo-calorie-tracking | 8.0 | 4 | 2026-12-10 (D2) |
| ramadan weight loss | EN | /blog/ramadan-weight-loss-without-losing-muscle | 23.3 | 17 | 2026-12-10 (D2, seasonal) |
| calories burned calculator | EN | /tools/calories-burned-calculator (new 2026-12-08) | — | — | 2026-12-18 (C4) |
| حاسبة السعرات الحرارية لإنقاص الوزن | AR | /ar/tools/calorie-calculator | 80.7 | 24 | 2026-12-10 (D2) |
| الوزن المثالي | AR | /ar/tools/ideal-weight-calculator | 58.2 | 44 | 2026-12-10 (D2) |
| calorie deficit calculator بالعربي | AR | /ar/arabic-calorie-counter | 7.7 | 9 | 2026-12-10 (D2) |
| kalorienrechner | DE | /de/tools/calorie-calculator | 73.6 | 67 | 2026-12-10 (D2) |
| proteinbedarf rechner | DE | /de/tools/protein-calculator | 73.3 | 16 | 2026-12-10 (D2) |
| hummus kalorien | DE | /de/blog/calories-in-hummus (new 2026-12-08) | — | — | 2026-12-18 (C4) |
| shawarma kalorien | DE | /de/blog/calories-in-shawarma (new) | — | — | 2026-12-18 (C4) |
| wie viele kalorien zum abnehmen | DE | /de/blog/how-many-calories-to-lose-weight (new) | — | — | 2026-12-18 (C4) |
| peso ideal por estatura | ES | /es/tools/ideal-weight-calculator | 78.9 | 47 | 2026-12-10 (D2) |
| metabolismo basal | ES | /es/tools/bmr-calculator | 13.8 | 16 | 2026-12-10 (D2) |
| calorías hummus | ES | /es/blog/calories-in-hummus (new) | — | — | 2026-12-18 (C4) |
| cuántas calorías debo comer para bajar de peso | ES | /es/blog/how-many-calories-to-lose-weight (new) | — | — | 2026-12-18 (C4) |
| calcul poids | FR | /fr/tools/ideal-weight-calculator | 84.4 | 47 | 2026-12-10 (D2) |
| calculateur macronutriment | FR | /fr/tools/macro-calculator | 48.8 | 22 | 2026-12-10 (D2) |
| calories houmous | FR | /fr/blog/calories-in-hummus (new) | — | — | 2026-12-18 (C4) |
| combien de calories pour maigrir | FR | /fr/blog/how-many-calories-to-lose-weight (new) | — | — | 2026-12-18 (C4) |
| калькулятор дефицита калорий | RU | /ru/tools/calorie-calculator | 61.3 | 17 | 2026-12-10 (D2) |
| калькулятор основного обмена | RU | /ru/tools/bmr-calculator | 15.8 | 4 | 2026-12-10 (D2) |
| идеальный вес | RU | /ru/tools/ideal-weight-calculator | 49.2 | 34 | 2026-12-10 (D2) |
| калорийность шаурмы | RU | /ru/blog/calories-in-shawarma (new) | — | — | 2026-12-18 (C4) |
| сколько калорий нужно чтобы похудеть | RU | /ru/blog/how-many-calories-to-lose-weight (new) | — | — | 2026-12-18 (C4) |

### Sprint shortlist (C1 D2, 2026-12-09)

Positions 5–20, last 28 days (2026-11-09 → 2026-12-06), Web. Page = the URL Search Console shows for the query
(Pages tab with the query filter).

| Query | Lang | Page | Pos | Impr. | Realistic? |
|---|---|---|---|---|---|
| составить меню на неделю онлайн для похудения | RU | /ru/meal-planner | 5.6 | 5 | Yes: page ranks, intent is a weekly menu planner |
| составить рацион питания на неделю онлайн | RU | /ru/meal-planner | 6.6 | 5 | Yes |
| рассчитать рацион на неделю | RU | /ru/meal-planner | 7.7 | 3 (1 click) | Yes |
| планировщик питания | RU | /ru/meal-planner | 7.3 | 3 | Yes |
| can you lose weight during ramadan | EN | /blog/ramadan-weight-loss-without-losing-muscle | 13.3 | 6 | Yes: guide answers it; seasonal |
| how to maintain weight during ramadan | EN | /blog/ramadan-weight-loss-without-losing-muscle | 15.2 | 9 | Yes, if the guide covers maintenance explicitly |
| best way to lose weight in ramadan | EN | /blog/ramadan-weight-loss-without-losing-muscle | 18.6 | 10 | Yes |
| metabolismo basal | ES | /es/tools/bmr-calculator | 11.8 | 15 | Yes: tool + definition already on page (title changed 12-01) |
| hummus calories | EN | /blog/calories-in-hummus | 17.5 | 22 | Yes: exact-match guide |
| kunafa calories | EN | /blog/calories-in-kunafa | 14.1 | 8 | Yes, low impressions (title set 12-01) |

Not shortlisted: `poids santé` (FR, 17.3, 10 impr) goes to
`/fr/tools/ideal-weight-calculator`, whose other queries rank at ~52, so the page is not competitive yet;
"их вес" (RU, 15.1) is ambiguous; "халяльные блюда" (RU, 5.0, 5) and "ingerdientes halal" (ES, 7.2, 6)
page not checked this run. DE: no query at positions 5–20 with ≥3 impressions. AR: only
"اختبار السمنة" (7.2, 4) and "حساب سعرات العرب" (7.0, 3, `/ar/arabic-calorie-counter`).

**Cannibalization check.** RU queries containing "дефицит": `/ru/tools/calorie-deficit-calculator` 157 impr at
55.2 and `/ru/tools/calorie-calculator` 56 impr at 52.0. This differs from the intent split in
`KEYWORD_MAP.md` (calorie calculator owns generic deficit queries; in EN it does: 219 impr vs 5). Both RU
pages rank ~50+, so no change now; revisit if either reaches the top 20. No two-URL overlap found in the
shortlist above.

### Metadata changes (C1 D3, 2026-12-09)

| Page | Old | New | Evidence |
|---|---|---|---|
| /ar/tools/calorie-calculator | T: حاسبة السعرات الحرارية لإنقاص الوزن (مجانية) · D: حاسبة سعرات مجانية لإنقاص الوزن: اعرف سعرات الثبات لديك وهدفاً يومياً آمناً للسعرات وفق معادلة ميفلين-سانت جيور. احسب هدفك اليومي الآن. | T (57): حساب السعرات الحرارية اليومية لإنقاص الوزن – حاسبة مجانية · D (146): احسب السعرات الحرارية التي يحتاجها جسمك يومياً لإنقاص الوزن أو تثبيته أو بناء العضلات، وفق معادلة ميفلين-سانت جيور. حاسبة سعرات مجانية ودون تسجيل. | 130 impr, pos 10.6, 0 clicks (28 d to 12-06). Queries: حساب السعرات الحرارية للجسم لإنقاص الوزن (14.0), حساب السعرات الحرارية لخسارة الوزن (4.0), حاسبة السعرات اليومية (3.0) |

Considered and not changed (D3 allows up to 5):
- `/blog/ai-photo-calorie-tracking`, `/blog/calories-in-gulf-arabic-dishes`, `/ar/arabic-calorie-counter`,
  `/blog/ramadan-weight-loss-without-losing-muscle`, RU/ES BMR calculators: titles rewritten 2026-12-01
  (958eea3); the 28-day window has at most 5 days after that change, so there is no evidence against
  the new titles yet.
- `/blog/calories-in-kunafa` (58 impr, 9.2): title set 2026-12-01 (a4ff99d) and already contains
  "kunafa calories" wording.
- `/fr/tools/calorie-calculator` (76 impr, 8.9, 0 clicks): no query rows (all anonymised), so no
  query wording to match. Re-check in C4.
- `/de/tools/calorie-deficit-calculator` (150 impr, 14.0): visible queries rank 34–96; page average
  comes from anonymised queries. Not a CTR problem we can target.

### D5 page improvement (C2, 2026-12-12)

**Page:** `/ru/meal-planner`. **Why:** sprint priority 1; best page on the site and the only one with a
cluster of queries at positions 3–10. `/blog/ai-photo-calorie-tracking` was not chosen: its title
changed 2026-12-01, so there is still too little post-change data.

Search Console, Web, page = exact URL, last 28 days = 2026-11-13 → 2026-12-10: 29 clicks, 560 impr,
CTR 5.2%, pos 9.3 (C1 read to 12-06: 22 / 437 / 9.8 — overlapping windows, not a sprint effect). 34 queries;
wording that repeats: free ("бесплатно": "составить меню на неделю онлайн бесплатно" 14.5, 1 click;
"составить план питания бесплатно" 8.0; a conversational "…сервис бесплатный где составляется рацион на
неделю" 19 impr at 2.9, 0 clicks), weekly menu online ("составить рацион питания на неделю онлайн" 7.2,
"составить меню на неделю онлайн для похудения" 5.6), groceries ("расчет продуктов на неделю онлайн" 9.5,
"приложение для расчета продуктов на неделю" 7.0, "рассчитать рацион на неделю" 7.7, 1 click), app
("рацион на неделю приложение" 4.3).

Changes (RU only: no DE/ES/FR edition of this page exists, EN `/meal-planner` ranks ~60 and AR has no
query evidence):
- New section "Как рассчитать продукты на неделю": 5 steps and a worked example; says the Premium prep
  planner does this automatically.
- FAQ 1 reworded to the query wording ("Можно ли составить меню на неделю онлайн бесплатно?"), stating
  exactly what is free (site calculators, templates, first week of guided plans) and what is Premium.
- Meta description rewritten to the query wording: 162 → 153 chars (fixes the C1 length defect).
- 2026-12-13 follow-up (owner-approved, from the Search Console investigation in PR #24): description
  reworded again (154 chars) so it no longer implies an in-browser weekly-menu tool: the weekly menu and
  shopping list are in the app with Premium; the free online part is the quiz. Intro now says "приложение
  для планирования питания". FAQ 1 states there is no menu builder on the site. New callout under the
  store buttons links `/ru/quiz` (free, 4 questions, no sign-up, daily kcal and БЖУ). Title unchanged.
  Title unchanged (50 chars, CTR 5.2%).

### D6 internal links (C2, 2026-12-12)

- `/ru/meal-planner` had one in-body link from RU pages (the calories-to-lose-weight guide). Added:
  `/ru/weight-loss-app` ("меню на неделю", existing sentence) and `/ru/muscle-gain-app` (one new
  sentence). Now 3.
- Release-#18 check on the built site (in-body links inside `<main>`, nav/footer/aside excluded): all
  12 guides have in-body links from their language edition (blog index, sibling guide, tool pages).
  The calories-burned calculator in AR/DE/ES/FR/RU had in-body links only from the `/tools` hub, so the
  calories-to-lose-weight guide now links it in those five languages. EN calculator already linked
  widely.
- EN Ramadan guide (priority 2) is already linked from 4 content files; no change.
- AR sentence added to the guide is short and plain; flag for native review in C3 D7 with the other
  localization items.

### D7 localization review (C3, 2026-12-16)

Checked on the built site (`out/`) for the priority pages and the D5 page, every language edition:
`/meal-planner` (EN/AR/RU), `/blog/ramadan-weight-loss-without-losing-muscle` (EN/AR),
`/blog/ai-photo-calorie-tracking` (6 langs), `/tools/calorie-calculator` (6 langs), plus the C2-touched
`/ru/weight-loss-app`, `/ru/muscle-gain-app`, `/ar|ru/blog/how-many-calories-to-lose-weight`.

- `hreflang`: 6-language pages list all six + `x-default`; partial-language pages list only their own
  languages + `x-default` (by design, see `src/data/pages.ts`). Canonicals self-referencing. No defect.
- `<html lang dir>`: correct on every page; AR pages `dir="rtl"`.
- In-body links (`<main>`): no link to another language edition on any checked page.
- Untranslated strings: English text in AR/RU pages is only source/citation titles (original paper titles,
  intended) and a code comment inside the calculator embed snippet. No defect.
- Titles/descriptions in each page's language; lengths within limits except the EN Ramadan guide title
  (65, fixed in D9).
- Result: no localization defect found; nothing changed in D7.

Needs a native speaker (not guessed):
- AR: sentence added in C2 D6 to `/ar/blog/how-many-calories-to-lose-weight` ("وتقدّر حاسبة حرق السعرات
  الحرارية ما تحرقه في المشي والتمارين"). Reads grammatical to a non-native check; confirm tone.
- RU: `/ru/recipes` new title "Рецепты халяль без свинины и алкоголя" (D9) and the C2/12-13 `/ru/meal-planner`
  copy.

### D8 content improvement (C3, 2026-12-16)

**Page:** `/blog/ramadan-weight-loss-without-losing-muscle` (EN). **Why:** sprint priority 2, assigned
to C3 D8 as content (not title). Evidence (C1, 28 days 2026-11-09 → 2026-12-06): 150 impr from
"ramadan" queries at 24.2, 0 clicks; question queries "can you lose weight during ramadan" 13.3,
"how to maintain weight during ramadan" 15.2, "best way to lose weight in ramadan" 18.6.
No fresh Search Console read in C3.

- FAQ "Do you lose weight during Ramadan?" → "Can you lose weight during Ramadan?", answer now starts
  "Yes, but usually only a little."
- New FAQ "What is the best way to lose weight in Ramadan?": one-paragraph answer that combines the
  guide's four existing rules and the after-Eid point. No new claims or numbers.
- "How do I maintain my weight during Ramadan?" already matches the maintain query; unchanged.
- AR edition: no query evidence, unchanged. Ramadan refresh (Next-release plan item 1) not started: its
  gate is the 12-18 report.

### D9 technical verification (C3, 2026-12-16)

- Titles shortened (verified defect since C1, `verify-seo.mjs`): `/ru/recipes` 64 → 51
  ("Рецепты халяль без свинины и алкоголя"), Ramadan guide 65 → 58 ("Lose Weight in Ramadan Without
  Losing Muscle"), Gulf-dishes guide 68 → 58 ("Calories in Machboos, Harees & Arabic Dishes";
  "Shawarma" dropped, it has its own guide). Lengths include " — MyNutriRise".
- Whole sprint branch: lint ✅, `tsc --noEmit` ✅, `npm test` 56/56 ✅, `build:cloudflare` ✅,
  `verify-seo.mjs --base http://localhost:8788` (wrangler dev): 225 sitemap URLs, 0 failing; 226 internal
  links, 0 not 200. Sitemap still lists 225 URLs (same as C1/C2).
- Mobile 390 px: Ramadan guide FAQ renders, no horizontal overflow (scrollWidth 390). Title-only
  changes have no visual effect.

### 10-day sprint report (C4, run 2026-12-19 00:14 GST, recovered)

**Search Console: blocked.** The C4 read (28-day totals, the 18 URLs' indexing and per-page numbers,
`/blog/ai-photo-calorie-tracking` CTR) was not done: the Claude in Chrome extension was not connected
(two tries) and the built-in browser was not signed in to Google. Last observed numbers stay the
12-08/12-09 baseline (61 clicks / 9,740 impr / 0.6% / pos 37.7, data to 2026-12-06) and the 12-12
indexing read (18/18 "URL is on Google"; overview 198 indexed / 34 not indexed). No movement is claimed.

**What shipped on the branch (with evidence):**

| Checkpoint | Change | Evidence | Where it is now |
|---|---|---|---|
| C1 D3 | `/ar/tools/calorie-calculator` title + description matched to queries | 130 impr, pos 10.6, 0 clicks (28 d to 12-06) | Merged in #23 (12-13); live title observed on production 2026-12-19 |
| C2 D5 | `/ru/meal-planner`: grocery-calculation section, free-planner FAQ, description 162 → ≤160 | 29 clicks / 560 impr / pos 9.3 (11-13 → 12-10) | Merged in #23; live description (154 chars) observed 2026-12-19 |
| C2 D6 | RU weight-loss and muscle-gain → meal planner; calories-to-lose-weight guide → calories-burned calculator (AR/DE/ES/FR/RU) | Calculator had in-language links only from `/tools` | Merged in #23 |
| C3 D8 | EN Ramadan guide FAQ answers "can you" / "best way" queries | Queries at 13.3 and 18.6 (to 12-06) | `seo-sprint/2026-12` only (9e38bd1), not on `main`, not live |
| C3 D9 | Three titles ≤60 (`/ru/recipes`, Ramadan guide, Gulf-dishes guide) | `verify-seo.mjs` defects since C1 | `seo-sprint/2026-12` only (ae68079); production still shows 64 and 65 chars on 2026-12-19 |

**Indexing progress:** 6/18 indexed on 12-08 → 18/18 on 12-12, with 6 indexing requests (all on 12-08).
12-18 status not read (blocked). All 18 return 200 on production on 2026-12-19.

**Verification on the final branch (C4, 2026-12-19):** lint ✅, `tsc --noEmit` ✅, `npm test` 56/56 ✅,
`build:cloudflare` ✅ (360 static pages), `verify-seo.mjs --base http://localhost:8788` (wrangler dev):
225 sitemap URLs, 0 failing; 226 internal links, 0 not 200.

**Not done, and why:**
- C4 Search Console read and comparison with the baseline: Search Console unavailable in this run.
- `/blog/ai-photo-calorie-tracking` CTR: not changed in the sprint (title rewritten 2026-12-01; needs ≥4
  weeks of data) and not re-read (blocked).
- Native-speaker review of the AR C2 sentence and RU titles/copy (listed in D7): needs a person.
- Sprint PR "ready for review": PR #23 was already merged by the owner on 2026-12-13, so there is no open
  sprint PR; no second PR was opened (runbook rule).

**Awaiting the owner's approval:** a PR from `seo-sprint/2026-12` into `main` for the C3 commits (Ramadan
FAQ, three titles) plus these docs, then a deploy. Effects of the sprint are not measurable yet.

#### C4 resume: Search Console read (2026-12-21 22:13 GST)

The step blocked on 12-19 was done in a manual run of the C4 task through Claude in Chrome (signed in).
Window: last 28 days = 2026-11-22 → 2026-12-19. Observed numbers only; the windows overlap the baseline
(11-22 → 12-06), and the #23 changes went live ~12-13 to 12-19, so **no effect of this sprint is
measurable yet** and none is claimed.

| Metric | Baseline (28 d to 2026-12-06, read 12-08) | 2026-12-21 (28 d to 2026-12-19) |
|---|---|---|
| Clicks | 61 | 100 |
| Impressions | 9,740 | 23.6K (Search Console's rounding) |
| CTR | 0.6% | 0.4% |
| Avg position | 37.7 | 28 |
| Indexed pages (Page indexing) | 188 (12-08); 198 (12-12) | 214 |
| Not indexed | 29 (12-08); 34 (12-12) | 40: noindex 18, 404 8, redirect 8, discovered 3, crawled 3 |

The 8 "Not found (404)" URLs are all assets, not pages: one old `/opengraph-image?…` hash and seven
`/screenshots/…` image variants (last crawled Jul–Dec 2026). No content URL is affected; no action taken.

**Release #18 URLs:** 18/18 with impressions in the window (see the monitoring list, 12-18 column).
Largest: AR calories-burned calculator 596 impr at 7.9 (1 click), RU calories-burned calculator 484 at
10.0 (0 clicks), ES calculator 315 at 17.0, FR shawarma 134 at 9.2, DE shawarma 107 at 8.9.

**Sprint pages (28 d to 12-19 vs the earlier read):**

| Page | Earlier read | 2026-12-21 |
|---|---|---|
| `/ru/meal-planner` (C2 D5) | 29 clicks / 560 impr / 9.3 (11-13 → 12-10) | 30 / 673 / 9.5, CTR 4.5% |
| `/ar/tools/calorie-calculator` (C1 D3) | 0 / 130 / 10.6 (to 12-06) | 0 / 468 / 8.9 |
| `/blog/ai-photo-calorie-tracking` | 0 / 541 / 10.0 (to 12-06) | 0 / 616 / 11.6 |
| `/blog/ramadan-weight-loss-without-losing-muscle` (C3 D8, not deployed) | 177 impr / 21.8 (to 12-06) | 0 / 187 / 24.2 |
| `/ru/ramadan-diet-plan` | pos 5.1 (to 12-06) | 0 / 80 / 5.1 |
| `/de/tools/protein-calculator` | 193 impr / 49.3 (to 12-06) | 0 / 248 / 47.6 |

### Next sprint recommendation (C4)

| # | Item | Evidence | Gate |
|---|---|---|---|
| 1 | Merge and deploy the C3 commits (Ramadan FAQ, three titles ≤60) | Ramadan question queries at 13–19; title-length defects verified; Ramadan ~8 Feb, so before mid-January | Owner opens/approves a PR into `main` and deploys |
| 2 | ~~Redo the missed C4 Search Console read~~ Done 2026-12-21 (see "C4 resume" above). New item: snippet review of the AR and RU calories-burned calculators | AR 596 impr at 7.9 with 1 click; RU 484 at 10.0 with 0 clicks (28 d to 12-19) | Pages are ~2 weeks live: judge with ≥4 weeks of data (on/after ~2027-01-05) |
| 3 | Ramadan refresh of existing EN/AR/RU pages (dates, year in titles, internal links) | EN guide 177 impr at 21.8; `/ru/ramadan-diet-plan` pos 5.1 (28 d to 12-06) | Ship by ~2027-01-15; refresh only, no new pages |
| 4 | `/blog/ai-photo-calorie-tracking` snippet decision | 541 impr, pos 10.0, 0 clicks (to 12-06); title changed 2026-12-01 | Judge only with ≥4 weeks of post-change data (read on/after ~2027-01-02) |
| 5 | DE protein guide (Next-release plan #3) | DE protein calculator 193 impr at 49.3 (to 12-06); 248 at 47.6 (to 12-19) | Gate met on 12-21: DE hummus 80 impr at 23.0. Still needs owner approval: it is a new page, outside this sprint's no-new-pages rule |

**When to measure:** #23 changes (AR calculator metadata, RU meal planner, links) appear live on
2026-12-19; measure them 2–4 weeks after their deploy, i.e. from about 2027-01-02 to 2027-01-16, with
28-day windows. C3 changes: 2–4 weeks after they are merged and deployed.

## Change log

| Date | Change | Pages | PR |
|---|---|---|---|
| 2026-11-13 | EN/AR blog cluster (calories, protein, Ramadan, Gulf dishes), author pages, sources | 10 posts × 2 langs | #9, #11 |
| 2026-12-01 | CTR titles/descriptions on 7 ranking pages; weeks 2–3 content | see commits 958eea3, d27322a | — |
| 2026-12-03 | Brand alias fix | site-wide | #12 |
| 2026-12-08 | Homepage explore strip, hero CLS fix | / (6 langs) | #13–#15 |
| 2026-12-08 | International growth release: 12 new localized articles (DE/ES/FR/RU editions of hummus, shawarma, calories-to-lose-weight) and a new calories-burned calculator in 6 languages | see SEO_CONTENT_INVENTORY.md | #18 (merge 499f6ab), Worker version e276beda-766c-491b-b957-150d5dcf976d |
| 2026-12-09 | AR calorie calculator title/description matched to observed queries (sprint C1 D3). On sprint branch, not deployed | /ar/tools/calorie-calculator | sprint PR (seo-sprint/2026-12) |
| 2026-12-12 | RU meal planner: grocery-calculation section, free-planner FAQ reworded, description 162 → 153 chars (sprint C2 D5). On sprint branch, not deployed | /ru/meal-planner | sprint PR (seo-sprint/2026-12) |
| 2026-12-12 | Contextual links: RU weight-loss and muscle-gain pages → meal planner; calories-to-lose-weight guide → calories-burned calculator (AR/DE/ES/FR/RU) (sprint C2 D6). Not deployed | 7 pages | sprint PR (seo-sprint/2026-12) |
| 2026-12-16 | EN Ramadan guide FAQ answers "can you" / "best way to lose weight in Ramadan" (sprint C3 D8). Not deployed | /blog/ramadan-weight-loss-without-losing-muscle | seo-sprint/2026-12 (PR #23 already merged; no open PR) |
| 2026-12-16 | Three titles shortened to ≤60 with brand (sprint C3 D9). Not deployed | /ru/recipes, Ramadan guide, Gulf-dishes guide | seo-sprint/2026-12 (no open PR) |

## Search Console actions log

| Date | Action |
|---|---|
| 2026-12-08 | Resubmitted `sitemap.xml`. Google read it the same day: 225 discovered URLs, up from 207. |
| 2026-12-08 | Requested indexing for 6 URLs: `/tools/calories-burned-calculator`, `/ru/tools/calories-burned-calculator`, `/ru/blog/calories-in-shawarma`, `/ru/blog/how-many-calories-to-lose-weight`, `/de/blog/calories-in-hummus`, `/fr/blog/how-many-calories-to-lose-weight`. |
| 2026-12-12 | URL Inspection of the 12 release-#18 URLs not indexed on 12-08: all 12 "URL is on Google". No indexing requests made (none needed). Overview card on 12-12: 198 indexed, 34 not indexed (was 188 / 29 on 12-08; the not-indexed list was not opened this run). |
| 2026-12-21 | C4 resume: read Performance (28 d to 12-19, totals + Pages) and Page indexing (214 / 40, 404 drilldown). No URL Inspection, no indexing requests (18/18 on Google since 12-12). |

Check these URLs in URL Inspection on 2026-12-12 (sprint C2). Don't re-request them; resubmitting doesn't change queue priority.

## Monitoring baseline (read 2026-12-08, last 28 days, data through 2026-12-06)

Repeat this exact read at each review. Same window (Last 28 days), Web search, read by hand in
Performance. Language = URL prefix (`/ar/`, `/de/`, `/es/`, `/fr/`, `/ru/`; EN = no prefix).
EN is summed from the Pages table; per-language page sums can differ slightly from property totals.

The release went live 2026-12-08 and Search Console data lags ~2 days, so **no new-page
performance exists in this baseline**. Every number here is existing pages only.

### By language

| Lang | Clicks | Impressions | CTR | Avg pos | Share of clicks |
|---|---|---|---|---|---|
| RU | 43 | 2,550 | 1.7% | 28.8 | 70% |
| EN | 7 | 2,998 | 0.2% | 33.3 | 11% |
| ES | 5 | 1,319 | 0.4% | 53.2 | 8% |
| AR | 2 | 1,045 | 0.2% | 34.5 | 3% |
| DE | 2 | 484 | 0.4% | 37.2 | 3% |
| FR | 2 | 1,430 | 0.1% | 50.2 | 3% |
| **All** | **61** | **9,740** | **0.6%** | **37.7** | |

### By device

| Device | Clicks | Impressions | CTR | Avg pos |
|---|---|---|---|---|
| Mobile | 45 | 3,170 | 1.4% | 25.0 |
| Desktop | 16 | 6,532 | 0.2% | 43.9 |
| Tablet | 0 | 38 | 0% | 18.4 |

### Top countries (28 days)

| Country | Clicks | Impressions | CTR | Avg pos |
|---|---|---|---|---|
| Russia | 29 | 1,068 | 2.7% | 26.1 |
| Belarus | 5 | 124 | 4.0% | 13.1 |
| Ukraine | 4 | 874 | 0.5% | 41.0 |
| France | 2 | 888 | 0.2% | 51.6 |
| Spain | 2 | 613 | 0.3% | 52.3 |
| Germany | 2 | 502 | 0.4% | 35.6 |
| UAE | 2 | 225 | 0.9% | 29.0 |
| Canada | 1 | 307 | 0.3% | 43.3 |
| United Kingdom | 1 | 287 | 0.3% | 52.5 |
| Egypt | 1 | 246 | 0.4% | 33.3 |

### Existing pages to watch (28 days)

| Page | Clicks | Impr. | Avg pos | Why |
|---|---|---|---|---|
| /ru/meal-planner | 22 | 437 | 9.8 | Best page. Queries at pos 5–10: "составить меню на неделю онлайн для похудения" (5.6), "составить рацион питания на неделю онлайн" (6.6), "планировщик питания" (7.3), "расчет продуктов на неделю онлайн" (9.5) |
| /ru/ramadan-diet-plan | 0 | 37 | 5.1 | Top 5 already; seasonal |
| /ru/recipes | 0 | 43 | 7.4 | |
| /blog/ai-photo-calorie-tracking | 0 | 541 | 10.0 | Page 1, zero clicks: snippet/CTR problem |
| /blog/calories-in-kunafa | 0 | 58 | 9.2 | |
| /ar/blog/calories-in-kunafa | 0 | 24 | 7.0 | |
| /blog/calories-in-gulf-arabic-dishes | 1 | 105 | 8.8 | |
| /blog/calories-in-hummus | 0 | 48 | 28.0 | "hummus calories" 17.5 (3 mo) |
| /blog/calories-in-shawarma | 0 | 33 | 27.9 | |
| /ar/blog/calories-in-shawarma | 0 | 18 | 12.3 | |
| /blog/ramadan-weight-loss-without-losing-muscle | 0 | 177 | 21.8 | Seasonal; AR edition has no impressions |
| /ramadan-diet-plan | 0 | 27 | 16.4 | |
| /de/tools/protein-calculator | 0 | 193 | 49.3 | Demand signal for a DE protein guide |
| /es/tools/protein-calculator | 0 | 56 | 59.8 | |
| /tools/protein-calculator | 0 | 89 | 63.7 | |
| /meal-planner | 0 | 116 | 60.6 | EN edition of the meal planner does not rank like RU |

Daily clicks, Dec 1–6: 6, 6, 8, 7, 1, 2. Too noisy to read alone; compare 28-day windows.

## New-page monitoring list (release #18)

18 URLs: 12 guides + the calculator in 6 languages. "Indexed" means URL Inspection says
**"URL is on Google"**, not sitemap discovery. "Requested" = indexing requested 2026-12-08.

| URL | Requested | Status 2026-12-08 | 12-12 | 12-18 |
|---|---|---|---|---|
| /tools/calories-burned-calculator | yes | Indexed | Not re-checked (indexed 12-08) | Read 12-21: 0 / 166 / 23.4 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /ar/tools/calories-burned-calculator | no | Discovered – not indexed | URL is on Google | Read 12-21: 1 / 596 / 7.9 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /de/tools/calories-burned-calculator | no | Unknown to Google | URL is on Google | Read 12-21: 0 / 133 / 33.5 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /es/tools/calories-burned-calculator | no | Discovered – not indexed | URL is on Google | Read 12-21: 1 / 315 / 17.0 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /fr/tools/calories-burned-calculator | no | Unknown to Google | URL is on Google | Read 12-21: 0 / 193 / 23.8 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /ru/tools/calories-burned-calculator | yes | Indexed | Not re-checked (indexed 12-08) | Read 12-21: 0 / 484 / 10.0 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /de/blog/calories-in-hummus | yes | Indexed | Not re-checked (indexed 12-08) | Read 12-21: 0 / 80 / 23.0 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /de/blog/calories-in-shawarma | no | Unknown to Google | URL is on Google | Read 12-21: 0 / 107 / 8.9 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /de/blog/how-many-calories-to-lose-weight | no | Discovered – not indexed | URL is on Google | Read 12-21: 0 / 103 / 58.5 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /es/blog/calories-in-hummus | no | Unknown to Google | URL is on Google | Read 12-21: 0 / 23 / 23.2 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /es/blog/calories-in-shawarma | no | Unknown to Google | URL is on Google | Read 12-21: 0 / 22 / 12.2 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /es/blog/how-many-calories-to-lose-weight | no | Unknown to Google | URL is on Google | Read 12-21: 0 / 38 / 40.1 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /fr/blog/calories-in-hummus | no | Unknown to Google | URL is on Google | Read 12-21: 0 / 23 / 11.2 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /fr/blog/calories-in-shawarma | no | Unknown to Google | URL is on Google | Read 12-21: 0 / 134 / 9.2 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /fr/blog/how-many-calories-to-lose-weight | yes | Indexed | Not re-checked (indexed 12-08) | Read 12-21: 0 / 22 / 53.8 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /ru/blog/calories-in-hummus | no | Discovered – not indexed | URL is on Google | Read 12-21: 0 / 34 / 13.1 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /ru/blog/calories-in-shawarma | yes | Indexed | Not re-checked (indexed 12-08) | Read 12-21: 0 / 47 / 16.9 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |
| /ru/blog/how-many-calories-to-lose-weight | yes | Indexed | Not re-checked (indexed 12-08) | Read 12-21: 0 / 27 / 32.6 (clicks / impr / pos, 28 d to 12-19); not re-inspected (on Google 12-12) |

All 18 return 200 on production (checked 2026-12-08). Indexed: 6/18, and exactly the 6 that
were requested. None of the 12 unrequested URLs is indexed yet.

**2026-12-12 (C2 D4):** URL Inspection on the 12 URLs not indexed on 12-08: all 12 show "URL is on
Google" / "Page is indexed", without any indexing request. Indexed: 18/18. No indexing requests were
needed, so none were made and nothing carries over to C3. The 6 URLs indexed on 12-08 were not
re-inspected (runbook: only URLs whose last status is not "URL is on Google").

For each indexed URL, at 12-18 also record: impressions, clicks, avg position and top
query (Performance → filter Page "exact URL", last 28 days).

**2026-12-21 (C4 resume):** read from Performance → Pages (last 28 days, 2026-11-22 → 2026-12-19).
All 18 URLs have impressions (22–596 each, 2,547 in total) and 2 clicks in total. URL Inspection was not
repeated: all 18 were "URL is on Google" on 12-12 (runbook: inspect only URLs not on Google). Top query per
URL was not read (would need 18 filtered reads; not needed for any decision this sprint).

## Monitoring schedule (10-day sprint)

The long-term schedule (Dec 22, Jan 5, Jan 15, monthly from Feb 2027) was cancelled on 2026-12-08.
Details per checkpoint are in `SEO_SCHEDULE_RUNBOOK.md`.

| Date (09:00 GST) | Checkpoint | Check | Decision it feeds |
|---|---|---|---|
| 2026-12-09 | C1 (D1–D3) | Baseline, fresh 28-day totals, query opportunities, weak-CTR pages | Sprint priorities; metadata changes |
| 2026-12-12 | C2 (D4–D6) | URL Inspection on the 18 URLs above; request indexing (≤10/day) | One page improvement; internal links |
| 2026-12-16 | C3 (D7–D9) | Leftover indexing requests; localization review; technical verification | One content/implementation change |
| 2026-12-18 | C4 (D10) | 28-day totals and the 18 URLs vs baseline (observed numbers only) | 10-day report; next sprint |

New-page data lags ~2 days and ten days is too short to measure ranking effects. Effects of sprint
changes are measured only after they are merged and deployed (2–4 weeks later).

Do not re-request indexing for URLs already requested; it does not change queue priority.

## Next-release plan (draft, reviewed in the 2026-12-18 sprint report)

No new pages until the first release has data, except to fix a critical indexing or technical problem.

| # | Item | Evidence now | Gate |
|---|---|---|---|
| 1 | Ramadan refresh (existing EN/AR/RU pages: dates, title year, internal links) | EN guide 177 impr at 21.8; /ru/ramadan-diet-plan 5.1; season starts ~8 Feb | Not in the sprint schedule; Ramadan 2027 starts ~8 Feb, so decide in the 12-18 report whether the next sprint must ship it by mid-January. Refresh, not new pages |
| 2 | Meal planner: one-language pilot (ES suggested) | /ru/meal-planner is the best page (9.8); EN /meal-planner only 60.6, so the format does not carry automatically | Pilot one language; extend only if it gets impressions within 4–6 weeks |
| 3 | Protein guide DE/ES/FR/RU | DE protein calculator 193 impr (49.3), ES 56; EN guide weak (54.4) | Ship DE first if DE hummus (indexed) shows impressions by the 12-18 read |
| 4 | Kunafa guide DE/ES/FR/RU | EN 9.2 and AR 7.0, but only 58 + 24 impr; no evidence of demand in DE/ES/FR/RU | Only after the hummus/shawarma localizations show impressions in that language |
| 5 | Falafel, mandi, biryani (6 langs) | No Search Console evidence yet (one "سعرات الكبسة" impression) | Check autocomplete per language at planning time; start EN/AR, where dish guides already rank |
