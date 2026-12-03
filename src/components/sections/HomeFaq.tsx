import Link from "next/link";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { localePath, type Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { rich } from "@/i18n/rich";

/**
 * Section 6: short honest answers, then the final download call. Native
 * <details> accordion: every answer is in the server HTML (it backs the
 * FAQPage JSON-LD), it works without JS, and `name` keeps one item open at a
 * time. Carries the #premium anchor that older links point to.
 */
export function HomeFaq({
  lang,
  t,
  download,
  store,
}: {
  lang: Locale;
  t: Messages["home"]["faq"];
  download: Messages["home"]["download"];
  store: Messages["common"]["store"];
}) {
  return (
    <section id="premium" className="scroll-mt-20 section-y">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <p className="eyebrow mb-3">{t.eyebrow}</p>
          <h2 className="text-h2 text-ink">{t.title}</h2>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface">
          {t.items.map((faq, i) => (
            <details key={faq.question} name="home-faq" open={i === 0} className="group border-b border-line last:border-b-0">
              <summary className="flex w-full cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-start transition-colors hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-6 [&::-webkit-details-marker]:hidden">
                <span className="font-medium text-ink group-open:text-accent-strong">{faq.question}</span>
                <svg
                  className="h-4 w-4 shrink-0 text-ink-3 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M2 4.5L6 8.5L10 4.5" />
                </svg>
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-ink-2 sm:px-6">{faq.answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-ink-3">
          {rich(t.more, {
            link: (c) => (
              <Link
                href={localePath(lang, "/support")}
                className="rounded-sm font-medium text-accent-strong underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {c}
              </Link>
            ),
          })}
        </p>

        <div id="download" className="mt-16 scroll-mt-20 rounded-3xl bg-accent-soft px-6 py-10 text-center sm:px-10">
          <h2 className="text-h3 text-ink">{download.title}</h2>
          <p className="mt-3 text-ink-2">{download.lead}</p>
          <StoreBadges lang={lang} t={store} className="mt-7 justify-center" placement="final_cta" />
        </div>
      </div>
    </section>
  );
}
