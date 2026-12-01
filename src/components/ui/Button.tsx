import { StoreBadge } from "@/components/ui/StoreBadges";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/i18n/messages";

type StoreText = Messages["common"]["store"];

/** One official store badge (App Store or Google Play) in the page's language. */
export function AppStoreButton({
  store,
  t,
  lang,
  placement = "page",
}: {
  store: "apple" | "google";
  t: StoreText;
  lang: Locale;
  placement?: string;
}) {
  return <StoreBadge store={store} lang={lang} t={t} placement={placement} />;
}

/** Both official store badges, centred, with the optional "free to download" line. */
export function StoreButtons({
  t,
  lang,
  reassurance = false,
  className = "",
  placement = "page",
}: {
  t: StoreText;
  lang: Locale;
  reassurance?: boolean;
  className?: string;
  /** Where the buttons sit (landing, tool, article…), reported with download clicks and store campaigns. */
  placement?: string;
}) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <StoreBadge store="apple" lang={lang} t={t} placement={placement} />
        <StoreBadge store="google" lang={lang} t={t} placement={placement} />
      </div>
      {reassurance && <p className="mt-4 text-center text-sm text-ink-3">{t.reassurance}</p>}
    </div>
  );
}
