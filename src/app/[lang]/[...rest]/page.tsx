import { notFound } from "next/navigation";

// Any unknown path inside a language renders that language's 404 page.
export default function CatchAll() {
  notFound();
}

// Cloudflare static export only (STATIC_EXPORT=1): the export requires
// generateStaticParams, so it gets one placeholder path whose render becomes
// each language's 404.html (scripts/cloudflare/postbuild.mjs). In the normal
// build this stays undefined on purpose — defining it there replaces the
// branded 404 with Next's generic one.
export const generateStaticParams =
  process.env.STATIC_EXPORT === "1" ? () => [{ rest: ["__unused-404"] }] : undefined;
