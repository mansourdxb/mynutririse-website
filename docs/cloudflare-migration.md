# Moving www.mynutririse.com from Vercel to Cloudflare

Status (2026-12-01, after step 5): **nameservers moved to Cloudflare; website still on Vercel.**
Zone `mynutririse.com` is Active on Cloudflare Free (nameservers
`anton.ns.cloudflare.com` / `roxy.ns.cloudflare.com`, delegated at the .com
registry 2026-12-01 11:46 UTC). All 17 records DNS only and identical to the
GoDaddy export (verified over TCP). Checklist A passed. Steps 6–7 (production
Worker, proxying www/apex) are NOT done and need separate approval.

Earlier status: **ready for approval, not cut over.** Production DNS,
nameservers and the Vercel project are untouched. Production Worker config:
`wrangler.production.jsonc` (validated with `--dry-run`, not deployed).

## Architecture

**Cloudflare Workers with static assets, Free plan.** The site is a Next.js
static export (`STATIC_EXPORT=1`), post-processed by
`scripts/cloudflare/postbuild.mjs` and served by the `mynutririse-site` Worker
(`wrangler.jsonc`).

- Static asset requests are free and unlimited and never run Worker code.
- The Worker script (`scripts/cloudflare/worker.js`, under 1 KB) runs only for
  `/embed/tools/*`, the one rule that depends on a query string
  (`?lang=`). It counts against the Free plan's 100,000 Worker requests a day.
- Not used: OpenNext / vinext. The site has no server code, so running it as a
  server-rendered Worker would add CPU limits and risk for no benefit.

### What replaced each Vercel feature

| Vercel / Next server feature | Cloudflare replacement |
|---|---|
| `src/proxy.ts`: English served at `/…` from the `/en` tree | Export's `en/` tree moved to the root at build time |
| `proxy.ts`: `/en/*` → 308 | `_redirects`: `/en / 308`, `/en/* /:splat 308` |
| `proxy.ts`: `/embed/tools/<n>?lang=<l>` rewrite | Worker, `run_worker_first: ["/embed/tools/*"]` |
| `next.config.ts` headers for `/embed/*` | `_headers` (and set by the Worker for its own responses) |
| Next image optimizer (AVIF/WebP on demand) | WebP sizes pre-generated into `/_img/` (`images.mjs`, `src/lib/static-image-loader.ts`) |
| Trailing slash → 308 | `_redirects` rules for 1–4 segment paths |
| Branded 404 per language, status 404 | `404.html` per language; Cloudflare serves the nearest one |
| Pages missing in a language → 404 | Export's not-found renders deleted at build time |
| Apex → www 308 | Cloudflare Redirect Rule (cutover step 4) |
| HSTS `max-age=63072000` | `_headers` `/*` rule (and the Worker for embeds) |

The normal `npm run build` (Vercel) is unchanged in behaviour. Two source edits
were needed for the export and are inert on Vercel: `dynamic = "force-static"`
on `robots.ts` and `sitemap.ts`, and an export-only `generateStaticParams` on
`[lang]/[...rest]`.

## Commands

```sh
npm run build:cloudflare          # production build -> ./out
npm run build:cloudflare-preview  # same, plus a site-wide noindex header
npm run dev:cloudflare            # serve ./out locally in workerd (http://localhost:8787)
npx wrangler deploy               # upload ./out + Worker
```

## Verified on the preview (https://mynutririse-site.<account-subdomain>.workers.dev)

- 207 sitemap URLs: title, description, canonical, robots, hreflang, Open
  Graph, JSON-LD, H1, visible text and internal links identical to the Vercel
  build.
- 343 paths (every page in every language prefix, `/en/*`, missing-language
  pages, trailing slashes, unknown paths, metadata files): identical status
  codes and redirect targets. One intended difference: `/en/` goes to `/` in
  one hop instead of two.
- Embeds: identical bytes and headers.
- 1,064 image/script URLs referenced by the pages all resolve; no broken
  images; no horizontal overflow, desktop and mobile, six languages.
- Client-side navigation works with no full reloads and no failed requests.
- Lighthouse mobile, six homepages: performance 100, LCP about 1.2 s. Pages
  are about 150 KB heavier than on Vercel because WebP replaces on-the-fly
  AVIF. (SEO scores 69 on the preview only, because of its noindex header.)

## Costs

None. Cloudflare Free (zone) and Workers Free cover this site: about 2,800
unique asset files against a 20,000-file limit, static requests unlimited.
The domain stays registered at GoDaddy; no transfer is needed.

## GoDaddy zone export: VERIFIED (2026-12-01)

Exported from GoDaddy on 2026-12-01 11:21 UTC; copy kept outside the repo at
`~/MyNutriRise-private/dns/mynutririse.com.zone-2026-12-01.txt`.
`node scripts/cloudflare/verify-zone.mjs <export> --live` → **GO**: 20 records
= SOA + 2 NS (not imported) + the 17 service records below, every value and MX
priority exact, every one identical on GoDaddy's live servers. No extra,
duplicate or conflicting records. The GoDaddy UI lists the same 20. GoDaddy
Forwarding: not set up. Hostnames (glue): none. DNSSEC: off.

## DNS records (verified 2026-12-01 against GoDaddy's authoritative servers)

Queried directly at `ns01.domaincontrol.com`. GoDaddy refuses zone transfers,
so this list is everything found by name, **not** a guaranteed complete zone:
the GoDaddy zone export is still the source of truth (step 1 below).

| Type | Name | Value | Priority | Cloudflare proxy | Purpose | Status |
|---|---|---|---|---|---|---|
| A | `@` | `216.198.79.1` | – | DNS only now; **Proxied at step 7** | Apex (Vercel; becomes the 308 to www) | Verified |
| CNAME | `www` | `d06420e3dc9be2c7.vercel-dns-017.com` | – | DNS only now; **Proxied at step 7** | Website (Vercel, then Worker route) | Verified |
| CNAME | `admin` | `f144097c2189ccc8.vercel-dns-017.com` | – | **DNS only, always** | Admin portal (Vercel) | Verified |
| CNAME | `auth` | `nutrilife-ai-495b8.web.app` | – | **DNS only, always** | Firebase Auth domain (sign-in, password reset) | Verified |
| CNAME | `link` | `nutrilife-ai-495b8.web.app` | – | **DNS only, always** | Firebase Hosting: shared workout/recipe/routine pages, promo links, email logo, app links files | Verified (was not in earlier lists) |
| MX | `@` | `mx.zoho.com` | 10 | n/a | Zoho Mail | Verified |
| MX | `@` | `mx2.zoho.com` | 20 | n/a | Zoho Mail | Verified |
| MX | `@` | `mx3.zoho.com` | 50 | n/a | Zoho Mail | Verified |
| TXT | `@` | `v=spf1 include:zoho.com include:_spf.firebasemail.com ~all` | – | n/a | SPF (Zoho + Firebase Auth email) | Verified |
| TXT | `zmail._domainkey` | `v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCGKC/l5yEHne/f8dwH1cOU11HMxqEs9fjgaEF46DWHERftM0SA462ZA4LJO/aaZDHVKoKnHVGtpfFEIcqClvNt4D2UMcUU0v0QNWiiI7u7LSpgMJcBi3nTYy6BSbqF0cpX8oOPN5BadeF4DMEX/S3xBn/1T6ZwI22fWFBMJkWBWQIDAQAB` | – | n/a | Zoho DKIM | Verified (timed out via a resolver before; resolves at the authoritative server) |
| CNAME | `firebase1._domainkey` | `mail-mynutririse-com.dkim1._domainkey.firebasemail.com` | – | **DNS only** | Firebase Auth email DKIM | Verified |
| CNAME | `firebase2._domainkey` | `mail-mynutririse-com.dkim2._domainkey.firebasemail.com` | – | **DNS only** | Firebase Auth email DKIM | Verified |
| TXT | `_dmarc` | `v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;` | – | n/a | DMARC (reports go to a GoDaddy mailbox) | Verified |
| TXT | `@` | `google-site-verification=wG64E4oZQVQmRMw73dXHnMedu06j5yTg6WqsYVbGK9A` | – | n/a | Google Search Console domain property | Verified |
| TXT | `@` | `firebase=nutrilife-ai-495b8` | – | n/a | Firebase domain verification | Verified |
| TXT | `@` | `zoho-verification=zb78112143.zmverify.zoho.com` | – | n/a | Zoho domain verification | Verified |
| CNAME | `_domainconnect` | `_domainconnect.gd.domaincontrol.com` | – | DNS only | GoDaddy Domain Connect; not needed on Cloudflare | Verified, optional |
| CAA | `@` | **none** | – | – | No CA restriction (Cloudflare, Vercel and Firebase can all issue) | Verified absent (NOERROR, empty) |

Also verified: **DNSSEC is not enabled** (no DS record at `.com`), so the
nameserver change cannot break validation. No AAAA, no HTTPS/SVCB records, no
wildcard. NS and SOA records are replaced by Cloudflare's and are not imported.

## SSL/TLS and zone settings (set before step 7)

- SSL/TLS mode **Full (strict)**. Proxied `www` traffic is answered by the
  Worker and the apex by a Redirect Rule, so the origin is never contacted;
  Full (strict) is the safe setting if it ever is.
- Edge Certificates: Universal SSL **Active** (covers `mynutririse.com` and
  `*.mynutririse.com`); **Always Use HTTPS on**; minimum TLS 1.2.
- Do **not** enable Cloudflare's HSTS setting. The site sends
  `Strict-Transport-Security: max-age=63072000` itself, exactly as Vercel does,
  without `includeSubDomains`, so `admin`, `auth` and `link` are unaffected.
- Rocket Loader **off**; Email Address Obfuscation **off** (it rewrites page
  HTML); leave Auto Minify/other HTML rewriting features off.
- `admin`, `auth`, `link` and the Firebase DKIM CNAMEs stay DNS only. Their
  certificates (Let's Encrypt via Vercel; Google Trust Services via Firebase)
  renew against the services they point to, which only works unproxied.

## Production cutover (⚠ = needs the owner's explicit approval)

1. ~~Export the GoDaddy zone~~ — **done and verified 2026-12-01** (see above).
   Re-run the checker on a fresh export if anything is edited at GoDaddy before step 5.
2. **Record the rollback point**: the current Vercel production deployment.
   Leave the Vercel project, its domains and its Git integration untouched.
3. **Add `mynutririse.com` to Cloudflare, Free plan**, in the same account as
   the `mynutririse-site` Worker. Import the zone file. Cloudflare's import and
   scan may set A/CNAME records to Proxied: set **every** record to DNS only,
   delete anything not in the export, and check each value against the table.
   With all records DNS only, the nameserver change moves no traffic.
   *Done 2026-12-01: imported from the zone file; Cloudflare set the 8 A/CNAME
   records to Proxied on import — all switched to DNS only before activation;
   the export's two GoDaddy NS records were removed (Cloudflare serves its own).
   Bot Preference Sync (robots.txt rewriting) was switched off at zone creation.*
4. Set the SSL/TLS and zone settings above. Create the apex Redirect Rule now
   (it does nothing while the apex is DNS only): hostname equals
   `mynutririse.com` → dynamic `concat("https://www.mynutririse.com", http.request.uri.path)`,
   308, **preserve query string**.
   *Done 2026-12-01: Full (strict); Always Use HTTPS on; min TLS 1.2; Automatic
   HTTPS Rewrites off; Email Obfuscation off; Rocket Loader off; Cloudflare HSTS
   off. Redirect Rule "Apex to www": wildcard `https://mynutririse.com/*` →
   `https://www.mynutririse.com/${1}`, 308, preserve query string (inactive
   while the apex is DNS only).*
5. ⚠ **Change the nameservers at GoDaddy** to the two Cloudflare assigns. Do
   not edit the GoDaddy zone afterwards: during propagation (up to 48 h) both
   zones answer and must stay identical. Wait for Cloudflare to show the zone
   **Active**, then run checklist A (nothing should have changed).
   *Done 2026-12-01: GoDaddy shows custom nameservers anton/roxy; Cloudflare
   zone Active; checklist A passed. GoDaddy's old zone is untouched (rollback).*
   **Verify DNS over TCP (`dig +tcp`) or DNS-over-HTTPS**: some networks
   intercept UDP port 53 and return the local resolver's answer, which looks
   authoritative but is not.
6. ⚠ **Deploy the production Worker** (needs approval; moves no traffic: the
   route only acts on proxied requests, and `www` is still DNS only).
   ```sh
   cd ~/Dev/mynutririse-website
   npm run build:cloudflare                       # production build -> ./out
   grep -c "noindex, nofollow" out/_headers       # must print 0
   npx wrangler deploy -c wrangler.production.jsonc
   npx wrangler deployments list -c wrangler.production.jsonc | head   # record the version id
   ```
   This replaces the preview Worker (same name) and turns its workers.dev
   address off.
   **Test it before switching traffic.** Cloudflare's edge already answers for
   `www` (today it passes requests to Vercel). A request pinned to the edge
   reaches the Worker route even while DNS points at Vercel:
   ```sh
   npm run build && (npx next start -p 3100 &)    # the same build, as reference
   CF_EDGE=188.114.96.6 REF=local zsh scripts/cloudflare/edge-parity.sh   # must end "0 differences"
   curl -sI --resolve www.mynutririse.com:443:188.114.96.6 https://www.mynutririse.com/ | grep -iE "^HTTP|server|strict|x-robots"
   #   expect: 200, server: cloudflare, strict-transport-security, NO x-robots-tag
   ```
   If the Worker is not reached (still Vercel headers), stop and investigate;
   nothing public has changed.
7. ⚠ **Switch the website** (needs approval). Cloudflare dashboard → DNS →
   Records:
   1. `www` CNAME → Edit → Proxy status **Proxied** → Save. The Worker serves
      www immediately.
   2. Verify (below). Only then:
   3. `mynutririse.com` A → Proxied → Save. The Redirect Rule answers the apex.
   Leave every other record DNS only.
   ```sh
   curl -sI https://www.mynutririse.com/ | grep -iE "^HTTP|server|strict|x-robots"
   curl -sI "https://mynutririse.com/about?x=1" | grep -iE "^HTTP|location"   # 308 -> https://www.mynutririse.com/about?x=1
   curl -sI http://www.mynutririse.com/about | grep -iE "^HTTP|location"       # 301/308 -> https
   node scripts/verify-seo.mjs --base https://www.mynutririse.com             # 207 URLs, 0 failing
   CF_EDGE=188.114.96.6 REF=local zsh scripts/cloudflare/edge-parity.sh                             # 0 differences
   ```
   Then checklist B.
8. Keep Vercel serving the site for at least two weeks. Never remove the
   `admin` domain from Vercel.

## Rollback (website traffic back to Vercel)

Vercel is never changed, and the `www` and apex records keep their Vercel
targets while proxied, so rollback is a proxy toggle, not a DNS edit:

1. Cloudflare → DNS → Records → `www` → Proxy status **DNS only** → Save.
2. Same for `mynutririse.com` (A 216.198.79.1) → **DNS only** → Save.
3. Check: `curl -sI https://www.mynutririse.com/ | grep -i server` → `Vercel`
   (DNS-only answers have a 5-minute TTL; most visitors switch back within
   minutes).

Do not delete the Worker or the route during a rollback; with the records DNS
only they carry no traffic. Vercel's `www` certificate is valid until
25 Feb 2027; once traffic is back on Vercel it renews itself as before.

Nameserver rollback (only if Cloudflare DNS itself fails): set GoDaddy's
nameservers back to `ns01.domaincontrol.com` / `ns02.domaincontrol.com`; the
old GoDaddy zone is intact.

## Checklists

**A. After the nameserver change (step 5), before switching the website**
- `dig NS mynutririse.com` shows the Cloudflare nameservers (from several resolvers).
- Website still Vercel: `curl -sI https://www.mynutririse.com | grep -i server` → `Vercel`.
- Email: send to and from a Zoho address; `dig MX mynutririse.com` unchanged.
  An inbound message's headers show `dkim=pass` and `spf=pass`.
- Admin: `https://admin.mynutririse.com` → 302 to `/login`; log in.
- Auth: app sign-in and a password-reset email; `https://auth.mynutririse.com/__/auth/handler` → 200.
- Link: `https://link.mynutririse.com/.well-known/apple-app-site-association` → 200 JSON;
  open one shared recipe/workout link from the app.

**B. After switching the website (step 7)**
- `curl -sI https://www.mynutririse.com` → 200, `server: cloudflare`,
  `strict-transport-security: max-age=63072000`, **no** `x-robots-tag`.
- Redirects: `http://www…/about` → https 30x; `https://mynutririse.com/about?x=1`
  → 308 `https://www.mynutririse.com/about?x=1`; `/en/about` → 308 `/about`;
  `/about/` → 308 `/about`; `/xyz` and `/ar/xyz` → 404 branded page.
- `node scripts/verify-seo.mjs --base https://www.mynutririse.com`: 207 URLs, 0 failing.
- Parity scripts against the last Vercel build: 0 differences on statuses,
  redirects, titles, descriptions, canonicals, hreflang, JSON-LD.
- `https://www.mynutririse.com/sitemap.xml` and `/robots.txt` → 200; resubmit
  the sitemap in Search Console; watch Pages and Crawl stats for a week.
- Embeds: `/embed/tools/bmi-calculator?lang=ar` → 200 Arabic, `frame-ancestors *`.
- Checklist A again (email, admin, auth, link) — none should have moved.

## Preview cleanup

The preview Worker is noindexed and free. Remove it when no longer needed:
`npx wrangler delete --name mynutririse-site` (never after cutover step 6,
when the same Worker serves production).
