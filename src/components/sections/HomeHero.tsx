import Link from "next/link";
import Image from "next/image";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { localePath, screenshot, type Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { rich } from "@/i18n/rich";

/** Section 1: what the app is, where to get it, and the real Today screen. Visible on first paint. */
export function HomeHero({
  lang,
  t,
  store,
}: {
  lang: Locale;
  t: Messages["home"]["hero"];
  store: Messages["common"]["store"];
}) {
  return (
    <section className="bg-gradient-to-b from-accent-soft/70 to-canvas pt-24 pb-14 md:pt-32 md:pb-20 lg:pt-24 lg:pb-8">
      {/* Phones: the app screenshot comes right after the store badges, so its top shows at the
          bottom of the first screen and tells visitors the page goes on. Desktop: screenshot on the right. */}
      <div className="container-page grid items-center gap-x-16 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
        <div className="text-center lg:col-start-1 lg:row-start-1 lg:text-start">
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h1 className="text-display text-ink">
            {rich(t.title, { hl: (c) => <span className="text-accent-strong">{c}</span> })}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lead text-ink-2 lg:mx-0 lg:mt-5 lg:max-w-[42rem]">{t.lead}</p>

          <StoreBadges lang={lang} t={store} className="mt-8 justify-center lg:mt-7 lg:justify-start" placement="hero" />
          <p className="mt-3 text-sm text-ink-3">{store.reassurance}</p>
        </div>

        <div className="text-center lg:col-start-1 lg:row-start-2 lg:text-start">
          <ul className="mt-8 flex flex-wrap justify-center gap-2 lg:mt-6 lg:justify-start">
            {t.facts.map((fact) => (
              <li
                key={fact}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-ink-2"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {fact}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm lg:mt-5">
            <Link
              href={localePath(lang, "/quiz")}
              className="rounded-sm font-semibold text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              {t.quizLink}
            </Link>
          </p>
        </div>

        <PhoneMockup className="row-start-2 mx-auto mt-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0" frameClassName="w-[240px] lg:w-[300px]">
          <Image
            src={screenshot(lang, "home-today")}
            alt={t.screenshotAlt}
            fill
            sizes="(min-width: 1024px) 300px, 240px"
            loading="eager"
            fetchPriority="high"
            className="object-cover"
          />
        </PhoneMockup>
      </div>
    </section>
  );
}
