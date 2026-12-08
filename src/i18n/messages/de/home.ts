import type { Facts } from "@/data/facts";
import type en from "../en/home";

export default (f: Facts): ReturnType<typeof en> => ({
  jsonLd: {
    appDescription:
      "Zähle Kalorien, scanne Mahlzeiten mit KI, folge halalen und kulturellen Mahlzeitenplänen, behalte dein Fasten im Blick und erhalte intelligentes Ernährungscoaching.",
  },
  hero: {
    eyebrow: "KI-Kalorienzähler · Kostenlos starten",
    title: "KI-Kalorienzähler zum <hl>Abnehmen und für Muskelaufbau</hl>",
    lead: "Fotografiere dein Essen, und die KI trägt Kalorien und Makros ein. Folge Ernährungsplänen mit arabischer, golfarabischer und internationaler Küche und behalte Fasten, Training und Fortschritt in einer App im Blick.",
    facts: [
      `${f.LANGUAGE_COUNT} Sprachen, darunter Arabisch`,
      `${f.CATALOGUE_DISHES} Gerichte aus ${f.CUISINES} Küchen`,
      "Gerichtekatalog auf Schweinefleisch und Alkohol geprüft",
    ],
    quizLink: "Du weißt nicht, wo du anfangen sollst? Hol dir in 1 Minute deinen persönlichen Plan →",
    screenshotAlt: "MyNutriRise-Startbildschirm mit verbleibenden Kalorien, Makros und den Mahlzeiten des Tages",
  },
  features: {
    eyebrow: "Was die App kann",
    title: "Alles für gute Ernährung in einer App",
    items: {
      scan: {
        title: "Foto machen",
        description:
          "Die KI erkennt jedes Lebensmittel auf dem Teller, schätzt die Portion und zeigt Kalorien und Makros. Prüfen, anpassen, eintragen.",
        link: "So funktioniert Foto-Tracking",
        alt: "Ergebnis des Foto-Scans: Hähnchen-Shawarma-Wrap mit Kalorien, Eiweiß, Kohlenhydraten und Fett",
      },
      log: {
        title: "Kalorien und Makros",
        description:
          "Trag Mahlzeiten per Foto, Barcode, Sprache oder Suche ein. Kalorien, Eiweiß, Kohlenhydrate und Fett aktualisieren sich mit jeder Mahlzeit.",
        link: "Kostenloser Makro-Rechner",
        alt: "Eintragsmenü mit Foto-Scan, Lebensmittelsuche, Barcode und Spracheingabe",
      },
      plans: {
        title: "Ernährungspläne für dein Essen",
        description: `Ideen aus einem Katalog mit ${f.CATALOGUE_DISHES} Gerichten, davon ${f.DISHES} mit vollständigem Rezept, darunter arabische, golfarabische und halal-freundliche Optionen.`,
        link: "Essensplaner",
        alt: "Ernährungspläne: lange satt, kohlenhydratarm und eiweißreich",
      },
      fasting: {
        title: "Fasten, auch im Ramadan",
        description: `${f.FASTING_PLAN_COUNT} Fastenpläne, von 16:8 bis zum Ramadan-Plan, mit Live-Timer.`,
        link: "Ramadan-Ernährungsplan",
        alt: "Fasten-Timer bereit für 16 Stunden Fasten",
      },
      coach: {
        title: "KI-Ernährungscoach",
        description:
          "Frag, was du als Nächstes essen sollst. Die Antworten richten sich nach den Kalorien und Makros, die dir heute noch bleiben.",
        link: "Alle Funktionen",
        alt: "KI-Coach schlägt ein eiweißreiches Mittagessen passend zu den restlichen Kalorien vor",
      },
    },
    more: "Alle Funktionen ansehen",
  },
  steps: {
    eyebrow: "So funktioniert's",
    title: "In drei Schritten starten",
    items: [
      {
        title: "Ziel festlegen",
        description:
          "Lade die App kostenlos und wähle dein Ziel: abnehmen, Muskeln aufbauen oder gesünder essen. Sie berechnet dein tägliches Kalorienziel.",
      },
      {
        title: "Mahlzeiten eintragen",
        description: "Foto, Barcode, Sprache oder Suche: Eine Mahlzeit ist in Sekunden eingetragen.",
      },
      {
        title: "Plan folgen",
        description: "Wähle einen Ernährungs- oder Fastenplan und verfolge Gewicht und Serien im Bereich Fortschritt.",
      },
    ],
  },
  culture: {
    eyebrow: "Für Essen aus aller Welt",
    title: "Küchen der Welt, persönliche Ernährung, in deiner Sprache",
    body: `MyNutriRise vereint ${f.CATALOGUE_DISHES} Lebensmittel und Gerichte aus ${f.CUISINES} Küchen, von beliebten Klassikern aus dem Nahen Osten und dem Mittelmeerraum bis zu Gerichten aus Südasien, Europa, Asien und aller Welt. Erfasse Kalorien und Makros für das, was du wirklich isst, in einer App, die es in ${f.LANGUAGE_COUNT} Sprachen gibt.`,
    points: [
      "Entdecke Gerichte und Rezepte aus golfarabischer, emiratischer, levantinischer, persischer, türkischer, südasiatischer, europäischer und vielen weiteren Küchen der Welt.",
      "Erfasse Kalorien und Makros mit Nährwertangaben für Tausende Lebensmittel und Gerichte.",
      "Durchsuche einen Lebensmittelkatalog, der auf Schweinefleisch und Alkohol geprüft ist.",
      "Nutze die komplette App auf Englisch, Arabisch, Deutsch, Spanisch, Französisch und Russisch, mit voller Rechts-nach-links-Unterstützung für Arabisch.",
    ],
    links: {
      arabic: "Arabisches Food-Tracking entdecken",
      halal: "Halal-freundliches Ernährungstracking entdecken",
      gulf: "Kalorien in golfarabischen und arabischen Gerichten",
    },
    screenshotAlt: "Bildschirm Internationale Küche mit arabischen, golfarabischen, libanesischen und indischen Gerichten",
    rtlAlt: "Der MyNutriRise-Startbildschirm auf Arabisch",
  },
  resources: {
    toolsEyebrow: "Kostenlose Tools",
    toolsTitle: "Kostenlose Ernährungsrechner",
    allTools: "Alle kostenlosen Tools",
    guidesEyebrow: "Ratgeber",
    guidesTitle: "Neueste Ratgeber",
    allGuides: "Alle Ratgeber lesen",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Fragen und Antworten",
    more: "Noch Fragen? <link>Besuche das Hilfe-Center</link>",
    items: [
      {
        question: "Ist MyNutriRise kostenlos?",
        answer: `Ja. Du kannst MyNutriRise kostenlos herunterladen und nutzen, inklusive ${f.FREE_PHOTO_SCANS_PER_DAY} KI-Foto-Scans und ${f.FREE_COACH_MESSAGES_PER_DAY} Coach-Nachrichten pro Tag. Premium ist optional: Es erhöht die Grenzen auf ${f.PREMIUM_PHOTO_SCANS_PER_DAY} Scans und ${f.PREMIUM_COACH_MESSAGES_PER_DAY} Coach-Nachrichten pro Tag und bringt Mikronährstoff-Tracking und PDF-Berichte dazu.`,
      },
      {
        question: "Wie genau ist der Foto-Scan?",
        answer:
          "Er liefert eine Schätzung. Portionsgrößen sind auf einem Foto schwer zu beurteilen, deshalb zeigt die App jedes Lebensmittel und jede Portion vor dem Eintragen, und du kannst alles ändern. Bei verpackten Lebensmitteln ist der Barcode-Scan genauer.",
      },
      {
        question: "Kennt die App arabisches und golfarabisches Essen?",
        answer: `Ja. Der Katalog umfasst ${f.CATALOGUE_DISHES} Gerichte aus ${f.CUISINES} Küchen, darunter golfarabische und emiratische, libanesische, persische und pakistanische Küche, und die ganze App gibt es auf Arabisch.`,
      },
      {
        question: "Ist das Essen in der App halal?",
        answer:
          "Unser Gerichte- und Rezeptkatalog wird auf Schweinefleisch und Alkohol geprüft, und Gerichte mit einem von beiden werden entfernt. Das ist keine Halal-Zertifizierung und gilt nicht für verpackte Produkte, selbst hinzugefügte Lebensmittel oder KI-Schätzungen aus Fotos.",
      },
      {
        question: "Kann ich auch Fasten und Training tracken?",
        answer: `Ja. Es gibt ${f.FASTING_PLAN_COUNT} Fastenpläne, von 16:8 bis zum Ramadan-Plan, dazu Trainingsroutinen, eine Übungsbibliothek und die Synchronisierung mit Apple Health und Health Connect.`,
      },
      {
        question: "Auf welchen Geräten gibt es die App?",
        answer:
          "MyNutriRise ist für iPhone und Android-Smartphones gemacht. Lade die App über die App-Store-Links auf dieser Seite herunter – deine Daten werden mit deinem Konto synchronisiert.",
      },
      {
        question: "Ist MyNutriRise dasselbe wie Nutri Rise?",
        answer:
          "Ja. MyNutriRise ist der vollständige Name der App, und viele suchen sie als Nutri Rise. Es ist dieselbe kostenlose App im App Store und bei Google Play, mit denselben Funktionen und demselben Konto.",
      },
    ],
  },
  download: {
    title: "Fang mit deiner nächsten Mahlzeit an",
    lead: "Kostenlos für iPhone und Android. Premium ist optional.",
  },
  cta: {
    title: "Starte noch heute in ein gesünderes Leben",
    lead: "Dein gesünderes Leben ist nur einen Download entfernt.",
  },
});
