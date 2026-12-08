import type { Facts } from "@/data/facts";
import type en from "../en/home";

export default (f: Facts): ReturnType<typeof en> => ({
  jsonLd: {
    appDescription:
      "Suivez vos calories, analysez vos repas grâce à l’IA, suivez des programmes alimentaires halal et des cuisines du monde, surveillez votre jeûne et profitez d’un coaching nutritionnel intelligent.",
  },
  hero: {
    eyebrow: "Compteur de calories IA · Gratuit pour commencer",
    title: "Compteur de calories IA pour <hl>maigrir et prendre du muscle</hl>",
    lead: "Prenez votre repas en photo et l’IA enregistre ses calories et ses macros. Suivez des programmes basés sur les cuisines arabe, du Golfe et du monde, et suivez jeûne, entraînements et progrès dans une seule appli.",
    facts: [
      `${f.LANGUAGE_COUNT} langues, dont l’arabe`,
      `${f.CATALOGUE_DISHES} plats de ${f.CUISINES} cuisines`,
      "Catalogue de plats contrôlé pour exclure porc et alcool",
    ],
    quizLink: "Vous ne savez pas par où commencer ? Obtenez votre programme personnalisé en 1 minute →",
    screenshotAlt: "Écran Aujourd’hui de MyNutriRise avec les calories restantes, les macros et les repas du jour",
  },
  features: {
    eyebrow: "Ce que fait l’appli",
    title: "Tout pour bien manger, dans une seule appli",
    items: {
      scan: {
        title: "Prenez une photo",
        description:
          "L’IA reconnaît chaque aliment de l’assiette, estime la portion et affiche ses calories et ses macros. Vérifiez, ajustez, enregistrez.",
        link: "Comment fonctionne le suivi par photo",
        alt: "Résultat du scan : wrap shawarma au poulet avec calories, protéines, glucides et lipides",
      },
      log: {
        title: "Calories et macros",
        description:
          "Enregistrez par photo, code-barres, voix ou recherche. Calories, protéines, glucides et lipides se mettent à jour à chaque repas.",
        link: "Calculateur de macros gratuit",
        alt: "Menu d’enregistrement avec scan photo, recherche, code-barres et saisie vocale",
      },
      plans: {
        title: "Des programmes pour votre cuisine",
        description: `Des idées de repas tirées d’un catalogue de ${f.CATALOGUE_DISHES} plats, dont ${f.DISHES} avec une recette complète, y compris des options arabes, du Golfe et compatibles halal.`,
        link: "Planificateur de repas",
        alt: "Écran des programmes : satiété durable, pauvre en glucides et riche en protéines",
      },
      fasting: {
        title: "Le jeûne, Ramadan compris",
        description: `${f.FASTING_PLAN_COUNT} programmes de jeûne, du 16:8 à un horaire de Ramadan, avec un minuteur en direct.`,
        link: "Programme alimentaire du Ramadan",
        alt: "Minuteur de jeûne prêt pour un jeûne de 16 heures",
      },
      coach: {
        title: "Coach nutrition IA",
        description:
          "Demandez quoi manger ensuite. Les réponses tiennent compte des calories et des macros qu’il vous reste aujourd’hui.",
        link: "Toutes les fonctionnalités",
        alt: "Le coach IA propose un déjeuner riche en protéines selon les calories restantes",
      },
    },
    more: "Voir toutes les fonctionnalités",
  },
  steps: {
    eyebrow: "Comment ça marche",
    title: "Commencez en trois étapes",
    items: [
      {
        title: "Fixez votre objectif",
        description:
          "Téléchargez l’appli gratuitement et choisissez votre objectif : perdre du poids, prendre du muscle ou mieux manger. Elle calcule votre objectif calorique quotidien.",
      },
      {
        title: "Enregistrez vos repas",
        description: "Photo, code-barres, voix ou recherche : un repas s’enregistre en quelques secondes.",
      },
      {
        title: "Suivez votre programme",
        description: "Choisissez un programme de repas ou de jeûne et suivez votre poids et vos séries dans l’écran Progrès.",
      },
    ],
  },
  culture: {
    eyebrow: "Pensée pour les cuisines du monde entier",
    title: "Cuisines du monde, nutrition personnalisée, dans votre langue",
    body: `MyNutriRise réunit ${f.CATALOGUE_DISHES} aliments et plats de ${f.CUISINES} cuisines, des grands classiques du Moyen-Orient et de la Méditerranée aux plats d’Asie du Sud, d’Europe, d’Asie et du monde entier. Suivez les calories et les macros de ce que vous mangez vraiment, avec une appli disponible en ${f.LANGUAGE_COUNT} langues.`,
    points: [
      "Explorez des plats et des recettes des cuisines du Golfe, émiratie, levantine, persane, turque, sud-asiatique, européenne et d’autres cuisines du monde.",
      "Suivez calories et macros grâce aux informations nutritionnelles de milliers d’aliments et de plats.",
      "Parcourez un catalogue d’aliments contrôlé pour exclure porc et alcool.",
      "Profitez de l’appli complète en anglais, arabe, allemand, espagnol, français et russe, avec une prise en charge complète de l’arabe de droite à gauche.",
    ],
    links: {
      arabic: "Découvrir le suivi des plats arabes",
      halal: "Découvrir le suivi nutritionnel compatible halal",
      gulf: "Calories des plats du Golfe et arabes",
    },
    screenshotAlt: "Écran des cuisines du monde avec des plats arabes, du Golfe, libanais et indiens",
    rtlAlt: "L’écran Aujourd’hui de MyNutriRise en arabe",
  },
  resources: {
    toolsEyebrow: "Outils gratuits",
    toolsTitle: "Calculateurs nutrition gratuits",
    allTools: "Voir tous les outils gratuits",
    guidesEyebrow: "Guides",
    guidesTitle: "Derniers guides",
    allGuides: "Lire tous les guides",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Vos questions, nos réponses",
    more: "D’autres questions ? <link>Consultez le centre d’aide</link>",
    items: [
      {
        question: "MyNutriRise est-elle gratuite ?",
        answer: `Oui. Vous pouvez télécharger et utiliser MyNutriRise gratuitement, avec ${f.FREE_PHOTO_SCANS_PER_DAY} scans photo IA et ${f.FREE_COACH_MESSAGES_PER_DAY} messages au coach par jour. Premium est facultatif : il porte les limites à ${f.PREMIUM_PHOTO_SCANS_PER_DAY} scans et ${f.PREMIUM_COACH_MESSAGES_PER_DAY} messages par jour et ajoute le suivi des micronutriments et les rapports PDF.`,
      },
      {
        question: "Le scan photo est-il précis ?",
        answer:
          "C’est une estimation. Les portions sont difficiles à évaluer sur une photo : l’appli affiche donc chaque aliment et sa portion avant l’enregistrement et vous laisse tout modifier. Pour les produits emballés, le scan du code-barres est plus précis.",
      },
      {
        question: "Connaît-elle la cuisine arabe et du Golfe ?",
        answer: `Oui. Le catalogue compte ${f.CATALOGUE_DISHES} plats de ${f.CUISINES} cuisines, dont les cuisines du Golfe et émiratie, libanaise, persane et pakistanaise, et toute l’appli est disponible en arabe.`,
      },
      {
        question: "Les aliments de l’appli sont-ils halal ?",
        answer:
          "Notre catalogue de plats et de recettes est contrôlé pour exclure le porc et l’alcool, et les plats qui en contiennent sont retirés. Ce n’est pas une certification halal, et cela ne couvre ni les produits emballés, ni les aliments que vous ajoutez vous-même, ni les estimations des photos par IA.",
      },
      {
        question: "Puis-je aussi suivre le jeûne et le sport ?",
        answer: `Oui. Il y a ${f.FASTING_PLAN_COUNT} programmes de jeûne, du 16:8 à un horaire de Ramadan, ainsi que des routines d’entraînement, une bibliothèque d’exercices et la synchronisation avec Apple Health et Health Connect.`,
      },
      {
        question: "Sur quels appareils est-elle disponible ?",
        answer:
          "MyNutriRise est conçue pour les iPhone et les téléphones Android. Téléchargez-la via les liens vers les boutiques d’applications sur cette page : vos données se synchronisent avec votre compte.",
      },
      {
        question: "MyNutriRise, est-ce la même chose que Nutri Rise ?",
        answer:
          "Oui. MyNutriRise est le nom complet de l’appli, et beaucoup la cherchent sous le nom Nutri Rise. C’est la même appli gratuite sur l’App Store et Google Play, avec les mêmes fonctionnalités et le même compte.",
      },
    ],
  },
  download: {
    title: "Commencez par votre prochain repas",
    lead: "Gratuite sur iPhone et Android. Premium est facultatif.",
  },
  cta: {
    title: "Commencez votre parcours bien-être dès aujourd’hui",
    lead: "Une vie plus saine, à un téléchargement près.",
  },
});
