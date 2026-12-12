import type { Facts } from "@/data/facts";
import type { PostContent } from "../types";

// Blocks render through src/components/content/ContentBlocks.tsx; link tags
// such as <deficit>…</deficit> are listed in LINK_TAGS there.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Wie viele Kalorien am Tag solltest du essen, um abzunehmen?",
  metaTitle: "Wie viele Kalorien zum Abnehmen am Tag?",
  description:
    "Wie viele Kalorien zum Abnehmen? So berechnest du deinen Bedarf und ein sicheres Kaloriendefizit – mit Rechenbeispielen und Tipps, wenn die Waage stehen bleibt.",
  breadcrumb: "Kalorien zum Abnehmen",
  readTime: "8 Min. Lesezeit",
  blocks: [
    {
      type: "p",
      text: "<b>Kurz gesagt:</b> Starte mit etwa 500 kcal pro Tag unter deinem Erhaltungsbedarf – der Menge, bei der dein Gewicht stabil bleibt. Bei den meisten Menschen bedeutet das anfangs rund 0,5 kg weniger pro Woche. Geh ohne ärztliche Begleitung nie unter 1.200 kcal pro Tag als Frau oder 1.500 kcal pro Tag als Mann. Im Rest dieses Ratgebers erfährst du, wie du deine eigene Zahl findest, warum sie sich mit der Zeit ändert und wie du sie anpasst.",
    },
    { type: "h2", text: "Schritt 1: Erhaltungsbedarf schätzen" },
    {
      type: "p",
      text: "Dein Erhaltungsbedarf, auch Gesamtumsatz oder TDEE (Total Daily Energy Expenditure) genannt, ist die Energie, die du an einem typischen Tag verbrauchst. Er setzt sich aus zwei Hauptteilen zusammen: der Energie, die dein Körper in Ruhe braucht (Grundumsatz, englisch BMR), und allem, was du darüber hinaus tust – vom Gehen und Arbeiten bis zum Training.",
    },
    {
      type: "p",
      text: "Die am häufigsten verwendete Formel für den Grundumsatz ist die <b>Mifflin-St.-Jeor-Formel</b>. Eine systematische Übersichtsarbeit, die die gängigen Formeln verglichen hat, fand sie für gesunde Erwachsene am zuverlässigsten: Bei mehr Menschen als die Alternativen lag sie innerhalb von 10 % der gemessenen Werte.",
    },
    {
      type: "formula",
      items: [
        "Männer: Grundumsatz = 10 × Gewicht (kg) + 6,25 × Größe (cm) − 5 × Alter + 5",
        "Frauen: Grundumsatz = 10 × Gewicht (kg) + 6,25 × Größe (cm) − 5 × Alter − 161",
        "Erhaltungsbedarf = Grundumsatz × Aktivitätsfaktor (1,2 kaum aktiv bis 1,9 sehr aktiv)",
      ],
    },
    {
      type: "p",
      text: "Von Hand rechnen musst du das nicht: Der <tdee>TDEE-Rechner</tdee> zeigt dir deinen Erhaltungsbedarf für jedes Aktivitätslevel, und der <calorie>Kalorienrechner</calorie> schlägt dir zusätzlich Ziele zum Abnehmen, Halten und Zunehmen vor. Wie viel du zusätzlich beim Gehen oder beim Sport verbrennst, schätzt der <burned>Kalorienverbrauch-Rechner</burned>.",
    },
    { type: "h2", text: "Schritt 2: Kaloriendefizit wählen" },
    {
      type: "p",
      text: "Um abzunehmen, musst du weniger Energie aufnehmen, als du verbrauchst. Ein Defizit von etwa <b>500 kcal pro Tag</b> ist ein sinnvoller Standard: groß genug, um innerhalb weniger Wochen Fortschritte zu sehen, und klein genug, damit Hunger, Energie und Training im Rahmen bleiben. Der britische Gesundheitsdienst NHS empfiehlt, etwa 0,5–1 kg pro Woche anzustreben. Mit einem größeren Defizit kommst du näher an 1 kg pro Woche, wenn du mehr abnehmen möchtest – es lässt sich aber schwerer durchhalten.",
    },
    {
      type: "table",
      head: ["Tägliches Defizit", "Ca. Abnahme pro Woche (anfangs)", "Geeignet für"],
      rows: [
        ["250 kcal", "etwa 0,25 kg", "Schlanke Menschen, langsam und stetig, Training schützen"],
        ["500 kcal", "etwa 0,5 kg", "Die meisten Menschen"],
        ["750 kcal", "etwa 0,7 kg", "Menschen mit mehr Gewicht zu verlieren, kurze Phasen"],
      ],
    },
    {
      type: "p",
      text: "Diese Wochenwerte beruhen auf der gängigen Faustregel, dass 1 kg Körpergewicht etwa 7.700 kcal speichert. Als Startschätzung ist das nützlich – wie die nächsten Abschnitte zeigen, verläuft die echte Abnahme mit der Zeit aber langsamer.",
    },
    { type: "h2", text: "Schritt 3: Die Untergrenze einhalten" },
    {
      type: "p",
      text: "Egal, was die Rechnung ergibt: Plane ohne ärztliche Begleitung nicht mit weniger als <b>1.200 kcal pro Tag als Frau oder 1.500 kcal pro Tag als Mann</b>. Darunter wird es sehr schwer, genug Eiweiß, Vitamine und Mineralstoffe aufzunehmen, der Hunger lässt sich kaum noch steuern, und du riskierst, mehr Muskulatur zu verlieren. Landet deine Rechnung unter dieser Grenze, iss auf Höhe der Untergrenze und nimm ein langsameres Tempo in Kauf – oder bewege dich im Alltag mehr.",
    },
    { type: "h2", text: "Rechenbeispiele" },
    {
      type: "p",
      text: "<b>Beispiel 1:</b> eine 34-jährige Frau, 163 cm, 74 kg, leicht aktiv. Grundumsatz = 10 × 74 + 6,25 × 163 − 5 × 34 − 161 ≈ 1.428 kcal. Erhaltungsbedarf ≈ 1.428 × 1,375 ≈ 1.964 kcal. Mit 500 kcal Defizit ergibt sich ein Ziel von etwa <b>1.460 kcal pro Tag</b> – deutlich über der Untergrenze von 1.200 kcal.",
    },
    {
      type: "p",
      text: "<b>Beispiel 2:</b> ein 45-jähriger Mann, 176 cm, 96 kg, kaum aktiv. Grundumsatz = 10 × 96 + 6,25 × 176 − 5 × 45 + 5 = 1.840 kcal. Erhaltungsbedarf ≈ 1.840 × 1,2 = 2.208 kcal. Mit 500 kcal Defizit ergeben sich etwa <b>1.710 kcal pro Tag</b>, über der Untergrenze von 1.500 kcal für Männer. Ein täglicher Spaziergang würde seinen Erhaltungsbedarf erhöhen, sodass er bei gleichem Defizit etwas mehr essen könnte.",
    },
    { type: "h2", text: "Warum das Abnehmen langsamer wird" },
    {
      type: "p",
      text: "Fast alle merken: Die ersten Wochen laufen am schnellsten, danach wird es langsamer. Ein Teil des frühen Gewichtsverlusts ist Wasser und gespeicherte Kohlenhydrate. Danach passieren zwei Dinge: Mit sinkendem Gewicht verbrauchst du weniger Energie, sodass dieselbe Kalorienmenge ein kleineres Defizit ergibt, und der Körper passt sich auf weitere kleine Weisen an. Forschung zur Energiebilanz hat gezeigt, dass die einfache Regel „7.700 kcal pro kg“ den langfristigen Gewichtsverlust genau aus diesen Gründen überschätzt.",
    },
    {
      type: "ul",
      items: [
        "Berechne dein Ziel alle 4–5 kg Gewichtsverlust neu.",
        "Rechne mit Plateaus von ein bis zwei Wochen, auch wenn du alles richtig machst – Wasser kann Fettverlust überdecken.",
        "Beurteile deinen Fortschritt am Durchschnittsgewicht über ein bis zwei Wochen, nicht an einzelnen Wiegeergebnissen.",
      ],
    },
    { type: "h2", text: "Schritt 4: Deine Zahl mit echten Daten prüfen" },
    {
      type: "p",
      text: "Formeln sind Schätzungen, und zwei Menschen mit denselben Angaben können um 10 % oder mehr auseinanderliegen. Deine tatsächliche Zahl findest du, indem du ein paar Wochen trackst. Eine systematische Übersichtsarbeit zu Abnehmstudien fand einen durchgängigen Zusammenhang zwischen Selbstbeobachtung – etwa dem Aufschreiben von Essen und Gewicht – und Gewichtsverlust, auch wenn die Qualität der Belege begrenzt war.",
    },
    {
      type: "ol",
      items: [
        "Iss 2–3 Wochen lang in Höhe deines Ziels und trag alles ein, auch Öle, Soßen und Getränke.",
        "Wieg dich mehrmals pro Woche zur gleichen Tageszeit und vergleiche die Wochendurchschnitte.",
        "Sinkt dein Durchschnitt ungefähr im geplanten Tempo, mach weiter so.",
        "Hat er sich nicht bewegt, senk deine Zufuhr um 100–200 kcal oder bewege dich mehr – und prüf, ob die Portionen nicht unbemerkt gewachsen sind.",
        "Nimmst du deutlich schneller ab als geplant, iss 100–200 kcal mehr, um Muskulatur und Energie zu schützen.",
      ],
    },
    { type: "h2", text: "So bringen deine Kalorien mehr" },
    {
      type: "ul",
      items: [
        "<b>Halte das Eiweiß hoch.</b> Rund 1,6–2,4 g pro kg Körpergewicht helfen dir, Muskeln zu erhalten, während du Fett verlierst – und Eiweiß ist der Makronährstoff, der am besten sättigt. Der <protein>Proteinrechner</protein> zeigt dir dein Ziel.",
        "<b>Bleib beim Krafttraining</b>, damit dein Körper einen Grund hat, die Muskulatur zu behalten.",
        "<b>Füll bei den Hauptmahlzeiten die Hälfte des Tellers mit Gemüse oder Salat</b> – viel Volumen für wenige Kalorien.",
        "<b>Achte auf flüssige Kalorien</b> wie Säfte, gesüßten Kaffee und Softdrinks.",
        "<b>Plane voraus.</b> Mit einem Wochenplan für deine Mahlzeiten triffst du dein Ziel viel leichter.",
      ],
    },
    { type: "h2", text: "Muss ich für immer Kalorien zählen?" },
    {
      type: "p",
      text: "Nein. Viele tracken ein paar Monate lang genau, um Portionsgrößen und den Kaloriengehalt ihrer üblichen Mahlzeiten kennenzulernen, und tracken danach nur noch an einigen Tagen pro Woche oder wenn sich ihr Gewichtstrend ändert. Schnelles Eintragen hilft dabei: Mit MyNutriRise fotografierst du eine Mahlzeit, und die KI schätzt Kalorien und Makros – so bleibt das Dranbleiben realistisch. Wie genau das Eintragen per Foto ist, erklärt unser Ratgeber zum <aiguide>Kalorientracking per KI-Foto</aiguide>.",
    },
    { type: "h2", text: "Wann du dir persönlichen Rat holen solltest" },
    {
      type: "p",
      text: "Sprich mit einer Ärztin, einem Arzt oder einer Ernährungsfachkraft, bevor du eine Diät beginnst, wenn du schwanger bist oder stillst, unter 18 bist, Diabetes, eine Nierenerkrankung oder eine andere Erkrankung hast, Medikamente nimmst, die Appetit oder Blutzucker beeinflussen, oder schon einmal eine Essstörung hattest. Dieser Artikel ist eine allgemeine Information und keine medizinische Beratung.",
    },
    {
      type: "p",
      text: "Bereit für deine Zahl? Mit dem <deficit>Kaloriendefizit-Rechner</deficit> planst du Zielgewicht und Datum – die Untergrenze ist bereits eingebaut.",
    },
    {
      type: "sources",
      sources: [
        {
          label: "Mifflin MD et al. A new predictive equation for resting energy expenditure in healthy individuals. Am J Clin Nutr, 1990.",
          url: "https://pubmed.ncbi.nlm.nih.gov/2305711/",
        },
        {
          label: "Frankenfield D et al. Comparison of predictive equations for resting metabolic rate in healthy nonobese and obese adults: a systematic review. J Am Diet Assoc, 2005.",
          url: "https://pubmed.ncbi.nlm.nih.gov/15883556/",
        },
        {
          label: "Hall KD et al. Quantification of the effect of energy imbalance on bodyweight. Lancet, 2011.",
          url: "https://pubmed.ncbi.nlm.nih.gov/21872751/",
        },
        {
          label: "Burke LE et al. Self-monitoring in weight loss: a systematic review of the literature. J Am Diet Assoc, 2011.",
          url: "https://pubmed.ncbi.nlm.nih.gov/21185970/",
        },
        {
          label: "Helms ER et al. A systematic review of dietary protein during caloric restriction in resistance trained lean athletes. Int J Sport Nutr Exerc Metab, 2014.",
          url: "https://pubmed.ncbi.nlm.nih.gov/24092765/",
        },
        {
          label: "NHS. Obesity: treatment (aim to lose 0.5 to 1 kg a week).",
          url: "https://www.nhs.uk/conditions/obesity/treatment/",
        },
      ],
    },
  ],
  cta: {
    heading: "Triff dein Kalorienziel jeden Tag",
    body: "MyNutriRise legt ein sicheres Tagesziel fest und trägt deine Mahlzeiten per Foto ein – so kostet es dich nur Sekunden, in deinem Defizit zu bleiben.",
  },
});
