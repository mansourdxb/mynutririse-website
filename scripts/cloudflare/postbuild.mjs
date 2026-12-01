// Turns `STATIC_EXPORT=1 next build` output (./out) into the site Cloudflare
// serves. Run by `npm run build:cloudflare`; never part of the Vercel build.
//
// What it replaces from the Vercel setup:
//   - src/proxy.ts served English at unprefixed URLs from the /en route tree.
//     Here the /en tree is moved to the root, and /en/* gets a 308 in
//     _redirects, so every URL stays exactly where it is today.
//   - next.config.ts headers() for /embed/*  ->  _headers (plus the Worker for
//     the ?lang= embed URLs, see worker.js).
//   - the Next image optimizer  ->  pre-generated sizes (images.mjs).
//
// CF_PREVIEW=1 adds a site-wide noindex header, for workers.dev previews only.

import { existsSync, readdirSync, readFileSync, renameSync, rmSync, copyFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { generateImages } from "./images.mjs";

const OUT = "out";
const LANGS = ["en", "ar", "de", "es", "fr", "ru"];
const PLACEHOLDER = "__unused-404"; // see src/app/[lang]/[...rest]/page.tsx

if (!existsSync(join(OUT, "en.html"))) throw new Error("out/ is not a fresh static export (run STATIC_EXPORT=1 next build)");

// 1. Each language's 404 page is the placeholder render of its catch-all.
//    Cloudflare serves the nearest 404.html with a 404 status.
for (const lang of LANGS) {
  const dir = join(OUT, lang);
  copyFileSync(join(dir, `${PLACEHOLDER}.html`), join(dir, "404.html"));
  for (const f of [`${PLACEHOLDER}.html`, `${PLACEHOLDER}.txt`, PLACEHOLDER]) rmSync(join(dir, f), { recursive: true, force: true });
}

// 2. Promote English to the root.
for (const entry of readdirSync(join(OUT, "en"))) {
  const to = join(OUT, entry);
  if (existsSync(to) && entry !== "404.html") throw new Error(`English entry would overwrite ${to}`);
  rmSync(to, { recursive: true, force: true });
  renameSync(join(OUT, "en", entry), to);
}
rmSync(join(OUT, "en"), { recursive: true });
renameSync(join(OUT, "en.html"), join(OUT, "index.html"));
renameSync(join(OUT, "en.txt"), join(OUT, "index.txt"));
// Next's own generic not-found route is replaced by the localized 404 above.
for (const f of ["_not-found.html", "_not-found.txt", "_not-found"]) rmSync(join(OUT, f), { recursive: true, force: true });

// 2b. Pages that call notFound() (a page missing in that language, an unknown
//     author) are still written out by the export, as a 404 page with a 200
//     status. Delete them so Cloudflare answers 404 there, as Vercel does.
const NOT_FOUND_MARK = "NEXT_HTTP_ERROR_FALLBACK;404";
const hasHtml = (d) => readdirSync(d).some((e) => (statSync(join(d, e)).isDirectory() ? hasHtml(join(d, e)) : e.endsWith(".html")));
const notFoundPages = [];
const walkHtml = (d) => {
  for (const e of readdirSync(d)) {
    const p = join(d, e);
    if (statSync(p).isDirectory()) { if (e !== "_next") walkHtml(p); continue; }
    if (e.endsWith(".html") && e !== "404.html" && readFileSync(p, "utf8").includes(NOT_FOUND_MARK)) notFoundPages.push(p);
  }
};
walkHtml(OUT);
const removed = [];
for (const p of notFoundPages) {
  const base = p.slice(0, -".html".length);
  rmSync(p);
  rmSync(`${base}.txt`, { force: true });
  // Its RSC segment folder, unless real pages live underneath it.
  if (existsSync(base) && !hasHtml(base)) rmSync(base, { recursive: true });
  removed.push(base.slice(OUT.length));
}
console.log(`cloudflare postbuild: removed ${removed.length} not-found renders`);

// 3. Redirects: one English URL per page, as on Vercel.
// Trailing slashes get a permanent 308 like on Vercel (Cloudflare's own
// html_handling would answer 307). Paths are at most four segments deep.
writeFileSync(
  join(OUT, "_redirects"),
  [
    "/en / 308",
    "/en/* /:splat 308",
    "/:a/ /:a 308",
    "/:a/:b/ /:a/:b 308",
    "/:a/:b/:c/ /:a/:b/:c 308",
    "/:a/:b/:c/:d/ /:a/:b/:c/:d 308",
    "",
  ].join("\n"),
);

// 4. Headers.
const headers = [
  // Same HSTS policy Vercel sends today (no includeSubDomains: admin, auth and
  // link are served by Vercel and Firebase and keep their own policies).
  "/*",
  "  Strict-Transport-Security: max-age=63072000",
  ...(process.env.CF_PREVIEW === "1" ? ["  X-Robots-Tag: noindex, nofollow"] : []),
  "/embed/*",
  "  Content-Security-Policy: frame-ancestors *",
  "  X-Robots-Tag: noindex, follow",
  "/_next/static/*",
  "  Cache-Control: public, max-age=31536000, immutable",
];
writeFileSync(join(OUT, "_headers"), headers.join("\n") + "\n");

// 5. Image sizes for next/image (src/lib/static-image-loader.ts).
const made = await generateImages(OUT);

const count = (d) => readdirSync(d).reduce((n, e) => (statSync(join(d, e)).isDirectory() ? n + count(join(d, e)) : n + 1), 0);
console.log(`cloudflare postbuild: ${made} image variants, ${count(OUT)} files in ${OUT}/${process.env.CF_PREVIEW === "1" ? " (preview: noindex)" : ""}`);
