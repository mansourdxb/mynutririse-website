import type { Facts } from "@/data/facts";
import { portionKcal } from "@/data/dishNutrition";
import type { PostContent } from "../types";
import { DISH_LABELS, dishSources, dishTable } from "../dishTable";

// Figures from src/data/dishNutrition.ts. Serving weights: USDA (1 tbsp = 15 g,
// 60 g "quantity not specified"), Lebanese report (100 g = 6 tbsp).
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Hummus Kalorien: pro Esslöffel, pro 100 g und pro Teller",
  metaTitle: "Hummus Kalorien: pro Esslöffel und 100 g",
  description:
    "Hummus Kalorien pro 100 g, Esslöffel und Teller – mit Daten aus vier Ländern, warum ein Hummus doppelt so viele haben kann und wie du ihn richtig einträgst.",
  breadcrumb: "Hummus Kalorien",
  readTime: "5 Min. Lesezeit",
  blocks: [
    {
      type: "p",
      text: "Hummus bi Tahina besteht aus Kichererbsen, Tahin (Sesammus), Zitrone und Knoblauch und wird oft noch mit Olivenöl beträufelt. Er liefert Ballaststoffe und pflanzliches Eiweiß – aber seine Kalorien schwanken stärker, als die meisten denken, denn wie viel Tahin und Öl hineinkommt, ist von Küche zu Küche verschieden.",
    },
    { type: "h2", text: "Hummus Kalorien pro 100 g" },
    dishTable("hummus", {
      ...DISH_LABELS.de,
      items: {
        lebanon: "Hummus bi Tahina, Libanon",
        usdaHome: "Hummus, selbstgemacht",
        usdaCommercial: "Hummus, gekauft",
        riyadh: "Hummus aus Imbissen in Riad",
        uk: "Hummus, Großbritannien",
      },
    }),
    {
      type: "p",
      text: "Die Spanne reicht von etwa 150 bis 300 kcal pro 100 g, und fast der gesamte Unterschied geht aufs Fett: 5 g Fett pro 100 g in der libanesischen Probe, rund 18 g im gekauften Hummus und im Hummus aus Riad und 27 g im britischen Produkt. Das selbstgemachte USDA-Rezept besteht überwiegend aus Kichererbsen, mit 5 % Tahin und 5 % Olivenöl. Der niedrige Fettwert der libanesischen Probe fällt im Vergleich zu den anderen aus dem Rahmen – sieh ihn deshalb als das magere Ende der Spanne.",
    },
    { type: "h2", text: "Kalorien pro Esslöffel und pro Teller" },
    {
      type: "table",
      head: ["Menge", "Selbstgemacht (177 kcal/100 g)", "Gekauft (237 kcal/100 g)", "Imbisse in Riad (258 kcal/100 g)"],
      rows: [
        ["1 Esslöffel (15 g)", `${portionKcal(177, 15)} kcal`, `${portionKcal(237, 15)} kcal`, `${portionKcal(258, 15)} kcal`],
        ["Kleine Portion (60 g)", `${portionKcal(177, 60)} kcal`, `${portionKcal(237, 60)} kcal`, `${portionKcal(258, 60)} kcal`],
        ["Teller (150 g)", `${portionKcal(177, 150)} kcal`, `${portionKcal(237, 150)} kcal`, `${portionKcal(258, 150)} kcal`],
      ],
    },
    {
      type: "p",
      text: "Die Gewichte für Esslöffel und kleine Portion stammen vom USDA; der Teller mit 150 g ist unser Rechenbeispiel. Brot kommt noch dazu: Hummus isst kaum jemand pur, und das Fladenbrot zum Dippen bringt oft genauso viele Kalorien mit wie der Hummus selbst.",
    },
    { type: "h2", text: "Leichterer Hummus, ohne das Gericht zu verändern" },
    {
      type: "ul",
      items: [
        "Lass dir das Olivenöl separat geben oder nimm nur wenig davon.",
        "Dippe nicht nur mit Brot, sondern auch mit Gurke, Karotte oder Paprika.",
        "Zu Hause landet ein Rezept mit mehr Kichererbsen und Zitrone und weniger Tahin am unteren Ende der Spanne.",
      ],
    },
    { type: "h2", text: "So trägst du Hummus richtig ein" },
    {
      type: "p",
      text: "Trag Hummus nach Gewicht oder nach Esslöffeln ein, wähl den Wert, der am besten zur Zubereitung passt (Hummus aus dem Restaurant oder aus dem Supermarkt ist meist gehaltvoller als selbstgemachter), und erfasse Brot und Öl als eigene Einträge. Wenn zum Hummus noch ein Wrap dazukommt, findest du die Werte in unserem Artikel zu den <shawarmacal>Shawarma Kalorien</shawarmacal>.",
    },
    dishSources("hummus"),
  ],
  cta: {
    heading: "Zähl den Hummus und das Brot",
    body: "MyNutriRise erfasst Mezze per Foto, Barcode oder Suche – und du legst die genaue Portion fest, bevor du speicherst.",
  },
});
