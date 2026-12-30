import { describe, expect, it } from "vitest";
import staticImageLoader from "./static-image-loader";
import { WIDTHS } from "../../scripts/cloudflare/images.mjs";

describe("Cloudflare static image loader", () => {
  it("names the pre-generated WebP for a public image", () => {
    expect(staticImageLoader({ src: "/screenshots/ar/home-today.webp", width: 640 })).toBe(
      "/_img/screenshots/ar/home-today.w640.webp",
    );
    expect(staticImageLoader({ src: "/badges/google-play-en.png", width: 256 })).toBe("/_img/badges/google-play-en.w256.webp");
  });

  it("passes SVGs and Next assets through untouched", () => {
    expect(staticImageLoader({ src: "/badges/app-store-en.svg", width: 384 })).toBe("/badges/app-store-en.svg");
    expect(staticImageLoader({ src: "/_next/static/media/x.png", width: 640 })).toBe("/_next/static/media/x.png");
  });

  it("generates exactly the widths next.config.ts lets next/image request", async () => {
    process.env.STATIC_EXPORT = "1";
    const { default: config } = await import("../../next.config");
    delete process.env.STATIC_EXPORT;
    const requested = [...(config.images?.imageSizes ?? []), ...(config.images?.deviceSizes ?? [])].sort((a, b) => a - b);
    expect([...WIDTHS].sort((a: number, b: number) => a - b)).toEqual(requested);
  });
});
