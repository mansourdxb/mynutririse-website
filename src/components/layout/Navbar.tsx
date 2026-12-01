"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { StoreBadge, StoreBadges } from "@/components/ui/StoreBadges";
import { LanguageSwitcher } from "./LanguageSwitcher";

/**
 * Site header, on every page.
 *  - xl (1280px+): six links, language, both official store badges.
 *  - md to xl: four links, language, one "Download" button (/download picks
 *    the store for the device; on a computer it shows both).
 *  - below md: logo, language, menu. The menu sheet holds every link and both badges.
 */
export function Navbar({
  lang,
  t,
  store,
}: {
  lang: Locale;
  t: Messages["common"]["nav"];
  store: Messages["common"]["store"];
}) {
  const links = [
    { href: "/features", label: t.features, mid: true },
    // /quiz builds a personal meal plan and exists in every language
    // (/meal-planner exists only in en, ar and ru).
    { href: "/quiz", label: t.mealPlans, mid: true },
    { href: "/recipes", label: t.recipes, mid: false },
    { href: "/tools", label: t.calculators, mid: true },
    { href: "/blog", label: t.guides, mid: true },
    { href: "/support", label: t.support, mid: false },
  ].map((l) => ({ ...l, href: localePath(lang, l.href) }));

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      menuButton?.focus();
    };
  }, [open]);

  const linkClass =
    "rounded-sm text-[0.9375rem] font-medium text-ink-2 transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-canvas/95 backdrop-blur-md transition-[border-color] duration-200 supports-[backdrop-filter]:bg-canvas/85 ${
          scrolled ? "border-line" : "border-transparent"
        }`}
      >
        <nav className="container-page flex h-14 items-center gap-6 md:h-16" aria-label={t.menuLabel}>
          <Link
            href={localePath(lang, "/")}
            className="flex shrink-0 items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Image src="/logo.png" alt={t.logoAlt} width={28} height={28} className="h-7 w-7" loading="eager" />
            <span className="font-display text-lg font-bold text-ink">MyNutriRise</span>
          </Link>

          <ul className="hidden flex-1 items-center gap-6 md:flex lg:gap-7">
            {links.map((l) => (
              <li key={l.href} className={l.mid ? "" : "hidden xl:block"}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="ms-auto flex items-center gap-3">
            <LanguageSwitcher lang={lang} label={t.language} />
            <Link
              href={localePath(lang, "/download")}
              className="btn-primary hidden px-4 py-2 text-sm md:inline-flex xl:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              {t.download}
            </Link>
            <div className="hidden items-center gap-2 xl:flex">
              <StoreBadge store="apple" lang={lang} t={store} size="sm" placement="header" />
              <StoreBadge store="google" lang={lang} t={store} size="sm" placement="header" />
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-ink md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={t.openMenu}
              aria-expanded={open}
              aria-controls="site-menu"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.menuLabel}
          className="fixed inset-0 z-[60] flex flex-col bg-canvas md:hidden"
        >
          <div className="container-page flex h-14 items-center justify-between">
            <span className="font-display text-lg font-bold text-ink">MyNutriRise</span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={t.closeMenu}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div className="container-page flex flex-1 flex-col overflow-y-auto pb-[max(2rem,env(safe-area-inset-bottom))]">
            <ul className="divide-y divide-line border-y border-line">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 text-lg font-medium text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                  >
                    {l.label}
                    <span aria-hidden="true" className="text-ink-4 rtl:-scale-x-100">
                      ›
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <StoreBadges lang={lang} t={store} className="mt-8" placement="menu" />
            <div className="mt-8">
              <LanguageSwitcher lang={lang} label={t.language} variant="list" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
