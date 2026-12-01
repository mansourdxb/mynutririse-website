"use client";

import { useEffect, useSyncExternalStore } from "react";
import Image from "next/image";
import { APP_STORE_URL, PLAY_STORE_URL, localePath, type Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";
import { downloadClickAttrs } from "@/lib/analytics";

const DISMISS_KEY = "mnr-download-bar-dismissed";
const DISMISS_EVENT = "mnr-download-bar";
const SHOW_AFTER_PX = 560; // roughly past the hero on a phone

function readDismissed(): boolean {
  try {
    return sessionStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false; // storage blocked: show the bar
  }
}
function subscribeDismissed(onChange: () => void) {
  window.addEventListener(DISMISS_EVENT, onChange);
  return () => window.removeEventListener(DISMISS_EVENT, onChange);
}
function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
function storeForDevice(): "apple" | "google" | null {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua)) return "apple";
  if (/Android/i.test(ua)) return "google";
  return null;
}
const noSubscribe = () => () => {};

/**
 * Phones only (below md). Appears once the visitor has scrolled past the hero,
 * reserves its own space at the bottom of the page so it never covers content,
 * and stays closed for the session once dismissed. The link goes straight to
 * the visitor's store; anything else gets /download, which shows both.
 */
export function MobileDownloadBar({ lang, t }: { lang: Locale; t: Messages["common"]["downloadBar"] }) {
  const dismissed = useSyncExternalStore(subscribeDismissed, readDismissed, () => true);
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > SHOW_AFTER_PX, () => false);
  const store = useSyncExternalStore(noSubscribe, storeForDevice, () => null);
  const href = store === "apple" ? APP_STORE_URL : store === "google" ? PLAY_STORE_URL : localePath(lang, "/download");
  const external = store !== null;
  const show = scrolled && !dismissed;

  useEffect(() => {
    // Reserve the bar's height so the end of the page is never hidden under it.
    document.body.classList.toggle("has-download-bar", show);
    return () => document.body.classList.remove("has-download-bar");
  }, [show]);

  if (dismissed) return null;

  const close = () => {
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(DISMISS_EVENT));
  };

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-200 motion-reduce:transition-none md:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-[120%]"
      }`}
      aria-hidden={!show}
    >
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-2.5 shadow-[0_12px_32px_-12px_rgb(14_26_21/0.35)]">
        <Image src="/logo.png" alt="" width={36} height={36} className="h-9 w-9 rounded-[10px]" />
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener" : undefined}
          data-store={store ?? "choose"}
          {...downloadClickAttrs(store ?? "choose", lang, "mobile_bar")}
          tabIndex={show ? 0 : -1}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-ink">{t.title}</span>
            <span className="block truncate text-xs text-ink-3">{t.subtitle}</span>
          </span>
          <span className="btn-primary shrink-0 px-4 py-2 text-sm" aria-hidden="true">
            ↓
          </span>
        </a>
        <button
          type="button"
          onClick={close}
          tabIndex={show ? 0 : -1}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-3 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={t.close}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>
  );
}
