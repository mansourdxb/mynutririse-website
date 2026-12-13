# Search Console investigation: Russian weekly meal-planning queries (2026-12-13)

Source: Google Search Console, property `sc-domain:mynutririse.com`, Search type Web,
custom range **2026-11-13 → 2026-12-10**, read 2026-12-13 in Chrome. All figures are Search Console
figures as displayed. Estimates are labelled **(estimate)**.

Scope: new evidence only. The 10-day sprint already worked on `/ru/meal-planner` in C2 D5/D6
(draft PR #23, not deployed: grocery section, free-planner FAQ, new description, internal links).
This note does not repeat that work. It adds the query-by-query view, an intent check against what
the page can actually do, and review notes for PR #23.

## 1. Where the 34 queries land

Filtering Performance by page `/ru/meal-planner` returns exactly **34 queries, 2 clicks, 99 impressions**
(the brief's 98 is the same set, rounding/day boundary). **Every one of the 34 queries lands on
`/ru/meal-planner`**; no other page shares them.

The same page has **29 clicks / 560 impressions / CTR 5.2% / pos 9.3** in total. So the 34 visible
queries are 7% of its clicks and 18% of its impressions; **27 clicks and ~461 impressions come from
anonymised queries** that Search Console does not show. The page's real CTR (5.2% at pos 9.3) is not
low. The low CTR is in the visible long tail.

| # | Query | Impr | Clicks | CTR | Pos | Intent cluster |
|---|---|---:|---:|---:|---:|---|
| 1 | составить меню на неделю онлайн бесплатно | 4 | 1 | 25% | 14.5 | free + online tool |
| 2 | рассчитать рацион на неделю | 3 | 1 | 33.3% | 7.7 | weekly calculation |
| 3 | бро есть сервис бесплатный где составляется рацион на недел | 19 | 0 | 0% | 2.9 | conversational, free + online tool |
| 4 | составить план питания бесплатно | 7 | 0 | 0% | 8.0 | free plan |
| 5 | составить рацион питания на неделю онлайн | 6 | 0 | 0% | 7.2 | online tool |
| 6 | составить меню на неделю онлайн для похудения | 5 | 0 | 0% | 5.6 | weight-loss weekly menu |
| 7 | планировщик питания | 5 | 0 | 0% | 8.2 | planner (generic) |
| 8 | составить рацион питания онлайн | 5 | 0 | 0% | 56.6 | online tool |
| 9 | расчет продуктов на неделю онлайн | 4 | 0 | 0% | 9.5 | grocery calculation |
| 10 | рацион на неделю приложение | 3 | 0 | 0% | 4.3 | app |
| 11 | приложение для расчета продуктов на неделю | 3 | 0 | 0% | 7.0 | app + grocery |
| 12 | калькулятор меню на неделю | 3 | 0 | 0% | 13.3 | online tool |
| 13 | расчет индивидуального плана питания на 7 дней | 3 | 0 | 0% | 17.7 | weekly calculation |
| 14 | составить меню по бжу онлайн бесплатно | 2 | 0 | 0% | 5.0 | free + online tool |
| 15 | составление меню на неделю онлайн | 2 | 0 | 0% | 5.5 | online tool |
| 16 | планер питания | 2 | 0 | 0% | 8.5 | planner |
| 17 | планировщик еды на неделю | 2 | 0 | 0% | 8.5 | planner |
| 18 | конструктор меню на неделю онлайн | 2 | 0 | 0% | 9.0 | online tool |
| 19 | программа расчет калькуляции блюд и составление меню | 2 | 0 | 0% | 19.0 | software (likely catering costing) |
| 20 | составление программы питания | 2 | 0 | 0% | 37.5 | plan |
| 21 | меню на неделю приложение | 2 | 0 | 0% | 39.5 | app |
| 22 | а есть такой сайт? | 1 | 0 | 0% | 2.0 | conversational follow-up |
| 23 | планировщик питания на неделю | 1 | 0 | 0% | 2.0 | planner |
| 24 | рассчитать рацион | 1 | 0 | 0% | 2.0 | calculation |
| 25 | и бесплатно | 1 | 0 | 0% | 5.0 | conversational follow-up |
| 26 | онлайн составление меню | 1 | 0 | 0% | 5.0 | online tool |
| 27 | рацион на неделю сайт | 1 | 0 | 0% | 9.0 | online tool |
| 28 | план меню на неделю приложение | 1 | 0 | 0% | 10.0 | app |
| 29 | рассчитать рацион питания | 1 | 0 | 0% | 10.0 | calculation |
| 30 | меню на неделю калькулятор калорий | 1 | 0 | 0% | 11.0 | online tool |
| 31 | составить меню на неделю онлайн | 1 | 0 | 0% | 21.0 | online tool |
| 32 | планировщик меню на неделю | 1 | 0 | 0% | 37.0 | planner |
| 33 | собрать мой рацион приложение | 1 | 0 | 0% | 37.0 | app |
| 34 | editor online diet | 1 | 0 | 0% | 49.0 | online tool |

Landing page for all rows: `https://www.mynutririse.com/ru/meal-planner`.

Segments (34 visible queries only): Mobile 52 impr / 1 click / pos 9.4; Desktop 46 / 1 / pos 15.6;
Tablet 1. Russia 67 impr (1 click, pos 14.2), Ukraine 9, Kazakhstan 7 (pos 4.9), Belarus 4 (1 click),
Moldova 3.

## 2. Live page check (production, 2026-12-13)

- Title: `Планировщик питания и меню на неделю | MyNutriRise` (50 chars).
- Description (production): "Составь меню на неделю с MyNutriRise Premium: …" (162 chars; PR #23 replaces it).
- Canonical self, `index, follow`. hreflang: en, ar, ru, x-default (the page exists only in these three).
- Structured data: Organization, FAQPage, BreadcrumbList.
- H1: "Планировщик питания: составь меню на неделю, закупись за раз и ешь под свою цель".
- **No interactive tool on the page** (0 form inputs). Calls to action: App Store and Google Play badges
  (Play link tagged `utm_campaign=web_ru_landing`), links to the RU calorie, macro (БЖУ) and protein calculators.
- Weekly plan, shopping list, recipe import and AI plans are **Premium** in the app (stated in the FAQ).
- `/ru/quiz` ("Получи свой план за 1 минуту", no sign-up; free; returns an eating style plus daily
  kcal and БЖУ targets) is **not linked** from `/ru/meal-planner`.

## 3. Findings (prioritised)

| Priority | Cluster (queries) | Impr / clicks | Issue | Recommended change | Expected benefit **(estimate)** |
|---|---|---|---|---|---|
| 1 | Online / free tool: #1, 3, 5, 8, 12, 14, 15, 18, 22, 26, 27, 30, 31, 34 (16 queries incl. conversational) | 58 / 1 | Searchers want a free tool they can use in the browser now ("онлайн", "сервис", "сайт", "калькулятор", "конструктор"). The page is an app landing page with no web tool; the weekly plan and shopping list are Premium. The snippet cannot honestly promise what they want, so the CTR gap is mostly an **intent/function gap**, not wording | (a) Link `/ru/quiz` near the top of `/ru/meal-planner` as the free, no-sign-up first step ("рассчитай свою норму и тип питания за 1 минуту"), then the app for the weekly menu. (b) Before PR #23 is merged, reword its new description: "Составь меню на неделю онлайн…" reads as an in-browser weekly-menu tool, which the page does not offer. Keep "онлайн" for what is online (calculators, quiz) and say the weekly menu and shopping list are in the app | More of the visitors who do click find a free next step, so fewer bounce back to Google. CTR change on these 58 impressions: small, roughly +1–3 clicks per 4 weeks **(estimate)**. Main value is honest positioning and a measurable path from page to quiz to app |
| 2 | Conversational / follow-up: #3, 22, 25 | 21 / 0 at pos 2–5 | Phrasing ("бро есть сервис…", "а есть такой сайт?", "и бесплатно") looks like chat-style follow-up searches. Search Console does not label the surface, so this is a **hypothesis**. Such impressions rarely produce clicks | No snippet change. Exclude these 21 impressions when judging the page's CTR; without them the visible set is 78 impr / 2 clicks (2.6%) | Avoids chasing an impossible CTR target **(estimate)** |
| 3 | App intent: #10, 11, 21, 28, 33 | 10 / 0 | "приложение" queries. The title says "Планировщик питания", not "приложение"; H1 neither | Do not change the title now: the page CTR is 5.2% and these are 10 impressions. Re-check after PR #23 is live; if app queries grow, test "приложение" in the title | Not estimable at this volume |
| 4 | Weekly / grocery calculation: #2, 9, 11, 13, 24, 29 | 13 / 1 | Already addressed by PR #23 (grocery section, steps, worked example) | None beyond PR #23. Measure 2–4 weeks after deploy | Covered by PR #23 |
| 5 | Weight-loss weekly menu: #6 | 5 / 0 at pos 5.6 | Page has a weight-loss section; no dedicated weight-loss weekly menu | No new page (gate: volume 5 impr). Watch the query | — |
| 6 | Desktop vs mobile | — | Visible queries rank 15.6 on desktop vs 9.4 on mobile | Monitor only; no data to act on | — |

App installs: Search Console cannot show them. The owner can read Google Play Console's acquisition
report filtered to `utm_campaign=web_ru_landing` to see installs from this page (owner action; not
checked here). The App Store link has no campaign token.

## 4. Language comparison (same window, all pages)

| Language | Clicks | Impr | CTR | Pages with impr |
|---|---:|---:|---:|---:|
| RU | 56 | 4,206 | 1.3% | 25 |
| EN | 8 | 4,479 | 0.2% | 46 |
| ES | 6 | 1,593 | 0.4% | 21 |
| FR | 3 | 1,770 | 0.2% | 19 |
| AR | 2 | 1,212 | 0.2% | 18 |
| DE | 2 | 771 | 0.3% | 20 |

Property total in the window: 77 clicks / 13.9K impressions / 0.6% / pos 35.6. `/ru/meal-planner` alone
has 29 of the 77 clicks. EN `/meal-planner`: 0 clicks / 117 impr / pos 60.6. AR `/ar/meal-planner` has no
impressions in the window. `/ru/quiz`: 0 / 12, pos 21.6. DE/ES/FR have no meal-planner page.

## 5. Other existing pages with many impressions and low CTR

| Page | Clicks / impr | Pos | Why CTR is low | Action |
|---|---|---:|---|---|
| /blog/ai-photo-calorie-tracking | 0 / 580 | 10.8 | Page 1–2 border; title rewritten 2026-12-01 | Wait: judge the 12-01 title with ≥4 weeks of data (from ~2026-12-29) |
| /blog/calories-in-hummus | 0 / 278 | 15.3 | "hummus calories" 213 impr at 12.2: mostly page 2. A ranking problem, not a snippet one | No snippet change; ranking work only |
| /ar/arabic-calorie-counter | 2 / 218 | 6.8 | 0.9% at pos 6.8 is low; title changed 2026-12-01 | Wait for post-change data, as above |
| /blog/calories-in-gulf-arabic-dishes | 1 / 162 | 9.8 | Title 68 chars (truncated) | Already planned: sprint C3 D9 |
| /ar/tools/calorie-calculator | 0 / 160 | 11.2 | — | Metadata changed in C1 (PR #23, not deployed) |
| /de/tools/calorie-deficit-calculator | 0 / 183 | 13.5 | Visible queries rank 34–96; the average comes from anonymised queries | Not targetable |
| FR/ES/AR/EN ideal-weight, EN/RU calorie, RU BMI/body-fat calculators | 0–6 / 434–1,011 each | 23.7–53.7 | Ranked on pages 3–6. Low CTR is position, not wording | No title/description changes; these need ranking work |

## 6. Recommended next steps

Status 2026-12-13: steps 1 and 2 implemented on the sprint branch (draft PR #23, commits fa21b34, 9697159;
not merged or deployed).

1. Review PR #23 before merging: reword the new `/ru/meal-planner` description so it does not imply an
   in-browser weekly-menu tool (finding 1b).
2. Add one `/ru/quiz` link near the top of `/ru/meal-planner` (finding 1a). Small, data-backed, no new page.
3. After deploy, re-read this page-filtered query set (same 34 queries) 4 weeks later, excluding the
   conversational rows.
4. Owner: check Play Console installs for `utm_campaign=web_ru_landing`.
