// §11 "Website analytics" for the privacy policy — wording approved
// 2026-12-01, NOT published: it is included only while
// PRIVACY_ANALYTICS_SECTION (src/lib/analytics.ts) is true, which must happen
// together with Umami actually being enabled. Inline tags <umamiPrivacy>…</umamiPrivacy>
// and <umamiDpa>…</umamiDpa> link to Umami's Privacy Policy and DPA (LegalPage.tsx).
export const analyticsLastUpdated = "Last updated: December 1, 2026";

export const analyticsSection = {
    heading: "11. Website analytics",
    blocks: [
      { type: "p", text: "Our website (www.mynutririse.com) uses Umami Cloud, an analytics service provided by Umami Software, Inc., to understand how visitors use the website and which pages lead people to our App Store and Google Play download links. This section applies only to the website, not the MyNutriRise mobile app." },
      { type: "h3", text: "Cookies" },
      { type: "p", text: "The Umami analytics tracker does not use cookies or browser storage to track visitors." },
      { type: "h3", text: "Information collected" },
      { type: "p", text: "When you visit a page, Umami may process the following website usage and technical information:" },
      {
        type: "ul",
        items: [
          "The page address, including any query parameters, and page title.",
          "The website that referred you, where available.",
          "Your browser, operating system and device type.",
          "Your screen dimensions and browser language.",
          "Your approximate location, such as country and, where available, region and city.",
        ],
      },
      { type: "p", text: "When you click an App Store or Google Play button, we also record:" },
      {
        type: "ul",
        items: [
          "That a download button was clicked.",
          "The destination store or store-choice page.",
          "The language of the page.",
          "The location of the button on the page, such as the header, main banner or footer.",
        ],
      },
      { type: "p", text: "A recorded click indicates only that the button was pressed. It does not tell us whether you downloaded or installed the app." },
      { type: "h3", text: "IP addresses and visitor identification" },
      { type: "p", text: "Umami processes your IP address when handling analytics requests. It uses the IP address, browser information and a rotating technical value to generate an anonymous session identifier and, where applicable, estimate your approximate location. This allows website visits to be counted without using cookies." },
      { type: "p", text: "The IP address is not stored as a field in Umami’s standard analytics records. However, Umami and its infrastructure providers may process or record IP addresses in separate operational and security logs." },
      { type: "p", text: "The session identifier is designed for anonymous analytics, not to identify you by name. Umami’s default rotating value changes monthly, and the identifier is not a guarantee of absolute anonymity." },
      { type: "p", text: "For further information, see <umamiPrivacy>Umami’s Privacy Policy</umamiPrivacy>." },
      { type: "h3", text: "How we use analytics information" },
      { type: "p", text: "We use this information to understand website traffic, evaluate which pages are useful and measure clicks on our app-store links. We do not use these website analytics to build advertising profiles or identify visitors by name." },
      { type: "h3", text: "Data storage and retention" },
      { type: "p", text: "Website analytics are stored by Umami Cloud in the data region selected for our account. The selected region applies to analytics storage; some service operations, security processing and operational logging may take place elsewhere." },
      { type: "p", text: "Under Umami Cloud’s Hobby plan, analytics data is retained in production for six months. Deleted data may remain temporarily in backups under Umami’s normal backup-retention procedures." },
      { type: "p", text: "For further information about how Umami processes data, see <umamiPrivacy>Umami’s Privacy Policy</umamiPrivacy> and <umamiDpa>Data Processing Agreement</umamiDpa>." },
    ],
  };
