"use client";

import { useSyncExternalStore } from "react";
import { StoreBadge } from "@/components/ui/StoreBadges";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";

const noSubscribe = () => () => {};
function phoneStore(): "apple" | "google" | null {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua)) return "apple";
  if (/Android/i.test(ua)) return "google";
  return null;
}

/**
 * Download card right under a calculator. Phones see only their own store's
 * badge (one tap, no choice); desktop and the first render show both. Clicks
 * are tagged `tool_result` so store campaigns show installs from this card.
 */
export function ResultDownloadCard({
  lang,
  t,
  store,
}: {
  lang: Locale;
  t: Messages["tools"]["shared"]["resultCta"];
  store: Messages["common"]["store"];
}) {
  // Server and first paint: null (both badges); then the phone's own store.
  const os = useSyncExternalStore(noSubscribe, phoneStore, () => null);
  const stores = os ? [os] : (["apple", "google"] as const);

  return (
    <aside className="mt-6 flex flex-col items-center gap-4 rounded-2xl bg-emerald-50 p-5 text-center ring-1 ring-emerald-200/70 sm:flex-row sm:text-start dark:bg-emerald-400/10 dark:ring-emerald-400/20">
      <div className="flex-1">
        <p className="font-semibold text-ink">{t.title}</p>
        <p className="mt-1 text-sm text-ink-3">{t.body}</p>
      </div>
      <div className="flex shrink-0 flex-wrap justify-center gap-2">
        {stores.map((s) => (
          <StoreBadge key={s} store={s} lang={lang} t={store} size="sm" placement="tool_result" />
        ))}
      </div>
    </aside>
  );
}
