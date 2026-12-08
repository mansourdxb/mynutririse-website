import Link from "next/link";
import Image from "next/image";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { hasPage } from "@/data/pages";
import { localePath, screenshot, type Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";

const LINKS = [
  { key: "arabic", href: "/arabic-calorie-counter" },
  { key: "halal", href: "/halal-nutrition-app" },
  { key: "gulf", href: "/blog/calories-in-gulf-arabic-dishes" },
] as const;

/**
 * Section 4: the real difference — Arabic, Gulf and world cuisines, a dish
 * catalogue screened for pork and alcohol, and an app in six languages. Shows
 * the visitor's own cuisines screen beside the Arabic Today screen, so every
 * language sees the right-to-left app.
 */
export function HomeCulture({ lang, t }: { lang: Locale; t: Messages["home"]["culture"] }) {
  const links = LINKS.filter((l) => hasPage(lang, l.href));
  return (
    <section className="section-y">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow mb-3">{t.eyebrow}</p>
          <h2 className="text-h2 text-ink">{t.title}</h2>
          <p className="mt-5 text-lead text-ink-2">{t.body}</p>
          <ul className="mt-6 space-y-3">
            {t.points.map((point) => (
              <li key={point} className="flex gap-3 text-ink-2">
                <svg
                  className="mt-1 h-4 w-4 shrink-0 text-accent"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 8.5l3.2 3L13 4.5" />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          {links.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {links.map((l) => (
                <li key={l.key}>
                  <Link
                    href={localePath(lang, l.href)}
                    className="rounded-sm text-sm font-semibold text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                  >
                    {t.links[l.key]} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-start justify-center gap-5 sm:gap-8">
          {[
            { src: screenshot(lang, "home-cuisines"), alt: t.screenshotAlt, offset: "" },
            { src: screenshot("ar", "home-today"), alt: t.rtlAlt, offset: "mt-12" },
          ].map((s) => (
            <PhoneMockup key={s.src} className={`w-[44%] max-w-[230px] ${s.offset}`} frameClassName="w-full">
              <Image src={s.src} alt={s.alt} fill sizes="(min-width: 1024px) 230px, 42vw" className="object-cover" />
            </PhoneMockup>
          ))}
        </div>
      </div>
    </section>
  );
}
