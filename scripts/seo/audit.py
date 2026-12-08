# Technical SEO audit of the static export. Usage: python3 scripts/seo/audit.py out [rows.json]
# Prints only problems (canonical, hreflang reciprocity, sitemap coverage, H1 count, title and
# description length, duplicates, broken internal links, invalid JSON-LD).
import os, re, json, html, sys, collections
OUT = sys.argv[1]
SITE = "https://www.mynutririse.com"
pages = {}
for d, _, fs in os.walk(OUT):
    if "/_next" in d or "/embed" in d: continue
    for f in fs:
        if f.endswith(".html"):
            rel = os.path.relpath(os.path.join(d, f), OUT)[:-5]
            url = "/" + ("" if rel == "index" else rel.removesuffix("/index"))
            pages[url] = open(os.path.join(d, f), encoding="utf-8").read()
def ex(s, pat): return re.findall(pat, s, re.S)
sitemap = open(f"{OUT}/sitemap.xml").read()
sm_urls = set(u.replace(SITE, "") or "/" for u in re.findall(r"<loc>(.*?)</loc>", sitemap))
issues = collections.defaultdict(list)
rows = []
titles = collections.defaultdict(list); descs = collections.defaultdict(list)
for url, s in sorted(pages.items()):
    head = s.split("</head>")[0]
    robots = ex(head, r'<meta name="robots" content="([^"]*)"')
    if url in ("/404", "/_not-found") or any("noindex" in r for r in robots):
        continue
    t = html.unescape((ex(head, r"<title>(.*?)</title>") or [""])[0])
    d = html.unescape((ex(head, r'<meta name="description" content="([^"]*)"') or [""])[0])
    can = (ex(head, r'<link rel="canonical" href="([^"]*)"') or [""])[0].replace(SITE, "") or "/"
    alts = dict((l, h.replace(SITE, "") or "/") for h, l in ex(head, r'<link rel="alternate" href="([^"]*)" hrefLang="([^"]*)"'))
    if not alts:
        alts = dict((l, h.replace(SITE, "") or "/") for l, h in ex(head, r'<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"'))
    h1 = ex(s, r"<h1[^>]*>(.*?)</h1>")
    lds = ex(s, r'<script type="application/ld\+json">(.*?)</script>')
    types = []
    for l in lds:
        try:
            j = json.loads(l); items = j.get("@graph", [j]) if isinstance(j, dict) else j
            types += [i.get("@type") for i in items]
        except Exception as e: issues["bad-jsonld"].append(url)
    imgs = ex(s, r"<img [^>]*>")
    noalt = [i for i in imgs if 'alt=""' in i and 'aria-hidden' not in i]
    titles[t].append(url); descs[d].append(url)
    if can != url: issues["canonical-mismatch"].append(f"{url} -> {can}")
    if url not in sm_urls: issues["not-in-sitemap"].append(url)
    if len(h1) != 1: issues["h1-count"].append(f"{url}:{len(h1)}")
    if not (25 <= len(t) <= 65): issues["title-length"].append(f"{len(t)} {url} :: {t}")
    if not (70 <= len(d) <= 165): issues["desc-length"].append(f"{len(d)} {url}")
    if "x-default" not in alts: issues["no-x-default"].append(url)
    for l, h in alts.items():
        if l == "x-default": continue
        if h not in pages: issues["hreflang-target-missing"].append(f"{url} {l}->{h}")
        elif url not in [v for k, v in (dict((ll, hh.replace(SITE, "") or "/") for hh, ll in ex(pages[h].split("</head>")[0], r'<link rel="alternate" href="([^"]*)" hrefLang="([^"]*)"')) or dict((ll, hh.replace(SITE, "") or "/") for ll, hh in ex(pages[h].split("</head>")[0], r'<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"'))).items()]:
            issues["hreflang-not-reciprocal"].append(f"{url} {l}->{h}")
    for href in set(ex(s, r'href="(/[^"#?]*)')):
        if href.startswith(("/_next", "/_img", "/screenshots", "/images", "/icon", "/apple", "/favicon", "/fonts", "/og", "/manifest")) or "." in href.split("/")[-1]: continue
        if href.rstrip("/") or "/" not in pages and (href.rstrip("/") or "/") not in pages:
            if (href.rstrip("/") or "/") not in pages: issues["broken-internal-link"].append(f"{url} -> {href}")
    if noalt: issues["img-empty-alt"].append(f"{url}:{len(noalt)}")
    words = len(re.sub(r"<[^>]+>", " ", s.split("<main")[1].split("</main>")[0] if "<main" in s else "").split())
    rows.append((url, len(t), len(d), len(h1), ",".join(sorted(set(filter(None, types)))), words))
for t, us in titles.items():
    if len(us) > 1: issues["dup-title"].append(f"{t} :: {us}")
for d, us in descs.items():
    if len(us) > 1: issues["dup-desc"].append(f"{d[:60]} :: {us}")
print("indexable pages:", len(rows), " sitemap urls:", len(sm_urls), " in sitemap but no page:", sorted(sm_urls - set(pages))[:10])
for k, v in issues.items():
    print(f"\n## {k} ({len(v)})"); [print("  ", x) for x in v[:25]]
if len(sys.argv) > 2: json.dump(rows, open(sys.argv[2], "w"), ensure_ascii=False)
