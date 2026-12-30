import type { Facts } from "@/data/facts";
import type en from "../en/tools";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const tools = (f: Facts): ReturnType<typeof en> => ({
  // Strings shared by several tool pages and calculators.
  shared: {
    breadcrumb: "Outils",
    faqHeading: "Questions fréquentes",
    disclaimerTitle: "Ceci n’est pas un avis médical",
    disclaimer:
      "Ces calculateurs fournissent des estimations générales pour les adultes en bonne santé. Ils ne constituent pas un avis médical et ne remplacent pas un médecin ou un diététicien diplômé. Si vous êtes enceinte, allaitez, avez moins de 18 ans ou suivez un traitement pour un problème de santé, demandez un avis personnalisé avant de modifier votre alimentation.",
    sourcesHeading: "Sources",
    relatedTools: "Calculateurs associés",
    relatedGuides: "Guides associés",
    ctaButton: "Télécharger l’appli gratuite",
    /** Card right under the calculator: one store button for the visitor's phone. */
    resultCta: {
      title: "Suivez ce chiffre chaque jour dans l’appli",
      body: "Enregistrez votre résultat et notez vos repas en photo. MyNutriRise est gratuite sur iPhone et Android.",
    },
    embed: {
      button: "Intégrer ce calculateur",
      title: "Ajoutez ce calculateur à votre site",
      intro: "Copiez le code ci-dessous et collez-le dans le HTML de votre page. Le calculateur est gratuit et toujours à jour.",
      copy: "Copier le code",
      copied: "Copié",
      resizeNote: "Le script est facultatif : il ajuste la hauteur du cadre au calculateur.",
      poweredBy: "Propulsé par MyNutriRise",
      iframeTitle: "{tool} par MyNutriRise",
    },
    sexAria: "Sexe",
    male: "Homme",
    female: "Femme",
    age: "Âge",
    heightCm: "Taille (cm)",
    weightKg: "Poids (kg)",
    /** Validation under a number field. {unit} may be empty. */
    rangeError: "Saisissez une valeur entre {min} et {max} {unit}",
    units: {
      years: "ans",
      cm: "cm",
      in: "po",
      kg: "kg",
      lb: "lb",
      kcal: "kcal",
    },
    kcalPerDay: "kcal/jour",
  },

  index: {
    metaTitle: "Outils nutrition gratuits",
    metaDescription:
      "Calculateurs gratuits : calories, déficit, DEJ, calories brûlées, macros, protéines, IMC, métabolisme de base, masse grasse et poids idéal. Sans inscription.",
    title: "Outils nutrition gratuits",
    subtitle: "Des calculateurs gratuits, zéro inscription. Les mêmes calculs que ceux utilisés par MyNutriRise pour créer votre programme.",
    cards: {
      calorie: {
        title: "Calculateur de calories",
        description: "Vos objectifs quotidiens pour perdre, maintenir ou prendre du poids, selon Mifflin–St Jeor.",
      },
      macro: {
        title: "Calculateur de macros",
        description: "Vos objectifs de protéines, glucides et lipides à partir de votre objectif calorique.",
      },
      bmi: {
        title: "Calculateur d’IMC",
        description: "Indice de masse corporelle et repères de poids santé, en unités métriques ou impériales.",
      },
      bmr: {
        title: "Calculateur de métabolisme de base",
        description: "Les calories que votre corps brûle au repos complet.",
      },
      idealWeight: {
        title: "Calculateur de poids idéal",
        description: "La fourchette de poids santé pour votre taille, selon les formules de Devine et de Robinson.",
      },
      tdee: {
        title: "Calculateur de DEJ",
        description: "Vos besoins d’entretien à chaque niveau d’activité.",
      },
      protein: {
        title: "Calculateur de protéines",
        description: "Vos protéines quotidiennes en grammes selon votre poids et votre objectif.",
      },
      deficit: {
        title: "Calculateur de déficit calorique",
        description: "Les calories quotidiennes pour atteindre un poids cible à une date donnée.",
      },
      bodyFat: {
        title: "Calculateur de masse grasse",
        description: "Votre taux de masse grasse au mètre ruban, selon la méthode de l’US Navy.",
      },
      burned: {
        title: "Calcul des calories brûlées",
        description: "Les calories brûlées à la marche, en course à pied, à vélo, en salle et en sport.",
      },
    },
    quiz: {
      title: "Quiz programme personnalisé",
      description: "Tout cela réuni : répondez à 4 questions et obtenez votre programme complet.",
    },
  },

  bmi: {
    metaTitle: "Calcul IMC adulte : calculez votre indice gratuitement",
    metaDescription:
      "Calculateur d’IMC gratuit pour adultes : saisissez taille et poids en unités métriques ou impériales et obtenez votre IMC et sa catégorie OMS. Calculez-le.",
    breadcrumb: "Calculateur d’IMC",
    title: "Calculateur d’IMC",
    subtitle: "Calculez votre indice de masse corporelle en quelques secondes, gratuitement et sans inscription.",
    ctaTitle: "Prêt à passer à l’action ?",
    ctaBody: "MyNutriRise suit vos repas, vos entraînements et vos progrès : prenez une photo et l’IA s’occupe de l’enregistrement.",
    calc: {
      unitsAria: "Unités",
      metric: "Métrique (cm, kg)",
      imperial: "Impérial (po, lb)",
      heightMetric: "Taille (cm)",
      heightImperial: "Taille (pouces)",
      weightMetric: "Poids (kg)",
      weightImperial: "Poids (lb)",
      result: "Votre IMC",
      categories: {
        underweight: "Maigreur",
        healthy: "Poids normal",
        overweight: "Surpoids",
        obese: "Obésité",
      },
      empty: "Saisissez votre taille et votre poids pour voir votre IMC.",
    },
  },

  bmr: {
    metaTitle: "Calcul du métabolisme de base : calories au repos",
    metaDescription:
      "Calculateur de métabolisme de base gratuit (Mifflin-St Jeor) : découvrez combien de calories votre corps brûle au repos pour planifier perte de poids ou muscle.",
    breadcrumb: "Calculateur de MB",
    title: "Calculateur de métabolisme de base",
    subtitle: "Découvrez combien de calories votre corps brûle au repos complet.",
    ctaTitle: "Faites travailler ce chiffre pour vous",
    ctaBody:
      "MyNutriRise construit votre programme quotidien à partir de ces mêmes calculs, puis suit chaque repas grâce à l’analyse photo par IA.",
    calc: {
      result: "Votre métabolisme de base",
      resultNote: "kcal/jour brûlées au repos complet (Mifflin–St Jeor)",
      empty: "Renseignez vos informations pour voir votre métabolisme de base.",
    },
  },

  calorie: {
    metaTitle: "Calculateur de calories : déficit pour perdre du poids",
    metaDescription:
      "Calculateur de calories gratuit : trouvez vos besoins d’entretien et un déficit sûr pour perdre du poids avec l’équation de Mifflin-St Jeor. Calculez-le.",
    breadcrumb: "Calculateur de calories",
    title: "Calculateur de calories",
    subtitle:
      "Découvrez combien de calories il vous faut chaque jour pour perdre du poids, le maintenir ou prendre du muscle, gratuitement et sans inscription.",
    ctaTitle: "Atteignez votre objectif chaque jour",
    ctaBody:
      "MyNutriRise suit vos calories automatiquement : photographiez votre repas et l’IA l’enregistre pour vous.",
    calc: {
      activityLabel: "Niveau d’activité",
      // Same order as the multipliers 1.2, 1.375, 1.55, 1.725, 1.9.
      activityLevels: [
        "Sédentaire (peu ou pas d’exercice)",
        "Activité légère (1 à 3 jours/semaine)",
        "Activité modérée (3 à 5 jours/semaine)",
        "Activité intense (6 à 7 jours/semaine)",
        "Activité très intense (travail physique + entraînement)",
      ],
      lose: "Perdre du poids",
      maintain: "Maintenir",
      gain: "Prendre du muscle",
      empty: "Renseignez vos informations pour voir vos objectifs caloriques quotidiens.",
    },
  },

  idealWeight: {
    metaTitle: "Calcul du poids idéal selon la taille et le sexe",
    metaDescription:
      "Calculateur de poids idéal gratuit selon la taille et le sexe, avec les formules de Devine et Robinson et la fourchette de poids santé selon l’IMC. Essayez-le.",
    breadcrumb: "Poids idéal",
    title: "Calculateur de poids idéal",
    subtitle: "Estimez une fourchette de poids santé pour votre taille, gratuitement et sans inscription.",
    ctaTitle: "Y parvenir durablement",
    ctaBody: "MyNutriRise fixe un rythme réaliste, suit l’évolution de votre poids et enregistre vos repas à partir d’une simple photo.",
    calc: {
      healthyRange: "Fourchette de poids santé (IMC 18,5–24,9)",
      rangeValue: "{min}–{max} kg",
      devine: "Formule de Devine",
      robinson: "Formule de Robinson",
      miller: "Formule de Miller",
      formulaValue: "{value} kg",
      empty: "Saisissez votre taille pour voir votre fourchette de poids idéal estimée.",
    },
  },

  macro: {
    metaTitle: "Calculateur de macros : perte de gras et prise de muscle",
    metaDescription:
      "Calculateur de macros gratuit pour perdre du gras ou prendre du muscle : convertissez vos calories en grammes de protéines, glucides et lipides. Essayez-le.",
    breadcrumb: "Calculateur de macros",
    title: "Calculateur de macros",
    subtitle: "Transformez votre objectif calorique en objectifs quotidiens de protéines, de glucides et de lipides, gratuitement et sans inscription.",
    ctaTitle: "Suivez vos macros automatiquement",
    ctaBody:
      "Prenez une photo et MyNutriRise enregistre pour vous les protéines, les glucides et les lipides, avec un détail quotidien par rapport à vos objectifs.",
    calc: {
      caloriesLabel: "Calories quotidiennes",
      hint: "Vous ne connaissez pas les vôtres ? Utilisez d’abord le <link>calculateur de calories</link>.",
      dietAria: "Type d’alimentation",
      splits: {
        balanced: "Équilibré",
        highprotein: "Protéiné",
        keto: "Céto / pauvre en glucides",
        endurance: "Endurance",
      },
      splitSummary: "{p} % protéines · {c} % glucides · {f} % lipides",
      protein: "Protéines",
      carbs: "Glucides",
      fat: "Lipides",
      grams: "{n} g",
      empty: "Saisissez vos calories quotidiennes pour voir vos objectifs de macros.",
    },
  },
  tdee: {
    metaTitle: "Calcul de la dépense énergétique journalière (DEJ)",
    metaDescription:
      "Calcul de la DEJ gratuit : estimez votre dépense énergétique journalière à chaque niveau d’activité (Mifflin-St Jeor), puis fixez un objectif. Calculez-la.",
    breadcrumb: "Calculateur de DEJ",
    title: "Calculateur de DEJ",
    subtitle: "Découvrez combien de calories vous dépensez par jour à chaque niveau d’activité, gratuitement et sans inscription.",
    ctaTitle: "Suivez votre apport par rapport à votre DEJ",
    ctaBody: "MyNutriRise fixe votre objectif quotidien à partir de ces calculs et enregistre chaque repas à partir d’une photo.",
    calc: {
      bmr: "Votre métabolisme de base",
      bmrNote: "kcal/jour au repos complet",
      tableHeading: "Votre DEJ à chaque niveau d’activité",
      empty: "Renseignez vos informations pour voir votre DEJ à chaque niveau d’activité.",
    },
  },

  protein: {
    metaTitle: "Calcul des besoins en protéines par jour",
    metaDescription:
      "Calcul des besoins en protéines gratuit : votre objectif quotidien en grammes selon votre poids et votre but, santé, muscle ou perte de gras. Essayez-le.",
    breadcrumb: "Calculateur de protéines",
    title: "Calculateur de protéines",
    subtitle: "Découvrez de combien de protéines vous avez besoin chaque jour pour votre objectif, gratuitement et sans inscription.",
    ctaTitle: "Atteignez vos protéines chaque jour",
    ctaBody: "MyNutriRise suit les protéines à chaque repas : prenez une photo et l’IA l’enregistre pour vous.",
    calc: {
      unitsAria: "Unités",
      weightLb: "Poids (lb)",
      mealsLabel: "Repas par jour",
      mealsOption: "{n} repas",
      goalLabel: "Votre objectif",
      goals: {
        general: { label: "Santé générale", description: "Peu ou pas d’exercice régulier" },
        active: { label: "Mode de vie actif", description: "Exercice ou sport réguliers" },
        muscle: { label: "Prendre du muscle", description: "Musculation pour gagner du muscle" },
        fatLoss: { label: "Perdre du gras, garder le muscle", description: "Déficit calorique et musculation" },
      },
      daily: "Protéines par jour",
      gramsRange: "{min}–{max} g",
      perKg: "{lo}–{hi} g par kg de poids corporel",
      perMeal: "Par repas",
      perMealNote: "Réparties sur {n} repas",
      empty: "Saisissez votre poids pour voir votre objectif quotidien de protéines.",
    },
  },

  deficit: {
    metaTitle: "Calculateur de déficit calorique : poids cible et date",
    metaDescription:
      "Calculateur de déficit calorique gratuit : entrez poids cible et date pour obtenir vos calories par jour, la perte par semaine et un minimum sûr. Essayez.",
    breadcrumb: "Calculateur de déficit calorique",
    title: "Calculateur de déficit calorique",
    subtitle: "Fixez un poids cible et une date pour savoir combien de calories manger chaque jour, avec un minimum de sécurité intégré.",
    ctaTitle: "Restez sur la bonne voie chaque jour",
    ctaBody: "MyNutriRise suit vos calories et l’évolution de votre poids, pour que vous sachiez toujours si vous tenez le rythme.",
    calc: {
      targetWeight: "Poids cible (kg)",
      targetDate: "Date cible",
      eat: "Mangez environ",
      maintenance: "Entretien",
      weekly: "Perte prévue",
      kgPerWeek: "{n} kg/semaine",
      deficitNote: "Déficit de {n} kcal/jour",
      floorApplied:
        "Atteindre votre objectif à cette date vous obligerait à manger moins de {floor} kcal par jour, le minimum sûr. À {floor} kcal par jour, vous pouvez espérer l’atteindre vers le {date}.",
      aggressive:
        "Ce rythme dépasse 1 % de votre poids corporel par semaine. Un programme plus lent est plus facile à tenir et protège vos muscles.",
      onTrack: "À ce rythme, vous devriez atteindre votre objectif vers le {date}.",
      noLoss:
        "Votre poids cible est égal ou supérieur à votre poids actuel. Utilisez le calculateur de calories pour des objectifs d’entretien ou de prise de muscle.",
      belowFloor:
        "Vos besoins d’entretien estimés sont déjà proches du minimum sûr de {floor} kcal par jour : manger moins n’est donc pas conseillé. Essayez d’ajouter de l’activité au quotidien et parlez-en à un médecin ou à un diététicien.",
      pastDate: "Choisissez une date cible dans le futur.",
      empty: "Renseignez vos informations, votre poids cible et votre date cible pour voir vos calories quotidiennes.",
    },
  },

  bodyFat: {
    metaTitle: "Calcul du taux de masse grasse : méthode US Navy",
    metaDescription:
      "Calcul du taux de masse grasse gratuit, méthode US Navy : estimez votre pourcentage de graisse, masse grasse et masse maigre au mètre ruban. Essayez-le.",
    breadcrumb: "Calculateur de masse grasse",
    title: "Calculateur de masse grasse",
    subtitle: "Estimez votre taux de masse grasse avec un mètre ruban et la méthode de l’US Navy, gratuitement et sans inscription.",
    ctaTitle: "Suivez l’évolution de votre corps",
    ctaBody: "MyNutriRise enregistre vos repas, vos entraînements et l’évolution de votre poids pour que vous voyiez vos progrès au fil du temps.",
    calc: {
      weightOptional: "Poids (kg, facultatif)",
      neck: "Tour de cou (cm)",
      waist: "Tour de taille (cm)",
      hip: "Tour de hanches (cm)",
      howToMeasureMen: "Cou : juste sous la pomme d’Adam. Taille : au niveau du nombril, après une expiration normale.",
      howToMeasureWomen: "Cou : juste sous le larynx. Taille : à l’endroit le plus étroit. Hanches : à l’endroit le plus large.",
      result: "Masse grasse estimée",
      fatMass: "Masse grasse",
      leanMass: "Masse maigre",
      kgValue: "{n} kg",
      categories: {
        essential: "Graisse essentielle",
        athletes: "Athlètes",
        fitness: "Forme",
        average: "Moyenne",
        obese: "Obésité",
      },
      empty: "Saisissez votre taille, votre tour de cou et votre tour de taille (et de hanches pour les femmes) pour estimer votre masse grasse.",
      invalid: "Vérifiez vos mesures : votre tour de taille (plus le tour de hanches pour les femmes) doit être supérieur à votre tour de cou.",
    },
  },

  burned: {
    metaTitle: "Calcul calories brûlées : marche, course, vélo, musculation",
    metaDescription:
      "Calcul des calories brûlées gratuit pour la marche, la course à pied, le vélo, la musculation et le sport, selon votre poids et la durée (Compendium 2024).",
    breadcrumb: "Calcul des calories brûlées",
    title: "Calcul des calories brûlées",
    subtitle: "Estimez les calories que vous brûlez en marchant, en courant, à vélo, en salle ou en faisant du sport, gratuitement et sans inscription.",
    ctaTitle: "Notez vos séances à côté de vos repas",
    ctaBody: "MyNutriRise suit votre activité physique avec ce que vous mangez, pour que votre budget calorique quotidien reste juste.",
    calc: {
      unitsAria: "Unités",
      weightLb: "Poids (lb)",
      activityLabel: "Activité",
      minutesLabel: "Durée (minutes)",
      minutesUnit: "min",
      groups: {
        walking: "Marche et escaliers",
        running: "Course à pied",
        cycling: "Vélo",
        gym: "Salle et cours de fitness",
        sports: "Sports et natation",
        daily: "Activités du quotidien",
      },
      activities: {
        walkSlow: "Marche lente (3,2–3,9 km/h)",
        walkModerate: "Marche modérée (4,5–5,5 km/h)",
        walkBrisk: "Marche rapide (5,6–6,3 km/h)",
        walkVeryBrisk: "Marche très rapide (6,4–7,1 km/h)",
        hiking: "Randonnée, rythme normal, sans charge",
        stairs: "Escaliers, montée et descente",
        jogging: "Jogging, allure libre",
        run8: "Course, 8–8,4 km/h (environ 7:30 min/km)",
        run10: "Course, environ 10 km/h (6:00 min/km)",
        run11: "Course, 11,3 km/h (5:20 min/km)",
        run12: "Course, 12 km/h (5:00 min/km)",
        run16: "Course, 16 km/h (3:45 min/km)",
        bikeLeisure: "Vélo, balade (moins de 16 km/h)",
        bikeModerate: "Vélo, allure modérée (19–22 km/h)",
        bikeFast: "Vélo, allure rapide (22–26 km/h)",
        bikeStationary: "Vélo d’appartement, général",
        spinClass: "Cours de vélo en salle (RPM, spinning)",
        weightsModerate: "Musculation, 8 à 15 répétitions",
        weightsVigorous: "Musculation, intense",
        circuit: "Circuit training, intense",
        hiit: "HIIT, intense (burpees, Tabata)",
        elliptical: "Vélo elliptique, modéré",
        rowing: "Rameur, modéré",
        jumpRope: "Corde à sauter",
        aerobicDance: "Aérobic, faible impact",
        yoga: "Yoga, général",
        pilates: "Pilates, général",
        football: "Football, loisir",
        basketball: "Basket, général",
        tennis: "Tennis, modéré",
        badminton: "Badminton, loisir",
        martialArts: "Arts martiaux, rythme modéré",
        boxingBag: "Boxe, sac de frappe",
        swimSlow: "Natation en longueurs, crawl lent",
        swimFast: "Natation en longueurs, crawl rapide",
        housework: "Ménage",
        cooking: "Cuisine, effort modéré",
      },
      total: "Calories brûlées",
      totalNote: "en {min} minutes, calories de repos comprises",
      net: "Calories supplémentaires dues à l’exercice",
      netNote: "en plus de ce que vous brûleriez au repos",
      metNote: "Cette activité vaut {met} MET : environ {perHour} kcal par heure pour votre poids.",
      empty: "Choisissez une activité et saisissez votre poids et la durée pour voir les calories brûlées.",
    },
  },
});

export default tools;
