/**
 * next/image loader for the static (Cloudflare) build only. There is no image
 * server there, so every size is generated at build time by
 * scripts/cloudflare/images.mjs into /_img/, and this loader just names the
 * file for the width the browser asked for. Widths come from next.config.ts.
 *
 * SVGs and anything outside /public are passed through unchanged.
 */
export default function staticImageLoader({ src, width }: { src: string; width: number }): string {
  if (!src.startsWith("/") || src.startsWith("/_next/") || src.endsWith(".svg")) return src;
  const dot = src.lastIndexOf(".");
  return `/_img${src.slice(0, dot)}.w${width}.webp`;
}
