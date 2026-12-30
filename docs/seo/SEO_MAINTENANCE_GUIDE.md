# SEO maintenance guide

How to keep MyNutriRise's search visibility growing without repeating audits or breaking what
already ranks. Read this before changing titles, URLs or page structure.

## What is already correct (don't redo)

The 2026-12-08 audit checked every indexable page in the static export (207 URLs). All of the
following passed:

- Each page has one canonical, pointing to itself. `/en/*` redirects to `/` with a 308.
- hreflang is reciprocal for every language pair. `x-default` is English. Pages missing in a
  language (`PARTIAL_PAGES` in `src/data/pages.ts`) are left out of hreflang, the sitemap, the
  language switcher and in-text links automatically.
- The sitemap lists exactly the indexable pages.
- Every page has exactly one H1. There are no broken internal links, and no duplicate titles
  or descriptions.
- Structured data per template:
  - Home: Organization, WebSite, MobileApplication, FAQPage.
  - Tools: WebApplication, FAQPage, BreadcrumbList.
  - Posts: BlogPosting, BreadcrumbList, Person.
- `/embed/*` is noindex on purpose.

Re-run the audit only after structural changes (new templates, routing, i18n config):

```bash
npm run build:cloudflare
python3 scripts/seo/audit.py out    # prints only problems
```

## The rules that protect rankings

1. **Never change a URL slug.** Slugs are language-neutral and shared across languages. A new
   language edition reuses the English slug.
2. **Before changing a title, check what it ranks for.** In Search Console, open Performance →
   filter by page → Queries. Example: `/tools/calorie-calculator` is titled "Calorie Deficit
   Calculator…". It looks like cannibalisation with `/tools/calorie-deficit-calculator`, but
   Google sends the deficit queries (302 impressions) to the calorie calculator, so the title
   stays. Change a title only when queries and title disagree.
3. **One search intent per URL.** Check `docs/seo/KEYWORD_MAP.md` before creating a page. If a
   keyword already has a target URL, improve that page instead.
4. **Nutrition numbers need a source.** Dish values live in `src/data/dishNutrition.ts` with
   their sources. Exercise METs live in `src/lib/calc.ts` with Compendium codes. Articles
   compute their numbers from these files, so text and tools can't drift apart. Never type a
   kcal figure into copy by hand.
5. **No invented authority.** `reviewedBy` stays `null` until a qualified person has actually
   reviewed an article. No fake reviews, ratings or certifications. Halal means "screened for
   pork and alcohol", never "certified".
6. **Localise, don't translate.** Pick each language's keyword from Google autocomplete in that
   market. The DE/ES/FR/RU articles from 2026-12-08 document their evidence in the PR.

## Adding a language edition of an existing post

1. Write `src/i18n/posts/<slug>/<lang>.ts`, mirroring `en.ts`. Keep helper calls and sources.
2. Register it in `src/i18n/posts/index.ts`.
3. Add the language to the post's `PARTIAL_PAGES` entry in `src/data/pages.ts`, or delete the
   entry once all six languages exist.
4. Build. hreflang, the sitemap, the blog index and tool "related guides" pick it up
   automatically.

## Adding a calculator

Follow `burned` (calories burned) as the template:

1. Entry in `src/data/tools.ts`.
2. Route `src/app/[lang]/tools/<slug>/page.tsx`.
3. Component and `Calculator.tsx` case.
4. `tools.<key>` and `index.cards.<key>` in all six `messages/*/tools.ts`.
5. `guides/<key>.ts` in all six languages.
6. Link tag in `ContentBlocks.tsx`.
7. Unit tests for the formula in `src/lib/calc.test.ts`.

Then run `npx next typegen`.

## Monthly routine (about 30 minutes)

1. Search Console → Performance, last 28 days vs previous 28 days. Add a row to
   `SEO_GROWTH_TRACKER.md`.
2. Queries tab, sorted by impressions:
   - Position 5–15 with CTR under 2%: rewrite that page's title and description to match the
     query wording.
   - Position 15–30: add a section that answers the query, plus internal links from related
     pages.
3. Pages tab: note pages that lost more than 30% of impressions over 2 consecutive months,
   then check what changed.
4. Indexing → Pages: look for new 404s or "Crawled – not indexed" on important URLs. Use URL
   Inspection → Request indexing for at most 5–10 important URLs per month. Don't resubmit
   everything.
5. Update the change log in the tracker.

## Seasonal calendar

| When | Action |
|---|---|
| Mid-January | Refresh Ramadan pages (dateModified, current year). Ramadan 2027 starts around 8 February. |
| Late December | New-year weight-loss intent peaks: check that calorie, deficit and TDEE pages are current. |
| May–June | Summer "lose weight fast" intent: point it to the responsible deficit content. |

## Deploy and verify

- Build with `npm run build:cloudflare`.
- Confirm `grep -c "noindex, nofollow" out/_headers` prints `0`.
- Deploy with `npx wrangler deploy -c wrangler.production.jsonc --message "<what>"`.
- After deploying, fetch a few live URLs and check their title, canonical and hreflang.
  Rollback: `npx wrangler rollback <version-id> -c wrangler.production.jsonc`.
