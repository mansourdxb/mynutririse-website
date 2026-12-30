import Link from "next/link";
import Image from "next/image";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { hasPage } from "@/data/pages";
import { localePath, screenshot, type Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";

// Order, screenshot and deeper page for each core feature.
const FEATURES = [
  { key: "scan", shot: "home-scan", href: "/blog/ai-photo-calorie-tracking" },
  { key: "log", shot: "home-log", href: "/tools/macro-calculator" },
  { key: "plans", shot: "home-plans", href: "/meal-planner" },
  { key: "fasting", shot: "home-fasting", href: "/ramadan-diet-plan" },
  { key: "coach", shot: "home-coach", href: "/features" },
] as const;

const linkClass =
  "rounded-sm text-sm font-semibold text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

/**
 * Section 2: the five things people install the app for, each with a real
 * 1.2.8 screen. Phones get a swipe row (the next card peeks in); wide screens
 * get five columns. A card links to its deeper page only where that page
 * exists in the visitor's language.
 */
export function HomeFeatures({ lang, t }: { lang: Locale; t: Messages["home"]["features"] }) {
  return (
    // Follows the Explore strip, so it needs less top space than a standalone section.
    <section className="pt-12 pb-[clamp(4.5rem,2.75rem+7vw,8.5rem)] md:pt-16">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow mb-3">{t.eyebrow}</p>
          <h2 className="text-h2 text-ink">{t.title}</h2>
        </div>

        <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
          {FEATURES.map(({ key, shot, href }) => {
            const item = t.items[key];
            return (
              <li key={key} className="w-[68%] shrink-0 snap-start sm:w-[40%] lg:w-auto">
                <PhoneMockup className="mx-auto w-full max-w-[220px]" frameClassName="w-full">
                  <Image
                    src={screenshot(lang, shot)}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 200px, 60vw"
                    className="object-cover"
                  />
                </PhoneMockup>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ink-2">{item.description}</p>
                {hasPage(lang, href) && (
                  <p className="mt-3">
                    <Link href={localePath(lang, href)} className={linkClass}>
                      {item.link} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
                    </Link>
                  </p>
                )}
              </li>
            );
          })}
        </ul>

        <p className="mt-8">
          <Link href={localePath(lang, "/features")} className={linkClass}>
            {t.more} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
