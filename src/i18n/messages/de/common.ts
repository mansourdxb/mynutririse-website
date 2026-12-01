import type { Facts } from "@/data/facts";
import type en from "../en/common";

// Shared UI strings: site metadata, navigation, footer, buttons, 404, download.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): ReturnType<typeof en> => ({
  site: {
    title: "Kalorienzähler & Diät-App zum Abnehmen | MyNutriRise",
    titleTemplate: "%s — MyNutriRise",
    description:
      "MyNutriRise ist die kostenlose Diät-App und dein Kalorienzähler zum Abnehmen: Mahlzeit fotografieren, Makros tracken, Halal-Pläne nutzen. Jetzt gratis laden.",
    ogDescription:
      "Zähle Kalorien, scanne Mahlzeiten mit KI, folge persönlichen Mahlzeitenplänen und entwickle jeden Tag gesündere Gewohnheiten.",
    twitterDescription:
      "Dein smarter Begleiter für Ernährungstracking, Mahlzeiten-Scans und ein gesünderes Leben.",
    ogImageAlt: "MyNutriRise – Ernährungs- und Fitnesstracking für den echten Alltag",
  },
  nav: {
    logoAlt: "MyNutriRise-Logo",
    features: "Funktionen",
    mealPlans: "Ernährungspläne",
    recipes: "Rezepte",
    calculators: "Rechner",
    guides: "Ratgeber",
    support: "Hilfe",
    download: "App herunterladen",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    menuLabel: "Hauptmenü",
    language: "Sprache",
  },
  footer: {
    social: {
      instagram: "MyNutriRise auf Instagram",
      facebook: "MyNutriRise auf Facebook",
      x: "MyNutriRise auf X",
    },
    tagline:
      "Dein smarter Begleiter für mehr Wohlbefinden – KI-Mahlzeiten-Scan, halale und kulturelle Rezepte, Fasten und Coaching in einer App.",
    product: "Produkt",
    resources: "Ressourcen",
    company: "Unternehmen",
    features: "Funktionen",
    recipes: "Rezepte",
    halal: "Halal-Ernährung",
    premium: "Premium",
    compare: "Vergleich",
    download: "Download",
    helpCenter: "Hilfe-Center",
    blog: "Blog",
    quiz: "Quiz für deinen Plan",
    tools: "Kostenlose Tools",
    about: "Über uns",
    press: "Pressekit",
    privacy: "Datenschutzerklärung",
    terms: "Nutzungsbedingungen",
    contact: "Kontakt",
    rights: "MyNutriRise. Alle Rechte vorbehalten.",
    madeWith: "Mit {heart} für ein gesünderes Leben gemacht",
    heartLabel: "grünes Herz",
    languages: "Sprachen",
  },
  downloadBar: {
    title: "MyNutriRise herunterladen",
    subtitle: "Kostenlos für iPhone und Android",
    close: "Schließen",
  },
  store: {
    appleSmall: "Laden im",
    appleBig: "App Store",
    googleSmall: "JETZT BEI",
    googleBig: "Google Play",
    reassurance: "Kostenloser Download · Premium optional · Jederzeit kündbar",
  },
  breadcrumbs: {
    home: "Startseite",
    label: "Brotkrümelnavigation",
  },
  notFound: {
    eyebrow: "404",
    title: "Diese Seite hat sich verlaufen",
    body: "Die gesuchte Seite gibt es nicht oder sie ist umgezogen.",
    back: "Zurück zur Startseite",
  },
  download: {
    metaTitle: "Kostenlose Diät-App für iPhone & Android herunterladen",
    metaDescription:
      "Lade MyNutriRise herunter, die kostenlose Diät-App für iPhone und Android: KI-Mahlzeitscan, Kalorien- und Makro-Tracking, Halal-Essenspläne. Jetzt starten.",
    title: "Hol dir MyNutriRise",
    body: "Auf dem Smartphone wirst du direkt zu deinem App Store weitergeleitet. Am Computer wählst du einfach deine Plattform:",
  },
  // Language names as written in this language (used in prose and lists).
  languageNames: ["Englisch", "Arabisch", "Deutsch", "Spanisch", "Französisch", "Russisch"],
  /** "English, Arabic, German, Spanish, French, and Russian" */
  languageList: "Englisch, Arabisch, Deutsch, Spanisch, Französisch und Russisch",
  /** Shown at the top of translated legal pages; empty in English. */
  legalBindingNote:
    "Diese Übersetzung dient nur der Orientierung. Rechtsverbindlich ist die englische Fassung; bei Abweichungen hat sie Vorrang.",
});
