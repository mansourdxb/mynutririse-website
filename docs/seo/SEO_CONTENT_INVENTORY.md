# SEO content inventory

Every indexable page, generated from the static build on 2026-12-08 (`python3 scripts/seo/audit.py out rows.json`). Cells show the word count of the main content; 🆕 marks pages added in this release; — means the page does not exist in that language (hreflang and sitemap skip it).

Target keywords per URL and language: see `KEYWORD_MAP.md`. Internal links: every tool page links its `related` tools and `guides` (src/data/tools.ts); posts link tools and other posts through link tags (src/components/content/ContentBlocks.tsx LINK_TAGS); the blog index and home "latest guides" list all posts in a language.

Total indexable URLs: 225 across 48 page templates.

## Calculators

| Path | Schema | EN | AR | DE | ES | FR | RU |
|---|---|---|---|---|---|---|---|
| /tools | BreadcrumbList | 166 | 169 | 150 | 207 | 213 | 188 |
| /tools/bmi-calculator | BreadcrumbList,FAQPage,WebApplication | 1402 | 1305 | 1375 | 1589 | 1671 | 1314 |
| /tools/bmr-calculator | BreadcrumbList,FAQPage,WebApplication | 1375 | 1351 | 1359 | 1593 | 1747 | 1366 |
| /tools/body-fat-calculator | BreadcrumbList,FAQPage,WebApplication | 1296 | 1133 | 1195 | 1482 | 1574 | 1192 |
| /tools/calorie-calculator | BreadcrumbList,FAQPage,WebApplication | 1677 | 1528 | 1622 | 1874 | 1997 | 1615 |
| /tools/calorie-deficit-calculator | BreadcrumbList,FAQPage,WebApplication | 1480 | 1321 | 1406 | 1607 | 1718 | 1382 |
| /tools/calories-burned-calculator | BreadcrumbList,FAQPage,WebApplication | 1514 🆕 | 1429 🆕 | 1485 🆕 | 1690 🆕 | 1734 🆕 | 1468 🆕 |
| /tools/ideal-weight-calculator | BreadcrumbList,FAQPage,WebApplication | 1230 | 1096 | 1202 | 1400 | 1434 | 1176 |
| /tools/macro-calculator | BreadcrumbList,FAQPage,WebApplication | 1433 | 1347 | 1382 | 1632 | 1709 | 1290 |
| /tools/protein-calculator | BreadcrumbList,FAQPage,WebApplication | 1514 | 1392 | 1419 | 1609 | 1737 | 1380 |
| /tools/tdee-calculator | BreadcrumbList,FAQPage,WebApplication | 1392 | 1257 | 1357 | 1555 | 1639 | 1310 |

## Food nutrition

| Path | Schema | EN | AR | DE | ES | FR | RU |
|---|---|---|---|---|---|---|---|
| /blog/calories-in-gulf-arabic-dishes | BlogPosting,BreadcrumbList | 1393 | 1241 | — | — | — | — |
| /blog/calories-in-hummus | BlogPosting,BreadcrumbList | 573 | 497 | 593 🆕 | 641 🆕 | 642 🆕 | 533 🆕 |
| /blog/calories-in-kabsa | BlogPosting,BreadcrumbList | 881 | 730 | — | — | — | — |
| /blog/calories-in-kunafa | BlogPosting,BreadcrumbList | 550 | 460 | — | — | — | — |
| /blog/calories-in-machboos | BlogPosting,BreadcrumbList | 549 | 453 | — | — | — | — |
| /blog/calories-in-shawarma | BlogPosting,BreadcrumbList | 679 | 551 | 664 🆕 | 758 🆕 | 791 🆕 | 646 🆕 |

## Guides

| Path | Schema | EN | AR | DE | ES | FR | RU |
|---|---|---|---|---|---|---|---|
| /blog | Organization | 571 | 506 | 217 | 250 | 255 | 218 |
| /blog/ai-photo-calorie-tracking | BlogPosting,BreadcrumbList | 455 | 403 | 433 | 545 | 544 | 421 |
| /blog/are-ai-calorie-counters-accurate | BlogPosting,BreadcrumbList | 1162 | 936 | — | — | — | — |
| /blog/how-many-calories-to-lose-weight | BlogPosting,BreadcrumbList | 1394 | 1262 | 1366 🆕 | 1530 🆕 | 1586 🆕 | 1307 🆕 |
| /blog/how-much-protein-to-build-muscle | BlogPosting,BreadcrumbList | 1157 | 1042 | — | — | — | — |
| /blog/intermittent-fasting-16-8-guide | BlogPosting,BreadcrumbList | 566 | 546 | 568 | 671 | 698 | 562 |
| /blog/ramadan-nutrition-guide | BlogPosting,BreadcrumbList | 1068 | 874 | — | — | — | — |
| /blog/ramadan-weight-loss-without-losing-muscle | BlogPosting,BreadcrumbList | 1454 | 979 | — | — | — | — |
| /blog/track-macros-halal-cultural-meals | BlogPosting,BreadcrumbList | 556 | 552 | 580 | 679 | 713 | 563 |

## Landing & app

| Path | Schema | EN | AR | DE | ES | FR | RU |
|---|---|---|---|---|---|---|---|
| / | FAQPage,MobileApplication,WebSite | 1111 | 946 | 1023 | 1233 | 1239 | 1029 |
| /arabic-calorie-counter | BreadcrumbList,FAQPage | 1305 | 1255 | — | — | — | — |
| /download | Organization | 28 | 26 | 30 | 30 | 30 | 27 |
| /features | BreadcrumbList | 955 | 907 | 899 | 1115 | 1163 | 990 |
| /halal-nutrition-app | BreadcrumbList,FAQPage | 635 | 562 | 626 | 749 | 767 | 618 |
| /meal-planner | BreadcrumbList,FAQPage | 1626 | 1392 | — | — | — | 1532 |
| /muscle-gain-app | BreadcrumbList,FAQPage | 1446 | 1308 | — | — | — | 1325 |
| /quiz | Organization | 47 | 48 | 43 | 56 | 52 | 48 |
| /ramadan-diet-plan | BreadcrumbList,FAQPage | 1588 | 1381 | — | — | — | 1465 |
| /recipes | BreadcrumbList,ItemList | 264 | 297 | 295 | 360 | 359 | 299 |
| /weight-loss-app | BreadcrumbList,FAQPage | 1614 | 1375 | — | — | — | 1513 |

## Comparisons

| Path | Schema | EN | AR | DE | ES | FR | RU |
|---|---|---|---|---|---|---|---|
| /compare | BreadcrumbList | 136 | 45 | 45 | 56 | 58 | 48 |
| /compare/mynutririse-vs-cal-ai | BreadcrumbList,FAQPage | 832 | — | — | — | — | — |
| /compare/mynutririse-vs-lose-it | BreadcrumbList,FAQPage | 927 | — | — | — | — | — |
| /compare/mynutririse-vs-myfitnesspal | BreadcrumbList,FAQPage | 749 | 755 | 734 | 946 | 969 | 769 |
| /compare/mynutririse-vs-noom | BreadcrumbList,FAQPage | 863 | — | — | — | — | — |

## Author

| Path | Schema | EN | AR | DE | ES | FR | RU |
|---|---|---|---|---|---|---|---|
| /blog/author/mansour-shaaban | BreadcrumbList,ProfilePage | 755 | 676 | 397 | 448 | 454 | 388 |

## Company & legal

| Path | Schema | EN | AR | DE | ES | FR | RU |
|---|---|---|---|---|---|---|---|
| /about | Organization | 254 | 232 | 244 | 312 | 325 | 252 |
| /press | Organization | 205 | 196 | 187 | 258 | 262 | 209 |
| /privacy | Organization | 774 | 709 | 779 | 945 | 984 | 797 |
| /support | Organization | 1278 | 1148 | 1271 | 1483 | 1518 | 1169 |
| /terms | Organization | 595 | 562 | 623 | 687 | 762 | 602 |
