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

## Priority keywords

"Pos" is average position over the stated window. "—" means no impressions yet. Volumes are
not recorded: no free, credible per-keyword volume source was available, and none are invented.

| Keyword | Lang/market | Target URL | Pos at baseline (3 mo) | Impr. | Next check |
|---|---|---|---|---|---|
| calorie deficit calculator | EN | /tools/calorie-calculator | 68.6 | 108 | Jan 2027 |
| weight loss calculator | EN | /tools/calorie-calculator | 20.7 | 42 | Jan 2027 |
| body fat calculator | EN | /tools/body-fat-calculator | 56.8 | 57 | Jan 2027 |
| bmr | EN | /tools/bmr-calculator | 21.0 | 26 | Jan 2027 |
| hummus calories | EN | /blog/calories-in-hummus | 17.5 | 22 | Jan 2027 |
| kunafa calories | EN | /blog/calories-in-kunafa | 14.1 | 8 | Jan 2027 |
| shawarma calories | EN | /blog/calories-in-shawarma | 19.5 | 6 | Jan 2027 |
| photo calorie tracker | EN | /blog/ai-photo-calorie-tracking | 8.0 | 4 | Jan 2027 |
| ramadan weight loss | EN | /blog/ramadan-weight-loss-without-losing-muscle | 23.3 | 17 | Feb 2027 (season) |
| calories burned calculator | EN | /tools/calories-burned-calculator (new 2026-12-08) | — | — | Feb 2027 |
| حاسبة السعرات الحرارية لإنقاص الوزن | AR | /ar/tools/calorie-calculator | 80.7 | 24 | Jan 2027 |
| الوزن المثالي | AR | /ar/tools/ideal-weight-calculator | 58.2 | 44 | Jan 2027 |
| calorie deficit calculator بالعربي | AR | /ar/arabic-calorie-counter | 7.7 | 9 | Jan 2027 |
| kalorienrechner | DE | /de/tools/calorie-calculator | 73.6 | 67 | Jan 2027 |
| proteinbedarf rechner | DE | /de/tools/protein-calculator | 73.3 | 16 | Jan 2027 |
| hummus kalorien | DE | /de/blog/calories-in-hummus (new 2026-12-08) | — | — | Feb 2027 |
| shawarma kalorien | DE | /de/blog/calories-in-shawarma (new) | — | — | Feb 2027 |
| wie viele kalorien zum abnehmen | DE | /de/blog/how-many-calories-to-lose-weight (new) | — | — | Feb 2027 |
| peso ideal por estatura | ES | /es/tools/ideal-weight-calculator | 78.9 | 47 | Jan 2027 |
| metabolismo basal | ES | /es/tools/bmr-calculator | 13.8 | 16 | Jan 2027 |
| calorías hummus | ES | /es/blog/calories-in-hummus (new) | — | — | Feb 2027 |
| cuántas calorías debo comer para bajar de peso | ES | /es/blog/how-many-calories-to-lose-weight (new) | — | — | Feb 2027 |
| calcul poids | FR | /fr/tools/ideal-weight-calculator | 84.4 | 47 | Jan 2027 |
| calculateur macronutriment | FR | /fr/tools/macro-calculator | 48.8 | 22 | Jan 2027 |
| calories houmous | FR | /fr/blog/calories-in-hummus (new) | — | — | Feb 2027 |
| combien de calories pour maigrir | FR | /fr/blog/how-many-calories-to-lose-weight (new) | — | — | Feb 2027 |
| калькулятор дефицита калорий | RU | /ru/tools/calorie-calculator | 61.3 | 17 | Jan 2027 |
| калькулятор основного обмена | RU | /ru/tools/bmr-calculator | 15.8 | 4 | Jan 2027 |
| идеальный вес | RU | /ru/tools/ideal-weight-calculator | 49.2 | 34 | Jan 2027 |
| калорийность шаурмы | RU | /ru/blog/calories-in-shawarma (new) | — | — | Feb 2027 |
| сколько калорий нужно чтобы похудеть | RU | /ru/blog/how-many-calories-to-lose-weight (new) | — | — | Feb 2027 |

## Change log

| Date | Change | Pages | PR |
|---|---|---|---|
| 2026-11-13 | EN/AR blog cluster (calories, protein, Ramadan, Gulf dishes), author pages, sources | 10 posts × 2 langs | #9, #11 |
| 2026-12-01 | CTR titles/descriptions on 7 ranking pages; weeks 2–3 content | see commits 958eea3, d27322a | — |
| 2026-12-03 | Brand alias fix | site-wide | #12 |
| 2026-12-08 | Homepage explore strip, hero CLS fix | / (6 langs) | #13–#15 |
| 2026-12-08 | International growth release: 12 new localized articles (DE/ES/FR/RU editions of hummus, shawarma, calories-to-lose-weight) and a new calories-burned calculator in 6 languages | see SEO_CONTENT_INVENTORY.md | #18 (merge 499f6ab), Worker version e276beda-766c-491b-b957-150d5dcf976d |

## Search Console actions log

| Date | Action |
|---|---|
| 2026-12-08 | Resubmitted `sitemap.xml`. Google read it the same day: 225 discovered URLs, up from 207. |
| 2026-12-08 | Requested indexing for 6 URLs: `/tools/calories-burned-calculator`, `/ru/tools/calories-burned-calculator`, `/ru/blog/calories-in-shawarma`, `/ru/blog/how-many-calories-to-lose-weight`, `/de/blog/calories-in-hummus`, `/fr/blog/how-many-calories-to-lose-weight`. |

Check these URLs in URL Inspection around 2026-12-22. Don't re-request them; resubmitting doesn't change queue priority.
