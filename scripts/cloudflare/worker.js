// Cloudflare Worker for the static site. It runs ONLY for /embed/tools/*
// (run_worker_first in wrangler.jsonc); every other request is served straight
// from static assets and never invokes this code.
//
// It replaces the one rule in src/proxy.ts that depends on a query string:
// /embed/tools/<name>?lang=<lang>  ->  /embed/<lang>/tools/<name>.
// Headers from _headers are not applied to Worker responses, so the embed
// headers are set here too.

const PREFIXED = ["ar", "de", "es", "fr", "ru"];

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/embed/tools/")) return env.ASSETS.fetch(request);

    const requested = url.searchParams.get("lang") ?? "";
    const lang = PREFIXED.includes(requested) ? requested : "en";
    const target = new URL(`/embed/${lang}${url.pathname.slice("/embed".length)}`, url.origin);
    const asset = await env.ASSETS.fetch(new Request(target, request));

    const response = new Response(asset.body, asset);
    response.headers.set("Content-Security-Policy", "frame-ancestors *");
    response.headers.set("X-Robots-Tag", "noindex, follow");
    response.headers.set("Strict-Transport-Security", "max-age=63072000");
    return response;
  },
};

export default worker;
