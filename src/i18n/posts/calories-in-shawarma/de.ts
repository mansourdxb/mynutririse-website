import type { Facts } from "@/data/facts";
import { portionKcal } from "@/data/dishNutrition";
import type { PostContent } from "../types";
import { DISH_LABELS, dishSources, dishTable } from "../dishTable";

// Only the FILLING has been lab-analysed (Lebanon). No analysed Gulf sandwich,
// wrap or plate exists; the sandwich rows are labelled proxies. No figure for
// garlic sauce is given because none was found.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Shawarma Kalorien: Hähnchen und Fleisch, Füllung und Wrap",
  metaTitle: "Shawarma Kalorien: Hähnchen, Fleisch und Wrap",
  description:
    "Shawarma Kalorien mit Hähnchen oder Fleisch, nach Laborwerten für die Füllung: was Brot, Soße und Pommes dazugeben und wie du Wrap oder Teller einträgst.",
  breadcrumb: "Shawarma Kalorien",
  readTime: "5 Min. Lesezeit",
  blocks: [
    {
      type: "p",
      text: "In den Golfstaaten gibt es Shawarma an jeder Ecke – als Sandwich, als Wrap oder als Teller. Wer Kalorien zählt, stolpert dabei über einen Haken: Das Fleisch ist nur ein Teil der Rechnung. Brot, Knoblauchsoße und Pommes können noch einmal genauso viel ausmachen. Hier liest du, was gemessen wurde – und was nicht.",
    },
    { type: "h2", text: "Shawarma Kalorien pro 100 g Füllung" },
    {
      type: "p",
      text: "Die direktesten Messwerte stammen aus der Lebensmittelanalyse der Libanesischen Universität mit der Weltgesundheitsorganisation (WHO), die Shawarma-Füllung ohne Pommes untersucht hat. Zum Vergleich zeigt die Tabelle zwei ähnliche Gerichte aus amerikanischen und britischen Nährwerttabellen, darunter einen Döner im Pitabrot. Sie sind ähnlich aufgebaut, aber kein Shawarma aus den Golfstaaten.",
    },
    dishTable("shawarma", {
      ...DISH_LABELS.de,
      items: {
        chickenFilling: "Hähnchen-Shawarma, nur Füllung",
        meatFilling: "Fleisch-Shawarma, nur Füllung",
        gyroSandwich: "Gyros-Sandwich mit Pita und Soße",
        donerPitta: "Döner im Pitabrot mit Salat",
      },
    }),
    {
      type: "p",
      text: "Laut der libanesischen Studie haben vier Esslöffel (54 g) Hähnchen-Shawarma-Füllung etwa 106 kcal, 50 g Fleisch-Shawarma etwa 90 kcal. Die Hähnchenfüllung ist mit rund 30 g Eiweiß pro 100 g eine gute Proteinquelle.",
    },
    { type: "h2", text: "Was Wrap, Sandwich oder Teller dazugeben" },
    {
      type: "p",
      text: `Für ein Shawarma-Sandwich aus den Golfstaaten hat bisher kein Labor eine Analyse veröffentlicht – einen gemessenen Wert können wir dir also nicht nennen. Am nächsten kommt das amerikanische Gyros-Sandwich: Es wird mit 200 g pro Stück angegeben und kommt bei 184 kcal pro 100 g auf etwa ${portionKcal(184, 200)} kcal. Ein Shawarma-Sandwich ist genauso aufgebaut: Fleisch, Fladenbrot und Soße. Am stärksten verändern diese Teile die Summe:`,
    },
    {
      type: "ul",
      items: [
        "<b>Die Fleischmenge.</b> 100 g Hähnchenfüllung haben etwa 200 kcal; in ein großzügiges Sandwich oder auf einen Teller passt deutlich mehr.",
        "<b>Knoblauchsoße (Toum) und Tahin.</b> Toum besteht größtenteils aus Öl, schon ein Löffel macht sich also bemerkbar. Einen Laborwert haben wir dafür nicht gefunden – trag die Soße deshalb als eigenen Eintrag aus der Datenbank deiner App ein.",
        "<b>Pommes im Wrap oder auf dem Teller.</b> Frittieren erhöht den Fettgehalt von Kartoffeln laut einer Studie in Heliyon von 2023 von etwa 0,2 % auf bis zu 14 %.",
        "<b>Das Brot.</b> Saj, arabisches Fladenbrot und gebackenes Brötchen sind unterschiedlich groß; trag das ein, was du tatsächlich gegessen hast.",
      ],
    },
    { type: "h2", text: "Leichter bestellen" },
    {
      type: "ul",
      items: [
        "Nimm Hähnchen statt Fleisch, wenn du mehr Eiweiß pro Kalorie willst.",
        "Lass dir die Soße separat geben und nimm nur einen Teil davon.",
        "Verzichte auf die Pommes im Wrap oder bestell einen Teller mit Salat statt Pommes.",
        "Ein Sandwich mit einem Salat dazu hält die Mahlzeit einfach einzutragen.",
      ],
    },
    { type: "h2", text: "So trägst du Shawarma richtig ein" },
    {
      type: "p",
      text: "Trag die einzelnen Bestandteile ein, nicht nur das Wort „Shawarma“: die Füllung nach Gewicht oder nach der Esslöffel-Angabe oben, das Brot, die Soße und eventuelle Pommes. Wenn du per Foto einträgst, prüf die Portion – die Soße im Wrap sieht keine Kamera. Versteckte Fette sind die Hauptfehlerquelle beim Foto-Tracking; mehr dazu in unserem Ratgeber zum <aiguide>Kalorientracking per KI-Foto</aiguide>. Isst du zum Shawarma noch Mezze, helfen dir unsere Werte zu den <hummuscal>Hummus Kalorien</hummuscal>.",
    },
    dishSources("shawarma", ["heliyonFrying"]),
  ],
  cta: {
    heading: "Trag dein Shawarma Teil für Teil ein",
    body: "MyNutriRise zeigt dir jedes erkannte Lebensmittel mit seiner Portion – und du kannst Soße oder Pommes, die übersehen wurden, vor dem Speichern ergänzen.",
  },
});
