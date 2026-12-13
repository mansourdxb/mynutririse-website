import type { Facts } from "@/data/facts";
import type { PostContent } from "../types";

// Blocks render through src/components/content/ContentBlocks.tsx; link tags
// such as <deficit>…</deficit> are listed in LINK_TAGS there.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Combien de calories manger par jour pour maigrir ?",
  metaTitle: "Combien de calories pour maigrir ?",
  description:
    "Combien de calories pour maigrir ? Estimez vos besoins, fixez un déficit calorique sûr, voyez des exemples chiffrés et pourquoi la perte de poids ralentit.",
  breadcrumb: "Calories pour maigrir",
  readTime: "8 min de lecture",
  blocks: [
    {
      type: "p",
      text: "<b>En bref :</b> commencez environ 500 kcal par jour en dessous de vos besoins d’entretien, c’est-à-dire la quantité qui maintient votre poids stable. Pour la plupart des gens, cela représente une perte d’environ 0,5 kg par semaine au début. Ne descendez jamais sous 1 200 kcal par jour pour une femme ou 1 500 kcal par jour pour un homme sans suivi médical. La suite de ce guide vous montre comment trouver votre propre chiffre, pourquoi il évolue avec le temps et comment l’ajuster.",
    },
    { type: "h2", text: "Étape 1 : estimer vos besoins d’entretien" },
    {
      type: "p",
      text: "Vos besoins d’entretien, aussi appelés dépense énergétique journalière (DEJ, ou TDEE en anglais), correspondent à l’énergie que vous dépensez au cours d’une journée type. Ils ont deux composantes principales : l’énergie que votre corps utilise au repos (le métabolisme de base, ou MB) et tout ce que vous faites en plus, de la marche au travail en passant par l’entraînement.",
    },
    {
      type: "p",
      text: "La formule la plus utilisée pour le métabolisme de base est l’<b>équation de Mifflin–St Jeor</b>. Une revue systématique comparant les équations courantes l’a jugée la plus fiable chez les adultes en bonne santé : elle tombe à moins de 10 % des valeurs mesurées pour davantage de personnes que les autres.",
    },
    {
      type: "formula",
      items: [
        "Hommes : MB = 10 × poids (kg) + 6,25 × taille (cm) − 5 × âge + 5",
        "Femmes : MB = 10 × poids (kg) + 6,25 × taille (cm) − 5 × âge − 161",
        "Entretien = MB × facteur d’activité (de 1,2 sédentaire à 1,9 très actif)",
      ],
    },
    {
      type: "p",
      text: "Inutile de faire le calcul à la main : le <tdee>calculateur de DEJ</tdee> affiche vos besoins d’entretien pour chaque niveau d’activité, et le <calorie>calculateur de calories</calorie> propose aussi des objectifs pour perdre, maintenir ou prendre du poids. Pour estimer ce que vous dépensez en marchant ou en faisant du sport, utilisez le <burned>calcul des calories brûlées</burned>.",
    },
    { type: "h2", text: "Étape 2 : choisir votre déficit calorique" },
    {
      type: "p",
      text: "Pour perdre du poids, il faut consommer moins d’énergie que vous n’en dépensez. Un déficit d’environ <b>500 kcal par jour</b> est un bon point de départ. Il est assez important pour voir des progrès en quelques semaines, et assez modéré pour que la faim, l’énergie et l’entraînement restent gérables. Le NHS, le service de santé britannique, conseille de viser une perte d’environ 0,5 à 1 kg par semaine ; un déficit plus important peut vous rapprocher de 1 kg par semaine si vous avez plus de poids à perdre, mais il est plus difficile à tenir.",
    },
    {
      type: "table",
      head: ["Déficit quotidien", "Perte hebdomadaire approx. au début", "Pour qui ?"],
      rows: [
        ["250 kcal", "environ 0,25 kg", "Personnes déjà minces, progression lente et régulière, entraînement préservé"],
        ["500 kcal", "environ 0,5 kg", "La plupart des gens"],
        ["750 kcal", "environ 0,7 kg", "Personnes ayant plus de poids à perdre, sur de courtes périodes"],
      ],
    },
    {
      type: "p",
      text: "Ces chiffres hebdomadaires reposent sur la règle approximative selon laquelle 1 kg de poids corporel correspond à environ 7 700 kcal. C’est une estimation de départ utile, mais comme l’expliquent les sections suivantes, la perte de poids réelle ralentit avec le temps.",
    },
    { type: "h2", text: "Étape 3 : respecter le minimum" },
    {
      type: "p",
      text: "Quel que soit le résultat du calcul, ne prévoyez pas de manger moins de <b>1 200 kcal par jour si vous êtes une femme ou 1 500 kcal par jour si vous êtes un homme</b> sans suivi médical. En dessous, il devient très difficile d’avoir assez de protéines, de vitamines et de minéraux, la faim est dure à gérer et vous risquez de perdre davantage de muscle. Si votre calcul tombe sous ce minimum, mangez au niveau du minimum et acceptez un rythme plus lent, ou bougez davantage au quotidien.",
    },
    { type: "h2", text: "Exemples chiffrés" },
    {
      type: "p",
      text: "<b>Exemple 1 :</b> une femme de 34 ans, 163 cm, 74 kg, légèrement active. MB = 10 × 74 + 6,25 × 163 − 5 × 34 − 161 ≈ 1 428 kcal. Entretien ≈ 1 428 × 1,375 ≈ 1 964 kcal. Un déficit de 500 kcal donne un objectif d’environ <b>1 460 kcal par jour</b>, largement au-dessus du minimum de 1 200 kcal.",
    },
    {
      type: "p",
      text: "<b>Exemple 2 :</b> un homme de 45 ans, 176 cm, 96 kg, sédentaire. MB = 10 × 96 + 6,25 × 176 − 5 × 45 + 5 = 1 840 kcal. Entretien ≈ 1 840 × 1,2 = 2 208 kcal. Un déficit de 500 kcal donne environ <b>1 710 kcal par jour</b>, au-dessus du minimum de 1 500 kcal pour les hommes. Une marche quotidienne augmenterait ses besoins d’entretien et lui permettrait de manger un peu plus pour le même déficit.",
    },
    { type: "h2", text: "Pourquoi la perte de poids ralentit" },
    {
      type: "p",
      text: "Presque tout le monde le constate : les premières semaines sont les plus rapides, puis les progrès ralentissent. Une partie de la baisse initiale correspond à de l’eau et à des glucides stockés. Ensuite, deux choses se produisent : plus votre poids baisse, moins vous dépensez d’énergie, donc les mêmes apports créent un déficit plus faible, et le corps s’adapte de plusieurs autres petites façons. La recherche sur l’équilibre énergétique a montré que la règle simple des « 7 700 kcal par kg » surestime la perte de poids à long terme précisément pour ces raisons.",
    },
    {
      type: "ul",
      items: [
        "Recalculez votre objectif tous les 4 à 5 kg perdus.",
        "Attendez-vous à des plateaux d’une à deux semaines, même quand vous faites tout bien : l’eau peut masquer la perte de graisse.",
        "Jugez vos progrès sur votre poids moyen sur une ou deux semaines, pas sur une pesée isolée.",
      ],
    },
    { type: "h2", text: "Étape 4 : confronter votre chiffre à la réalité" },
    {
      type: "p",
      text: "Les formules donnent des estimations, et deux personnes avec les mêmes données peuvent différer de 10 % ou plus. Pour trouver votre vrai chiffre, suivez-vous pendant quelques semaines. Une revue systématique des études sur la perte de poids a trouvé un lien constant entre l’auto-surveillance, comme noter son alimentation et son poids, et la perte de poids, même si la qualité des preuves était limitée.",
    },
    {
      type: "ol",
      items: [
        "Mangez à votre objectif et notez tout pendant 2 à 3 semaines, y compris les huiles, les sauces et les boissons.",
        "Pesez-vous plusieurs fois par semaine à la même heure et comparez les moyennes hebdomadaires.",
        "Si votre moyenne baisse à peu près au rythme prévu, continuez.",
        "Si elle n’a pas bougé, réduisez vos apports de 100 à 200 kcal ou ajoutez de l’activité, et vérifiez que vos portions n’ont pas augmenté peu à peu.",
        "Si vous perdez beaucoup plus vite que prévu, ajoutez 100 à 200 kcal pour préserver vos muscles et votre énergie.",
      ],
    },
    { type: "h2", text: "Tirer le meilleur de vos calories" },
    {
      type: "ul",
      items: [
        "<b>Gardez un apport élevé en protéines.</b> Environ 1,6 à 2,4 g par kg de poids corporel vous aide à conserver vos muscles pendant que vous perdez de la graisse, et les protéines sont le macronutriment le plus rassasiant. Le <protein>calculateur de protéines</protein> vous donne votre objectif.",
        "<b>Continuez un peu de musculation</b> pour que votre corps ait une raison de garder ses muscles.",
        "<b>Remplissez la moitié de votre assiette de légumes ou de salade</b> aux repas principaux, pour du volume avec peu de calories.",
        "<b>Méfiez-vous des calories liquides</b> comme les jus, les cafés sucrés et les sodas.",
        "<b>Anticipez.</b> Un plan de repas pour la semaine rend votre objectif bien plus facile à atteindre.",
      ],
    },
    { type: "h2", text: "Faut-il compter les calories toute sa vie ?" },
    {
      type: "p",
      text: "Non. Beaucoup de gens se suivent de près pendant quelques mois pour apprendre à connaître les portions et les calories de leurs repas habituels, puis passent à un suivi de quelques jours par semaine, ou seulement quand leur courbe de poids change. Un suivi rapide aide beaucoup : avec MyNutriRise, vous prenez votre repas en photo et l’IA estime les calories et les macros, ce qui permet de tenir dans la durée. Notre guide du <aiguide>suivi des calories par photo avec l’IA</aiguide> explique la précision de cette méthode.",
    },
    { type: "h2", text: "Quand demander un avis personnalisé" },
    {
      type: "p",
      text: "Parlez-en à un médecin ou à un diététicien avant de commencer un régime si vous êtes enceinte ou allaitez, avez moins de 18 ans, avez du diabète, une maladie rénale ou un autre problème de santé, prenez un traitement qui agit sur l’appétit ou la glycémie, ou avez des antécédents de troubles du comportement alimentaire. Cet article est une information générale, pas un avis médical.",
    },
    {
      type: "p",
      text: "Envie de connaître votre chiffre ? Utilisez le <deficit>calculateur de déficit calorique</deficit> pour planifier un poids cible et une date, avec le minimum déjà intégré.",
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
    heading: "Atteignez votre objectif calorique chaque jour",
    body: "MyNutriRise fixe un objectif quotidien sûr et enregistre vos repas à partir d’une photo : rester en déficit ne prend que quelques secondes.",
  },
});
