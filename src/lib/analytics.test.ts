import { describe, expect, it } from "vitest";
import { factsFor } from "@/data/facts";
import { locales, type Locale } from "@/i18n/config";
import { PRIVACY_ANALYTICS_SECTION, UMAMI_WEBSITE_ID, analyticsEnabled } from "./analytics";

const privacy = async (lang: Locale) => (await import(`../i18n/messages/${lang}/privacy.ts`)).default(factsFor(lang));
const analytics = async (lang: Locale) => import(`../i18n/messages/${lang}/privacyAnalytics.ts`);

describe("website analytics and its privacy disclosure", () => {
  it("never tracks without the privacy section published", () => {
    if (analyticsEnabled) expect(PRIVACY_ANALYTICS_SECTION).toBe(true);
  });

  it("is off for this release: no Umami website ID and no §11 (owner decision 2026-12-01)", () => {
    expect(UMAMI_WEBSITE_ID).toBe("");
    expect(analyticsEnabled).toBe(false);
    expect(PRIVACY_ANALYTICS_SECTION).toBe(false);
  });

  // The published policy (live since 29 May 2026): sections 1–10, that date, no analytics.
  const PUBLISHED_DATE: Record<Locale, string> = {
    en: "Last updated: May 29, 2026",
    ar: "آخر تحديث: 29 مايو 2026",
    de: "Zuletzt aktualisiert: 29. Mai 2026",
    es: "Última actualización: 29 de mayo de 2026",
    fr: "Dernière mise à jour\u00a0: 29 mai 2026",
    ru: "Обновлено: 29 мая 2026 г.",
  };

  it.each(locales)("%s privacy page is the published policy and never mentions Umami", async (lang) => {
    const page = await privacy(lang);
    expect(JSON.stringify(page)).not.toMatch(/umami/i);
    expect(page.lastUpdated).toBe(PUBLISHED_DATE[lang]);
    expect(page.sections).toHaveLength(10);
    expect(page.sections.some((s: { heading: string }) => s.heading.startsWith("11."))).toBe(false);
  });

  it.each(locales)("%s keeps the approved §11 wording for a later release", async (lang) => {
    const { analyticsSection, analyticsLastUpdated } = await analytics(lang);
    expect(analyticsSection.heading).toMatch(/^11\. /);
    expect(analyticsLastUpdated).toMatch(/2026/);
    const text = JSON.stringify(analyticsSection);
    expect(text).toContain("<umamiPrivacy>");
    expect(text).toContain("<umamiDpa>");
  });

  it("keeps the exact approved English sentences and the corrected Arabic bullet", async () => {
    const en = JSON.stringify((await analytics("en")).analyticsSection);
    expect(en).toContain("The IP address is not stored as a field in Umami’s standard analytics records.");
    expect(en).toContain("Under Umami Cloud’s Hobby plan, analytics data is retained in production for six months.");
    const ar = JSON.stringify((await analytics("ar")).analyticsSection);
    expect(ar).toContain("رابط الصفحة، بما في ذلك أي معاملات استعلام، وعنوان الصفحة.");
  });
});
