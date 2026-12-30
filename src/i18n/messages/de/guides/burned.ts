import type { Facts } from "@/data/facts";
import { activityMet, caloriesBurned, type ActivityKey } from "@/lib/calc";
import type en from "../../en/guides/burned";

// Long-form explainer and FAQ for /tools/calories-burned-calculator.
// Every kcal figure is computed from the calculator's own MET data
// (src/lib/calc.ts), so the text can never disagree with the tool.
// Block types: see src/components/content/ContentBlocks.tsx.
const kcal = (key: ActivityKey, kg: number, min: number) => Math.round(caloriesBurned(activityMet(key), kg, min).total);
const net = (key: ActivityKey, kg: number, min: number) => Math.round(caloriesBurned(activityMet(key), kg, min).net);
const met = (key: ActivityKey) => activityMet(key).toLocaleString("de");
const row = (label: string, key: ActivityKey) => [label, met(key), `${kcal(key, 60, 30)}`, `${kcal(key, 75, 30)}`, `${kcal(key, 90, 30)}`];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): ReturnType<typeof en> => ({
  blocks: [
    { type: "h2", text: "Was dir dieser Rechner verrät" },
    {
      type: "p",
      text: "Wähl eine Aktivität, gib dein Gewicht und die Dauer ein, und der Rechner schätzt deinen <b>Kalorienverbrauch</b>. Er zeigt dir zwei Zahlen: die Gesamtmenge für diese Zeit und die zusätzlichen Kalorien, die die Bewegung über das hinaus verbraucht hat, was dein Körper in Ruhe ohnehin verbrannt hätte. Die zweite Zahl ist die, die du nutzt, wenn du Sport zu deinem täglichen Kalorienbudget hinzurechnest.",
    },
    { type: "h2", text: "Kalorienverbrauch berechnen: die Formel" },
    {
      type: "p",
      text: "Jede Aktivität hat einen <b>MET-Wert</b> (metabolisches Äquivalent): Er gibt an, wie viel Mal mehr Energie sie braucht als ruhiges Sitzen. Ruhiges Sitzen entspricht 1 MET, zügiges Gehen etwa 5 und Laufen mit 10 km/h etwa 9. Die Werte hier stammen aus dem 2024 Adult Compendium of Physical Activities, dem Nachschlagewerk, mit dem Forschende Aktivitäten ihren Energieverbrauch zuordnen.",
    },
    {
      type: "formula",
      items: [
        "Verbrannte Kalorien (kcal) = MET × Körpergewicht (kg) × Zeit (Stunden)",
        "Zusätzlich durch Bewegung  = (MET − 1) × Körpergewicht (kg) × Zeit (Stunden)",
      ],
    },
    { type: "h2", text: "Rechenbeispiel" },
    {
      type: "p",
      text: `Eine Person mit 70 kg geht 30 Minuten zügig spazieren (5,6–6,3 km/h, ${met("walkBrisk")} MET): ${met("walkBrisk")} × 70 × 0,5 = <b>${kcal("walkBrisk", 70, 30)} kcal</b>. Etwa 35 dieser Kalorien hätte sie auch auf dem Sofa verbrannt – der Spaziergang hat also rund <b>${net("walkBrisk", 70, 30)} kcal</b> zusätzlich gebracht.`,
    },
    { type: "h2", text: "Kalorienverbrauch in 30 Minuten nach Körpergewicht" },
    {
      type: "table",
      head: ["Aktivität", "MET", "60 kg", "75 kg", "90 kg"],
      rows: [
        row("Gehen, mittleres Tempo (4,5–5,5 km/h)", "walkModerate"),
        row("Gehen, zügig (5,6–6,3 km/h)", "walkBrisk"),
        row("Treppensteigen", "stairs"),
        row("Laufen, ca. 10 km/h", "run10"),
        row("Laufen, 12 km/h", "run12"),
        row("Radfahren, mittleres Tempo (19–22 km/h)", "bikeModerate"),
        row("Krafttraining, 8–15 Wiederholungen", "weightsModerate"),
        row("HIIT, intensiv", "hiit"),
        row("Bahnenschwimmen, Kraul langsam", "swimSlow"),
        row("Fußball, locker", "football"),
        row("Yoga, allgemein", "yoga"),
      ],
    },
    {
      type: "p",
      text: "Ein schwererer Körper braucht mehr Energie, um sich zu bewegen – dieselbe Aktivität verbrennt bei einer schwereren Person also mehr Kalorien. Die Dauer zählt genauso viel wie die Intensität: Eine Stunde zügiges Gehen verbrennt ungefähr so viel wie 30 Minuten Laufen mit 10 km/h.",
    },
    { type: "h2", text: "Kalorienverbrauch: Joggen vs. Spazieren pro Kilometer" },
    {
      type: "p",
      text: `Pro Minute verbrennt Laufen deutlich mehr. Pro Kilometer ist der Unterschied kleiner: Bei 70 kg kostet 1 km zügiges Gehen (etwa 10 Minuten) rund ${kcal("walkBrisk", 70, 10)} kcal, 1 km Laufen mit 10 km/h (6 Minuten) rund ${kcal("run10", 70, 6)} kcal. Hast du mehr Zeit als Energie, kommst du mit einer längeren Gehstrecke auf ein ähnliches Ergebnis.`,
    },
    { type: "h2", text: "Solltest du verbrannte Kalorien wieder aufessen?" },
    {
      type: "p",
      text: "Wenn dein Kalorienziel schon ein Aktivitätslevel einrechnet – etwa ein <tdee>TDEE</tdee> für moderates Training –, ist dein Sport bereits berücksichtigt, und wenn du ihn noch einmal addierst, zählst du ihn doppelt. Geht dein Ziel davon aus, dass du dich kaum bewegst, ist es sinnvoll, einen Teil der zusätzlichen Kalorien wieder hinzuzurechnen. Viele rechnen die Hälfte hinzu, weil jede Schätzung des Kalorienverbrauchs – ob vom Rechner oder von der Uhr – danebenliegen kann.",
    },
    { type: "h2", text: "Wie genau ist das?" },
    {
      type: "ul",
      items: [
        "MET-Werte sind Durchschnittswerte, gemessen an Gruppen von Erwachsenen. Dein tatsächlicher Verbrauch kann je nach Fitness, Technik, Gelände und Körperzusammensetzung höher oder niedriger liegen.",
        "Die Formel geht von einem Ruheumsatz von 1 kcal pro kg und Stunde aus. Wer einen niedrigeren Ruheumsatz hat, oft ältere oder kleinere Erwachsene, verbrennt etwas weniger als angezeigt.",
        "Die Intensität ist die größte Unbekannte: Eine „allgemeine“ Trainingseinheit im Fitnessstudio kann sehr Unterschiedliches bedeuten. Wähl die Option, die am besten dazu passt, wie hart du tatsächlich trainiert hast.",
        "Auch Fitnessuhren schätzen, meist anhand der Herzfrequenz, und verschiedene Geräte weichen oft voneinander ab. Sieh jede einzelne Zahl als Orientierung, nicht als Messung.",
      ],
    },
    {
      type: "p",
      text: "Um zu sehen, wie Bewegung zu deinem Ziel passt, ermittle mit dem <tdee>TDEE-Rechner</tdee> deinen täglichen Erhaltungsbedarf und leg dann mit dem <deficit>Kaloriendefizit-Rechner</deficit> ein Ziel fest.",
    },
    {
      type: "sources",
      sources: [
        {
          label: "Herrmann SD et al. 2024 Adult Compendium of Physical Activities: a third update of the energy costs of human activities. J Sport Health Sci, 2024;13(1):6–12.",
          url: "https://pubmed.ncbi.nlm.nih.gov/38242596/",
        },
        {
          label: "Compendium of Physical Activities: Adult Compendium activity tables (MET values and activity codes).",
          url: "https://pacompendium.com/adult-compendium/",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Wie viele Kalorien verbrennt man bei 30 Minuten Spazierengehen?",
      answer: `Das hängt von deinem Gewicht und deinem Tempo ab. Bei zügigem Tempo (5,6–6,3 km/h) verbrennt eine Person mit 60 kg in 30 Minuten etwa ${kcal("walkBrisk", 60, 30)} kcal, eine Person mit 90 kg etwa ${kcal("walkBrisk", 90, 30)} kcal – inklusive Ruheumsatz.`,
    },
    {
      question: "Wie hoch ist der Kalorienverbrauch beim Joggen?",
      answer: `Laufen mit etwa 10 km/h entspricht ${met("run10")} MET: rund ${kcal("run10", 70, 30)} kcal in 30 Minuten für eine Person mit 70 kg. Schnelleres Laufen verbrennt pro Minute mehr.`,
    },
    {
      question: "Was ist ein MET?",
      answer:
        "Ein MET (metabolisches Äquivalent) vergleicht den Energieverbrauch einer Aktivität mit ruhigem Sitzen, das 1 MET entspricht. Eine Aktivität mit 5 MET verbraucht etwa fünfmal so viel Energie wie Ruhe.",
    },
    {
      question: "Warum zeigt meine Uhr eine andere Zahl?",
      answer:
        "Uhren schätzen Kalorien anhand von Herzfrequenz, Bewegung und deinem Profil, während dieser Rechner durchschnittliche MET-Werte nutzt. Beides sind Schätzungen, und sie weichen oft spürbar voneinander ab. Konsequent eine Methode zu nutzen, bringt mehr, als einer exakten Zahl hinterherzujagen.",
    },
    {
      question: "Wie hoch ist der Kalorienverbrauch beim Krafttraining?",
      answer: `Pro Minute niedriger als bei den meisten Ausdauersportarten: Eine typische Einheit mit 8–15 Wiederholungen hat ${met("weightsModerate")} MET, das sind bei 75 kg etwa ${kcal("weightsModerate", 75, 60)} kcal pro Stunde. Sein größter Nutzen liegt darin, Muskeln aufzubauen und zu erhalten – besonders, während du in einem Kaloriendefizit bist.`,
    },
  ],
});
