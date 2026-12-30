import Link from "next/link";
import { pathOr } from "@/data/pages";
import { localePath, type Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";

// 24×24 stroke icons, drawn inline (no icon library).
const ICONS = {
  scan: (
    <>
      <path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2" />
      <circle cx="12" cy="12" r="3.5" />
    </>
  ),
  plans: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M4 10h16M9 3v4M15 3v4M8.5 14.5l2 2 4-4" />
    </>
  ),
  recipes: (
    <>
      <path d="M4 11h16a8 8 0 0 1-16 0Z" />
      <path d="M9 7c0-1.5 1-1.5 1-3M14 7c0-1.5 1-1.5 1-3" />
    </>
  ),
  tools: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" />
    </>
  ),
  guides: (
    <>
      <path d="M4 5a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2V5Z" />
      <path d="M4 20a2 2 0 0 0 2 2h12v-4M8 8h6" />
    </>
  ),
};

/**
 * Directly under the hero: one compact row of links to the main parts of the
 * site, so the page visibly continues on the first screen. Labels reuse
 * existing nav and feature strings; links go to the same pages as the nav.
 */
export function HomeExplore({
  lang,
  nav,
  scanLabel,
}: {
  lang: Locale;
  nav: Messages["common"]["nav"];
  scanLabel: string;
}) {
  const items = [
    { key: "scan", label: scanLabel, href: "/blog/ai-photo-calorie-tracking" },
    // /meal-planner exists only in some languages; /quiz builds a plan in every one.
    { key: "plans", label: nav.mealPlans, href: pathOr(lang, "/meal-planner", "/quiz") },
    { key: "recipes", label: nav.recipes, href: "/recipes" },
    { key: "tools", label: nav.calculators, href: "/tools" },
    { key: "guides", label: nav.guides, href: "/blog" },
  ] as const;

  return (
    <section className="pb-4 md:pb-6">
      <ul className="container-page grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
        {items.map(({ key, label, href }) => (
          <li key={key} className={key === "scan" ? "col-span-2 sm:col-span-1" : undefined}>
            <Link
              href={localePath(lang, href)}
              className={`group flex h-full gap-2.5 rounded-2xl border border-line bg-surface px-3.5 py-3.5 shadow-[var(--elev-1)] transition-[border-color,box-shadow] hover:border-accent/50 hover:shadow-[var(--elev-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas sm:flex-row sm:items-center sm:gap-3 sm:px-4 ${
                // Phones: the full-width scan card stays a row; half-width cards stack the icon over the label.
                key === "scan" ? "flex-row items-center" : "flex-col items-start"
              }`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-strong">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {ICONS[key]}
                </svg>
              </span>
              <span className="min-w-0 flex-1 hyphens-auto font-display text-[0.9375rem] font-bold leading-snug text-ink group-hover:text-accent-strong">
                {label}
              </span>
              <span aria-hidden="true" className="hidden text-ink-3 sm:inline-block group-hover:text-accent-strong rtl:-scale-x-100">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
