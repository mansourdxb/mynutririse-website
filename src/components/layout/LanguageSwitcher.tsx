"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { hasPage } from "@/data/pages";
import { locales, localeNames, localePath, type Locale } from "@/i18n/config";

/** The current page's path with any language prefix removed ("/ar/about" -> "/about"). */
function basePath(pathname: string): string {
  const parts = pathname.split("/");
  if ((locales as readonly string[]).includes(parts[1] ?? "")) parts.splice(1, 1);
  return parts.join("/") || "/";
}

// Simplified 3:2 flags, drawn inline (no image requests). English uses the US
// flag; Arabic uses the Saudi flag.
const FLAGS: Record<Locale, React.ReactNode> = {
  en: (
    <>
      <rect width="30" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#B22234" />
      ))}
      <rect width="12" height={(7 * 20) / 13} fill="#3C3B6E" />
    </>
  ),
  // Saudi flag, simplified: at this size the script reads as one white wave above the sword.
  ar: (
    <>
      <rect width="30" height="20" fill="#006C35" />
      <path
        d="M7.5 8.5c1.2-1.4 2.3-1.4 3.4 0s2.3 1.4 3.4 0 2.3-1.4 3.4 0 2.3 1.4 3.4 0"
        fill="none"
        stroke="#fff"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M8 13.2h13.5M21.5 12.2v2" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  de: (
    <>
      <rect width="30" height="6.67" fill="#000" />
      <rect y="6.67" width="30" height="6.67" fill="#DD0000" />
      <rect y="13.33" width="30" height="6.67" fill="#FFCE00" />
    </>
  ),
  es: (
    <>
      <rect width="30" height="20" fill="#AA151B" />
      <rect y="5" width="30" height="10" fill="#F1BF00" />
    </>
  ),
  fr: (
    <>
      <rect width="10" height="20" fill="#002395" />
      <rect x="10" width="10" height="20" fill="#fff" />
      <rect x="20" width="10" height="20" fill="#ED2939" />
    </>
  ),
  ru: (
    <>
      <rect width="30" height="6.67" fill="#fff" />
      <rect y="6.67" width="30" height="6.67" fill="#0039A6" />
      <rect y="13.33" width="30" height="6.67" fill="#D52B1E" />
    </>
  ),
};

function Flag({ lang }: { lang: Locale }) {
  return (
    <svg
      viewBox="0 0 30 20"
      className="h-3.5 w-5 shrink-0 rounded-[3px] shadow-[0_0_0_1px_rgb(0_0_0/0.12)]"
      aria-hidden="true"
    >
      {FLAGS[lang]}
    </svg>
  );
}

export function LanguageSwitcher({
  lang,
  label,
  variant = "menu",
}: {
  lang: Locale;
  label: string;
  variant?: "menu" | "list";
}) {
  const pathname = usePathname();
  const path = basePath(pathname ?? "/");
  const menuRef = useRef<HTMLDetailsElement>(null);

  // Close the menu on a tap or click anywhere else, on Escape, and after
  // navigating (the header stays mounted across pages).
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    menu.open = false;
    const onPointerDown = (e: PointerEvent) => {
      if (menu.open && !menu.contains(e.target as Node)) menu.open = false;
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu.open) {
        menu.open = false;
        menu.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [pathname]);

  const links = locales.map((l) => (
    <Link
      key={l}
      // A page missing in a language links to that language's home page.
      href={localePath(l, hasPage(l, path) ? path : "/")}
      hrefLang={l}
      lang={l}
      aria-current={l === lang ? "true" : undefined}
      className={
        variant === "menu"
          ? `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-surface-2 ${l === lang ? "bg-accent-soft font-semibold text-accent-strong" : "text-ink-2"}`
          : `inline-flex items-center gap-2 text-sm transition-colors hover:text-accent-strong ${l === lang ? "font-semibold text-ink" : ""}`
      }
    >
      <Flag lang={l} />
      {localeNames[l]}
    </Link>
  ));

  if (variant === "list") {
    return (
      <nav aria-label={label} className="flex flex-wrap gap-x-4 gap-y-2">
        {links}
      </nav>
    );
  }

  return (
    <details ref={menuRef} className="group relative">
      <summary
        aria-label={label}
        className="flex cursor-pointer list-none items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink-2 transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden"
      >
        <Flag lang={lang} />
        <span className="uppercase">{lang}</span>
        <svg
          className="h-3.5 w-3.5 transition-transform group-open:rotate-180"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </summary>
      <div className="absolute end-0 top-full z-50 mt-2 w-48 rounded-2xl border border-line bg-surface p-1.5 shadow-[var(--elev-2)]">
        {links}
      </div>
    </details>
  );
}
