import { describe, expect, it } from "vitest";
import { APP_STORE_URL, PLAY_STORE_URL, locales } from "@/i18n/config";
import { APP_STORE_PROVIDER_TOKEN, UTM_SOURCE, campaignToken, storeUrl } from "./storeLinks";

const PLACEMENTS = ["header", "hero", "menu", "footer", "final_cta", "page", "mobile_bar", "download_redirect", "download", "halal", "article", "landing", "tool", "cta", "quiz", "compare"];

describe("store campaign links", () => {
  it.each(locales)("%s: every campaign token fits Apple's 30-character limit and allowed characters", (lang) => {
    for (const p of PLACEMENTS) {
      const ct = campaignToken(lang, p);
      expect(ct).toBe(`web_${lang}_${p}`);
      expect(ct.length).toBeLessThanOrEqual(30);
      expect(ct).toMatch(/^[a-z0-9_]+$/);
    }
  });

  it("Google Play keeps the same listing and carries a URL-encoded UTM referrer", () => {
    const url = new URL(storeUrl("google", "ru", "landing"));
    const listing = new URL(PLAY_STORE_URL);
    expect(url.origin + url.pathname).toBe(listing.origin + listing.pathname);
    expect(url.searchParams.get("id")).toBe(new URL(PLAY_STORE_URL).searchParams.get("id"));
    const ref = new URLSearchParams(url.searchParams.get("referrer")!);
    expect(ref.get("utm_source")).toBe(UTM_SOURCE);
    expect(ref.get("utm_medium")).toBe("website");
    expect(ref.get("utm_campaign")).toBe("web_ru_landing");
    expect(storeUrl("google", "ru", "landing")).toContain("&referrer=utm_source%3D");
    expect(url.searchParams.get("referrer")!.length).toBeLessThanOrEqual(512);
  });

  it("App Store stays untagged until the provider token is set (Apple needs both pt and ct)", () => {
    const url = storeUrl("apple", "ar", "hero");
    if ((APP_STORE_PROVIDER_TOKEN as string) === "") {
      expect(url).toBe(APP_STORE_URL);
    } else {
      const u = new URL(url);
      expect(u.origin + u.pathname).toBe(APP_STORE_URL);
      expect(u.searchParams.get("pt")).toBe(APP_STORE_PROVIDER_TOKEN);
      expect(u.searchParams.get("ct")).toBe("web_ar_hero");
      expect(u.searchParams.get("mt")).toBe("8");
    }
  });
});
