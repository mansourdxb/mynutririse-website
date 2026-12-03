// §11 "Website analytics" for the privacy policy — wording approved
// 2026-12-01, NOT published: it is included only while
// PRIVACY_ANALYTICS_SECTION (src/lib/analytics.ts) is true, which must happen
// together with Umami actually being enabled. Inline tags <umamiPrivacy>…</umamiPrivacy>
// and <umamiDpa>…</umamiDpa> link to Umami's Privacy Policy and DPA (LegalPage.tsx).
export const analyticsLastUpdated = "Zuletzt aktualisiert: 1. Dezember 2026";

export const analyticsSection = {
    heading: "11. Website-Analyse",
    blocks: [
      { type: "p", text: "Unsere Website (www.mynutririse.com) nutzt Umami Cloud, einen Analysedienst der Umami Software, Inc., um zu verstehen, wie Besucher die Website nutzen und welche Seiten zu unseren Download-Links im App Store und bei Google Play führen. Dieser Abschnitt gilt nur für die Website, nicht für die MyNutriRise-App." },
      { type: "h3", text: "Cookies" },
      { type: "p", text: "Der Umami-Analyse-Tracker verwendet keine Cookies und keinen Browserspeicher, um Besucher zu verfolgen." },
      { type: "h3", text: "Erhobene Informationen" },
      { type: "p", text: "Wenn du eine Seite besuchst, kann Umami die folgenden Nutzungs- und technischen Informationen verarbeiten:" },
      {
        type: "ul",
        items: [
          "Die Seitenadresse, einschließlich etwaiger Abfrageparameter, und den Seitentitel.",
          "Die Website, die dich verwiesen hat, sofern verfügbar.",
          "Deinen Browser, dein Betriebssystem und deinen Gerätetyp.",
          "Deine Bildschirmabmessungen und Browsersprache.",
          "Deinen ungefähren Standort, etwa das Land und, sofern verfügbar, Region und Stadt.",
        ],
      },
      { type: "p", text: "Wenn du auf eine App-Store- oder Google-Play-Schaltfläche klickst, erfassen wir zusätzlich:" },
      {
        type: "ul",
        items: [
          "Dass eine Download-Schaltfläche angeklickt wurde.",
          "Den Ziel-Store oder die Store-Auswahlseite.",
          "Die Sprache der Seite.",
          "Die Position der Schaltfläche auf der Seite, etwa Kopfzeile, Hauptbanner oder Fußzeile.",
        ],
      },
      { type: "p", text: "Ein erfasster Klick zeigt nur, dass die Schaltfläche gedrückt wurde. Er sagt uns nicht, ob du die App heruntergeladen oder installiert hast." },
      { type: "h3", text: "IP-Adressen und Besuchererkennung" },
      { type: "p", text: "Umami verarbeitet deine IP-Adresse bei der Bearbeitung von Analyseanfragen. Aus der IP-Adresse, Browserinformationen und einem wechselnden technischen Wert erzeugt Umami eine anonyme Sitzungskennung und schätzt gegebenenfalls deinen ungefähren Standort. So können Website-Besuche ohne Cookies gezählt werden." },
      { type: "p", text: "Die IP-Adresse wird nicht als Feld in den Standard-Analysedatensätzen von Umami gespeichert. Umami und seine Infrastrukturanbieter können IP-Adressen jedoch in separaten Betriebs- und Sicherheitsprotokollen verarbeiten oder aufzeichnen." },
      { type: "p", text: "Die Sitzungskennung ist für anonyme Analysen gedacht, nicht dafür, dich namentlich zu identifizieren. Der standardmäßig wechselnde Wert von Umami ändert sich monatlich, und die Kennung ist keine Garantie für absolute Anonymität." },
      { type: "p", text: "Weitere Informationen findest du in der <umamiPrivacy>Datenschutzerklärung von Umami</umamiPrivacy>." },
      { type: "h3", text: "Wie wir Analyseinformationen nutzen" },
      { type: "p", text: "Wir nutzen diese Informationen, um den Website-Verkehr zu verstehen, zu bewerten, welche Seiten nützlich sind, und Klicks auf unsere App-Store-Links zu messen. Wir nutzen diese Website-Analysen nicht, um Werbeprofile zu erstellen oder Besucher namentlich zu identifizieren." },
      { type: "h3", text: "Datenspeicherung und Aufbewahrung" },
      { type: "p", text: "Website-Analysen werden von Umami Cloud in der für unser Konto ausgewählten Datenregion gespeichert. Die ausgewählte Region gilt für die Speicherung der Analysen; einige Dienstvorgänge, Sicherheitsverarbeitungen und Betriebsprotokolle können anderswo stattfinden." },
      { type: "p", text: "Im Hobby-Tarif von Umami Cloud werden Analysedaten im Produktivbetrieb sechs Monate lang aufbewahrt. Gelöschte Daten können im Rahmen der üblichen Backup-Aufbewahrung von Umami vorübergehend in Sicherungskopien verbleiben." },
      { type: "p", text: "Weitere Informationen dazu, wie Umami Daten verarbeitet, findest du in der <umamiPrivacy>Datenschutzerklärung von Umami</umamiPrivacy> und im <umamiDpa>Auftragsverarbeitungsvertrag</umamiDpa>." },
    ],
  };
