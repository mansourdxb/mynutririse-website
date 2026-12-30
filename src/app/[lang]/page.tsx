import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/HomeHero";
import { HomeExplore } from "@/components/sections/HomeExplore";
import { HomeFeatures } from "@/components/sections/HomeFeatures";
import { HomeSteps } from "@/components/sections/HomeSteps";
import { HomeCulture } from "@/components/sections/HomeCulture";
import { HomeResources } from "@/components/sections/HomeResources";
import { HomeFaq } from "@/components/sections/HomeFaq";
import {
  APP_STORE_URL,
  BASE_URL,
  BRAND,
  ORGANIZATION_ID,
  PLAY_STORE_URL,
  absoluteUrl,
  screenshot,
  type Locale,
} from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";
import { getMessages } from "@/i18n/messages";

// Screens listed in the MobileApplication JSON-LD (public/screenshots/<lang>/).
const jsonLdScreens = ["home-today", "home-scan", "home-log", "home-plans", "home-fasting", "home-coach"];

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const lang = (await params).lang as Locale;
  const { site } = getMessages(lang).common;
  // The home title already carries the brand, so it skips the title template.
  return pageMetadata(lang, "/", { title: { absolute: site.title }, description: site.description });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = (await params).lang as Locale;
  const m = getMessages(lang);
  const t = m.home;

  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    "@id": `${BASE_URL}/#app`,
    name: BRAND,
    operatingSystem: "iOS, Android",
    applicationCategory: "HealthApplication",
    description: t.jsonLd.appDescription,
    inLanguage: lang,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    url: absoluteUrl(lang, "/"),
    installUrl: [APP_STORE_URL, PLAY_STORE_URL],
    screenshot: jsonLdScreens.map((name) => `${BASE_URL}${screenshot(lang, name)}`),
    publisher: { "@id": ORGANIZATION_ID },
    // TODO(owner): add aggregateRating only from real store rating data
    // (ratingValue + ratingCount). No rating figures exist in the codebase.
  };

  // Site name signal for Google results (developers.google.com/search/docs/appearance/site-names).
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: BRAND,
    alternateName: ["mynutririse", "mynutririse.com"],
    url: `${BASE_URL}/`,
    inLanguage: lang,
    publisher: { "@id": ORGANIZATION_ID },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faq.items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeHero lang={lang} t={t.hero} store={m.common.store} />
      <HomeExplore lang={lang} nav={m.common.nav} scanLabel={t.features.items.scan.title} />
      <HomeFeatures lang={lang} t={t.features} />
      <HomeSteps t={t.steps} />
      <HomeCulture lang={lang} t={t.culture} />
      <HomeResources lang={lang} t={t.resources} tools={m.tools.index.cards} />
      <HomeFaq lang={lang} t={t.faq} download={t.download} store={m.common.store} />
    </>
  );
}
