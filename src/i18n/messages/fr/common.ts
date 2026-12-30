import type { Facts } from "@/data/facts";
import type en from "../en/common";

// Shared UI strings: site metadata, navigation, footer, buttons, 404, download.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): ReturnType<typeof en> => ({
  site: {
    title: "Compteur de calories et appli pour maigrir | MyNutriRise",
    titleTemplate: "%s — MyNutriRise",
    description:
      "MyNutriRise est l’appli régime et compteur de calories gratuite pour maigrir : photographiez vos repas, suivez vos macros et des menus halal. Téléchargez-la.",
    ogDescription:
      "Suivez vos calories, analysez vos repas grâce à l’IA, suivez des programmes alimentaires personnalisés et adoptez chaque jour de meilleures habitudes.",
    twitterDescription:
      "Votre compagnon bien-être intelligent pour suivre votre nutrition, analyser vos repas et vivre plus sainement.",
    ogImageAlt: "MyNutriRise — le suivi nutrition et forme pour la vraie vie",
  },
  nav: {
    logoAlt: "Logo MyNutriRise",
    features: "Fonctionnalités",
    mealPlans: "Plans de repas",
    recipes: "Recettes",
    calculators: "Calculateurs",
    guides: "Guides",
    support: "Aide",
    download: "Télécharger l’app",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    menuLabel: "Menu principal",
    language: "Langue",
  },
  footer: {
    social: {
      instagram: "MyNutriRise sur Instagram",
      facebook: "MyNutriRise sur Facebook",
      x: "MyNutriRise sur X",
    },
    tagline:
      "Votre compagnon bien-être intelligent : analyse des repas par IA, recettes halal et du monde entier, jeûne et coaching réunis dans une seule app.",
    product: "Produit",
    resources: "Ressources",
    company: "Entreprise",
    features: "Fonctionnalités",
    recipes: "Recettes",
    halal: "Nutrition halal",
    premium: "Premium",
    compare: "Comparer",
    download: "Télécharger",
    helpCenter: "Centre d’aide",
    blog: "Blog",
    quiz: "Quiz programme personnalisé",
    tools: "Outils gratuits",
    about: "À propos",
    press: "Kit presse",
    privacy: "Politique de confidentialité",
    terms: "Conditions d’utilisation",
    contact: "Contact",
    rights: "MyNutriRise. Tous droits réservés.",
    madeWith: "Fait avec {heart} pour une vie plus saine",
    heartLabel: "cœur vert",
    languages: "Langues",
  },
  downloadBar: {
    title: "Télécharger MyNutriRise",
    subtitle: "Gratuit sur iPhone et Android",
    close: "Fermer",
  },
  store: {
    appleSmall: "Télécharger dans",
    appleBig: "l’App Store",
    googleSmall: "DISPONIBLE SUR",
    googleBig: "Google Play",
    reassurance: "Téléchargement gratuit · Premium facultatif · Résiliable à tout moment",
  },
  breadcrumbs: {
    home: "Accueil",
    label: "Fil d’Ariane",
  },
  notFound: {
    eyebrow: "404",
    title: "Cette page s’est égarée",
    body: "La page que vous cherchez n’existe pas ou a été déplacée.",
    back: "Retour à l’accueil",
  },
  download: {
    metaTitle: "Télécharger l’appli régime gratuite pour iPhone et Android",
    metaDescription:
      "Téléchargez MyNutriRise, l’appli régime gratuite pour iPhone et Android : scan de repas IA, suivi des calories et des macros, menus halal. Lancez-vous.",
    title: "Obtenir MyNutriRise",
    body: "Sur votre téléphone, vous serez redirigé directement vers votre boutique d’applications. Sur ordinateur, choisissez votre plateforme :",
  },
  // Language names as written in this language (used in prose and lists).
  languageNames: ["Anglais", "Arabe", "Allemand", "Espagnol", "Français", "Russe"],
  /** "English, Arabic, German, Spanish, French, and Russian" */
  languageList: "anglais, arabe, allemand, espagnol, français et russe",
  /** Shown at the top of translated legal pages; empty in English. */
  legalBindingNote:
    "Cette traduction est fournie à titre indicatif. Seule la version anglaise fait foi en cas de divergence.",
});
