// §11 "Website analytics" for the privacy policy — wording approved
// 2026-12-01, NOT published: it is included only while
// PRIVACY_ANALYTICS_SECTION (src/lib/analytics.ts) is true, which must happen
// together with Umami actually being enabled. Inline tags <umamiPrivacy>…</umamiPrivacy>
// and <umamiDpa>…</umamiDpa> link to Umami's Privacy Policy and DPA (LegalPage.tsx).
export const analyticsLastUpdated = "Dernière mise à jour : 1er décembre 2026";

export const analyticsSection = {
    heading: "11. Mesure d’audience du site web",
    blocks: [
      { type: "p", text: "Notre site web (www.mynutririse.com) utilise Umami Cloud, un service de mesure d’audience fourni par Umami Software, Inc., pour comprendre comment les visiteurs utilisent le site et quelles pages mènent vers nos liens de téléchargement sur l’App Store et Google Play. Cette section s’applique uniquement au site web, et non à l’application mobile MyNutriRise." },
      { type: "h3", text: "Cookies" },
      { type: "p", text: "Le traceur de mesure d’audience Umami n’utilise ni cookies ni stockage du navigateur pour suivre les visiteurs." },
      { type: "h3", text: "Informations collectées" },
      { type: "p", text: "Lorsque vous consultez une page, Umami peut traiter les informations d’utilisation et techniques suivantes :" },
      {
        type: "ul",
        items: [
          "L’adresse de la page, y compris les éventuels paramètres de requête, et le titre de la page.",
          "Le site web qui vous a redirigé, le cas échéant.",
          "Votre navigateur, votre système d’exploitation et votre type d’appareil.",
          "Les dimensions de votre écran et la langue de votre navigateur.",
          "Votre localisation approximative, comme le pays et, le cas échéant, la région et la ville.",
        ],
      },
      { type: "p", text: "Lorsque vous cliquez sur un bouton App Store ou Google Play, nous enregistrons également :" },
      {
        type: "ul",
        items: [
          "Le fait qu’un bouton de téléchargement a été cliqué.",
          "La boutique de destination ou la page de choix de la boutique.",
          "La langue de la page.",
          "L’emplacement du bouton sur la page, comme l’en-tête, la bannière principale ou le pied de page.",
        ],
      },
      { type: "p", text: "Un clic enregistré indique seulement que le bouton a été actionné. Il ne nous dit pas si vous avez téléchargé ou installé l’application." },
      { type: "h3", text: "Adresses IP et identification des visiteurs" },
      { type: "p", text: "Umami traite votre adresse IP lors du traitement des requêtes de mesure d’audience. Il utilise l’adresse IP, les informations du navigateur et une valeur technique renouvelée périodiquement pour générer un identifiant de session anonyme et, le cas échéant, estimer votre localisation approximative. Cela permet de compter les visites du site sans utiliser de cookies." },
      { type: "p", text: "L’adresse IP n’est pas stockée en tant que champ dans les enregistrements de mesure d’audience standard d’Umami. Toutefois, Umami et ses fournisseurs d’infrastructure peuvent traiter ou enregistrer des adresses IP dans des journaux d’exploitation et de sécurité distincts." },
      { type: "p", text: "L’identifiant de session est conçu pour une mesure d’audience anonyme, et non pour vous identifier par votre nom. La valeur renouvelée par défaut d’Umami change chaque mois, et l’identifiant ne garantit pas un anonymat absolu." },
      { type: "p", text: "Pour plus d’informations, consultez la <umamiPrivacy>Politique de confidentialité d’Umami</umamiPrivacy>." },
      { type: "h3", text: "Comment nous utilisons les informations de mesure d’audience" },
      { type: "p", text: "Nous utilisons ces informations pour comprendre la fréquentation du site, évaluer quelles pages sont utiles et mesurer les clics sur nos liens vers les boutiques d’applications. Nous n’utilisons pas cette mesure d’audience du site pour créer des profils publicitaires ni pour identifier les visiteurs par leur nom." },
      { type: "h3", text: "Stockage et conservation des données" },
      { type: "p", text: "Les données de mesure d’audience du site sont stockées par Umami Cloud dans la région de données sélectionnée pour notre compte. La région sélectionnée s’applique au stockage des données de mesure d’audience ; certaines opérations du service, certains traitements de sécurité et la journalisation d’exploitation peuvent avoir lieu ailleurs." },
      { type: "p", text: "Avec l’offre Hobby d’Umami Cloud, les données de mesure d’audience sont conservées en production pendant six mois. Les données supprimées peuvent subsister temporairement dans des sauvegardes, conformément aux procédures habituelles de conservation des sauvegardes d’Umami." },
      { type: "p", text: "Pour plus d’informations sur la manière dont Umami traite les données, consultez la <umamiPrivacy>Politique de confidentialité d’Umami</umamiPrivacy> et l’<umamiDpa>Accord de traitement des données</umamiDpa>." },
    ],
  };
