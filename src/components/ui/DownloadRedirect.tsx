"use client";

import Image from "next/image";
import { useEffect } from "react";
import { StoreButtons } from "@/components/ui/Button";
import type { Messages } from "@/i18n/messages";

import type { Locale } from "@/i18n/config";
import { storeUrl } from "@/lib/storeLinks";

export function DownloadRedirect({
  t,
  store,
  logoAlt,
  lang,
}: {
  t: Messages["common"]["download"];
  logoAlt: string;
  store: Messages["common"]["store"];
  lang: Locale;
}) {
  useEffect(() => {
    const ua = navigator.userAgent;
    if (/iPhone|iPad|iPod/i.test(ua)) {
      window.location.replace(storeUrl("apple", lang, "download_redirect"));
    } else if (/Android/i.test(ua)) {
      window.location.replace(storeUrl("google", lang, "download_redirect"));
    }
    // Desktop: stay on this page and show both options
  }, [lang]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-surface px-6 pt-24 pb-16 text-center">
      <Image src="/logo.png" alt={logoAlt} width={56} height={56} className="h-14 w-14" loading="eager" />
      <h1 className="mt-6 text-h2 text-ink">{t.title}</h1>
      <p className="mt-3 max-w-md text-ink-3">{t.body}</p>
      <StoreButtons lang={lang} t={store} reassurance className="mt-8" placement="download" />
    </div>
  );
}
