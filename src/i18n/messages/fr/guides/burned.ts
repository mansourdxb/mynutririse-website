import type { Facts } from "@/data/facts";
import { formatNumber } from "@/data/facts";
import { activityMet, caloriesBurned, type ActivityKey } from "@/lib/calc";
import type en from "../../en/guides/burned";

// Long-form explainer and FAQ for /tools/calories-burned-calculator.
// Every kcal figure is computed from the calculator's own MET data
// (src/lib/calc.ts), so the text can never disagree with the tool.
// Block types: see src/components/content/ContentBlocks.tsx. Link tags such as
// <tdee>…</tdee> are listed in LINK_TAGS there; keep them when translating.
const kcal = (key: ActivityKey, kg: number, min: number) =>
  formatNumber(Math.round(caloriesBurned(activityMet(key), kg, min).total), "fr");
const net = (key: ActivityKey, kg: number, min: number) =>
  formatNumber(Math.round(caloriesBurned(activityMet(key), kg, min).net), "fr");
// MET values with a French decimal comma (4.8 -> "4,8").
const met = (key: ActivityKey) => activityMet(key).toLocaleString("fr-FR", { maximumFractionDigits: 1 });
const row = (label: string, key: ActivityKey) => [label, met(key), `${kcal(key, 60, 30)}`, `${kcal(key, 75, 30)}`, `${kcal(key, 90, 30)}`];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): ReturnType<typeof en> => ({
  blocks: [
    { type: "h2", text: "Ce que vous indique ce calculateur" },
    {
      type: "p",
      text: "Choisissez une activité, saisissez votre poids et sa durée, et le calculateur estime les <b>calories brûlées</b>. Il affiche deux chiffres : le total sur cette durée, et les calories supplémentaires dues à l’exercice, en plus de ce que votre corps aurait brûlé de toute façon au repos. C’est ce second chiffre qu’il faut utiliser pour ajouter une séance à votre budget calorique quotidien.",
    },
    { type: "h2", text: "Comment se calculent les calories brûlées" },
    {
      type: "p",
      text: "Chaque activité a une <b>valeur MET</b> (équivalent métabolique) : le nombre de fois où elle demande plus d’énergie que rester assis tranquillement. Être assis au repos vaut 1 MET, une marche rapide environ 5, et courir à 10 km/h environ 9. Les valeurs utilisées ici viennent de l’Adult Compendium of Physical Activities de 2024, la référence des chercheurs pour attribuer une dépense énergétique à chaque activité.",
    },
    {
      type: "formula",
      items: [
        "Calories brûlées (kcal) = MET × poids (kg) × durée (heures)",
        "Supplément dû à l’effort = (MET − 1) × poids (kg) × durée (heures)",
      ],
    },
    { type: "h2", text: "Exemple de calcul" },
    {
      type: "p",
      text: `Une personne de 70 kg marche d’un pas rapide (5,6–6,3 km/h, ${met("walkBrisk")} MET) pendant 30 minutes : ${met("walkBrisk")} × 70 × 0,5 = <b>${kcal("walkBrisk", 70, 30)} kcal</b>. Environ 35 de ces calories auraient été brûlées assis sur le canapé : la marche a donc ajouté environ <b>${net("walkBrisk", 70, 30)} kcal</b>.`,
    },
    { type: "h2", text: "Calories brûlées en 30 minutes selon le poids" },
    {
      type: "table",
      head: ["Activité", "MET", "60 kg", "75 kg", "90 kg"],
      rows: [
        row("Marche modérée (4,5–5,5 km/h)", "walkModerate"),
        row("Marche rapide (5,6–6,3 km/h)", "walkBrisk"),
        row("Montée d’escaliers", "stairs"),
        row("Course à pied, environ 10 km/h", "run10"),
        row("Course à pied, 12 km/h", "run12"),
        row("Vélo, allure modérée (19–22 km/h)", "bikeModerate"),
        row("Musculation, 8 à 15 répétitions", "weightsModerate"),
        row("HIIT, intense", "hiit"),
        row("Natation en longueurs, crawl lent", "swimSlow"),
        row("Football, loisir", "football"),
        row("Yoga, général", "yoga"),
      ],
    },
    {
      type: "p",
      text: "Un corps plus lourd dépense plus d’énergie pour se déplacer : la même activité brûle donc plus de calories chez une personne plus lourde. La durée compte autant que l’intensité : une heure de marche rapide brûle à peu près autant que 30 minutes de course à 10 km/h.",
    },
    { type: "h2", text: "Marche ou course à pied : calories brûlées par kilomètre" },
    {
      type: "p",
      text: `À la minute, la course brûle bien davantage. Au kilomètre, l’écart est plus faible : à 70 kg, 1 km de marche rapide (environ 10 minutes) représente environ ${kcal("walkBrisk", 70, 10)} kcal, contre environ ${kcal("run10", 70, 6)} kcal pour 1 km de course à 10 km/h (6 minutes). Si vous avez plus de temps que d’énergie, marcher plus longtemps donne un résultat comparable.`,
    },
    { type: "h2", text: "Faut-il manger les calories dépensées en faisant du sport ?" },
    {
      type: "p",
      text: "Si votre objectif calorique tient déjà compte d’un niveau d’activité, par exemple une <tdee>DEJ</tdee> calculée pour un exercice modéré, vos séances sont déjà comptées : les ajouter une seconde fois revient à les compter deux fois. Si votre objectif suppose que vous êtes sédentaire, il est raisonnable de récupérer une partie des calories supplémentaires. Beaucoup de gens en récupèrent la moitié, car toute estimation des calories brûlées, qu’elle vienne d’un calculateur ou d’une montre, peut se tromper.",
    },
    { type: "h2", text: "Quelle est la précision de ce calcul ?" },
    {
      type: "ul",
      items: [
        "Les valeurs MET sont des moyennes mesurées sur des groupes d’adultes. Votre dépense réelle peut être plus élevée ou plus faible selon votre condition physique, votre technique, le terrain et votre composition corporelle.",
        "La formule suppose une dépense de repos de 1 kcal par kg et par heure. Les personnes dont la dépense de repos est plus basse, souvent les adultes plus âgés ou de plus petite taille, brûleront un peu moins que ce qui est affiché.",
        "L’intensité est la principale inconnue : une séance de salle « générale » peut recouvrir des choses très différentes. Choisissez l’option qui correspond le mieux à l’effort que vous avez réellement fourni.",
        "Les montres connectées font elles aussi des estimations, le plus souvent à partir de la fréquence cardiaque, et deux appareils donnent souvent des chiffres différents. Considérez chaque chiffre comme un repère, pas comme une mesure.",
      ],
    },
    {
      type: "p",
      text: "Pour voir comment l’exercice s’intègre à votre objectif, calculez vos besoins d’entretien avec le <tdee>calculateur de DEJ</tdee>, puis fixez un objectif avec le <deficit>calculateur de déficit calorique</deficit>.",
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
      question: "Combien de calories brûle une marche de 30 minutes ?",
      answer: `Cela dépend de votre poids et de votre allure. À un pas rapide (5,6–6,3 km/h), une personne de 60 kg brûle environ ${kcal("walkBrisk", 60, 30)} kcal et une personne de 90 kg environ ${kcal("walkBrisk", 90, 30)} kcal en 30 minutes, calories de repos comprises.`,
    },
    {
      question: "Combien de calories brûle la course à pied ?",
      answer: `Courir à environ 10 km/h vaut ${met("run10")} MET : environ ${kcal("run10", 70, 30)} kcal en 30 minutes pour une personne de 70 kg. Plus vous courez vite, plus vous brûlez de calories par minute.`,
    },
    {
      question: "Qu’est-ce qu’un MET ?",
      answer:
        "Un MET (équivalent métabolique) compare la dépense énergétique d’une activité à celle du repos en position assise, qui vaut 1 MET. Une activité à 5 MET demande environ cinq fois plus d’énergie que le repos.",
    },
    {
      question: "Pourquoi ma montre affiche-t-elle un autre chiffre ?",
      answer:
        "Les montres estiment les calories à partir de la fréquence cardiaque, des mouvements et de votre profil, alors que ce calculateur utilise des valeurs MET moyennes. Les deux sont des estimations, et l’écart entre elles est souvent important. Utiliser toujours la même méthode est plus utile que de chercher un chiffre exact.",
    },
    {
      question: "La musculation brûle-t-elle beaucoup de calories ?",
      answer: `Moins que la plupart des activités cardio à la minute : une séance classique de 8 à 15 répétitions vaut ${met("weightsModerate")} MET, soit environ ${kcal("weightsModerate", 75, 60)} kcal par heure à 75 kg. Son principal intérêt est de développer et de préserver vos muscles, surtout pendant un déficit calorique.`,
    },
  ],
});
