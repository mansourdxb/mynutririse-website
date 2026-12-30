import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { downloadClickAttrs } from "@/lib/analytics";
import { storeUrl } from "@/lib/storeLinks";
import type { Messages } from "@/i18n/messages";

/**
 * Official App Store and Google Play badges, in the page's language.
 *
 * Artwork: public/badges/app-store-<lang>.svg is Apple's file, unmodified
 * (toolbox.marketingtools.apple.com). public/badges/google-play-<lang>.png is
 * Google's file (play.google.com/intl/<lang>/badges) with only its transparent
 * padding trimmed, so both badges line up at the same visual height.
 *
 * Apple asks for a minimum badge height of 40px; every size here is 40px or more.
 */
const APPLE_RATIO = 119.66407 / 40; // viewBox of the Apple SVG (French is wider)
const APPLE_RATIO_FR = 126.50751 / 40;
const GOOGLE_RATIO: Record<Locale, number> = {
  en: 564 / 168,
  ar: 564 / 168,
  de: 646 / 192,
  es: 646 / 192,
  fr: 646 / 192,
  ru: 646 / 192,
};

const HEIGHT = { sm: 40, md: 48 } as const;

export function StoreBadge({
  store,
  lang,
  t,
  size = "md",
  placement = "page",
}: {
  store: "apple" | "google";
  lang: Locale;
  t: Messages["common"]["store"];
  size?: keyof typeof HEIGHT;
  /** Where the badge sits (header, hero, footer…), reported with download clicks. */
  placement?: string;
}) {
  const h = HEIGHT[size];
  const apple = store === "apple";
  const ratio = apple ? (lang === "fr" ? APPLE_RATIO_FR : APPLE_RATIO) : GOOGLE_RATIO[lang];
  const label = apple ? `${t.appleSmall} ${t.appleBig}` : `${t.googleSmall} ${t.googleBig}`;
  return (
    <a
      href={storeUrl(store, lang, placement)}
      target="_blank"
      rel="noopener"
      data-store={store}
      {...downloadClickAttrs(store, lang, placement)}
      className="inline-block shrink-0 rounded-[9px] transition-transform duration-150 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <Image
        src={apple ? `/badges/app-store-${lang}.svg` : `/badges/google-play-${lang}.png`}
        alt={label}
        width={Math.round(h * ratio)}
        height={h}
        unoptimized
        className="block"
        style={{ height: h, width: "auto" }}
      />
    </a>
  );
}

export function StoreBadges({
  lang,
  t,
  size = "md",
  className = "",
  placement = "page",
}: {
  lang: Locale;
  t: Messages["common"]["store"];
  size?: keyof typeof HEIGHT;
  className?: string;
  placement?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <StoreBadge store="apple" lang={lang} t={t} size={size} placement={placement} />
      <StoreBadge store="google" lang={lang} t={t} size={size} placement={placement} />
    </div>
  );
}
