/**
 * Privacy-friendly analytics (Umami Cloud, free Hobby plan): no cookies, no
 * consent banner, page views plus one custom event, `download_click`, with the
 * properties `store` (apple | google | choose) and `lang`.
 *
 * OFF until UMAMI_WEBSITE_ID is set. While it is empty no script loads and the
 * data-umami-* attributes on store links do nothing. Before setting it: create
 * the Umami account (owner action) and update the privacy policy (owner review).
 */
export const UMAMI_WEBSITE_ID = "";
export const UMAMI_SCRIPT_SRC = "https://cloud.umami.is/script.js";
/** Only count the production site, so previews and localhost stay out of the quota. */
export const UMAMI_DOMAINS = "www.mynutririse.com,mynutririse.com";

/**
 * Privacy policy §11 "Website analytics" (src/i18n/messages/<lang>/privacyAnalytics.ts).
 * Off by owner decision (2026-12-01): the disclosure is published only together
 * with Umami actually tracking. src/lib/analytics.test.ts fails if analytics is
 * enabled while this is false.
 */
export const PRIVACY_ANALYTICS_SECTION: boolean = false;

export const analyticsEnabled = UMAMI_WEBSITE_ID !== "";

/** Attributes that make a store link report a `download_click` event when clicked. */
export function downloadClickAttrs(store: "apple" | "google" | "choose", lang: string, placement: string) {
  return {
    "data-umami-event": "download_click",
    "data-umami-event-store": store,
    "data-umami-event-lang": lang,
    "data-umami-event-placement": placement,
  } as const;
}

