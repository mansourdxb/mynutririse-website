import Link from "next/link";
import { toolPage } from "@/data/tools";
import { localePath, type Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { articlesIn } from "@/i18n/posts";

// The four calculators people search for most (Phase 1 keyword research).
const FEATURED_TOOLS = ["calorie", "tdee", "macro", "deficit"] as const;

const itemLink =
  "group block rounded-xl px-4 py-3.5 transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";
const moreLink =
  "rounded-sm text-sm font-semibold text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

/** Section 5: four free calculators and the three newest guides, as plain internal links. */
export function HomeResources({
  lang,
  t,
  tools,
}: {
  lang: Locale;
  t: Messages["home"]["resources"];
  tools: Messages["tools"]["index"]["cards"];
}) {
  const latest = articlesIn(lang).slice(0, 3);

  return (
    <section className="border-t border-line bg-surface py-16 md:py-20">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow mb-3">{t.toolsEyebrow}</p>
          <h2 className="text-h3 text-ink">{t.toolsTitle}</h2>
          <ul className="-mx-4 mt-6 divide-y divide-line">
            {FEATURED_TOOLS.map((key) => (
              <li key={key}>
                <Link href={localePath(lang, toolPage(key).href)} className={itemLink}>
                  <span className="font-semibold text-ink group-hover:text-accent-strong">{tools[key].title}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-ink-3">{tools[key].description}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <Link href={localePath(lang, "/tools")} className={moreLink}>
              {t.allTools} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
            </Link>
          </p>
        </div>

        <div>
          <p className="eyebrow mb-3">{t.guidesEyebrow}</p>
          <h2 className="text-h3 text-ink">{t.guidesTitle}</h2>
          <ul className="-mx-4 mt-6 divide-y divide-line">
            {latest.map(({ article, text }) => (
              <li key={article.slug}>
                <Link href={localePath(lang, `/blog/${article.slug}`)} className={itemLink}>
                  <span className="font-semibold text-ink group-hover:text-accent-strong">{text.title}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-ink-3">{text.description}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5">
            <Link href={localePath(lang, "/blog")} className={moreLink}>
              {t.allGuides} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
