import type { Facts } from "@/data/facts";
import { portionKcal } from "@/data/dishNutrition";
import type { PostContent } from "../types";
import { DISH_LABELS, dishSources, dishTable } from "../dishTable";

// Only the FILLING has been lab-analysed (Lebanon). No analysed Gulf sandwich,
// wrap or plate exists; the sandwich rows are labelled proxies. No figure for
// garlic sauce is given because none was found.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Calories du shawarma : poulet ou viande, garniture et sandwich",
  metaTitle: "Calories shawarma : poulet, viande et sandwich",
  description:
    "Calories du shawarma au poulet et à la viande d’après des analyses en laboratoire, ce qu’ajoutent le pain, la sauce et les frites, et comment noter un sandwich.",
  breadcrumb: "Calories du shawarma",
  readTime: "5 min de lecture",
  blocks: [
    {
      type: "p",
      text: "Le shawarma (ou chawarma) se vend à chaque coin de rue dans le Golfe, en sandwich, en wrap ou en assiette. Le piège quand on compte ses calories, c’est que la viande n’est qu’une partie de l’histoire : le pain, la sauce à l’ail et les frites peuvent en ajouter autant. Voici ce qui a été mesuré, et ce qui ne l’a pas été.",
    },
    { type: "h2", text: "Calories de la garniture de shawarma pour 100 g" },
    {
      type: "p",
      text: "Les mesures les plus directes viennent des travaux de l’Université libanaise sur la composition des aliments, menés avec l’Organisation mondiale de la santé, qui ont analysé la garniture de shawarma sans frites. À titre de comparaison, le tableau montre aussi deux sandwichs comparables tirés des tables américaines et britanniques : ce sont des plats proches, pas du shawarma du Golfe.",
    },
    dishTable("shawarma", {
      ...DISH_LABELS.fr,
      items: {
        chickenFilling: "Shawarma au poulet, garniture seule",
        meatFilling: "Shawarma à la viande, garniture seule",
        gyroSandwich: "Sandwich gyros en pita avec sauce",
        donerPitta: "Kebab (döner) en pita avec salade",
      },
    }),
    {
      type: "p",
      text: "L’étude libanaise indique environ 106 kcal pour quatre cuillères à soupe (54 g) de garniture au poulet, et environ 90 kcal pour 50 g de garniture à la viande. La garniture de shawarma au poulet est une bonne source de protéines, avec environ 30 g de protéines pour 100 g.",
    },
    { type: "h2", text: "Ce qu’ajoutent le sandwich ou l’assiette" },
    {
      type: "p",
      text: `Aucun laboratoire n’a publié d’analyse d’un sandwich shawarma du Golfe : nous ne pouvons donc pas vous donner de valeur mesurée. La référence la plus proche est le sandwich gyros américain, compté à 200 g le sandwich, ce qui fait environ ${portionKcal(184, 200)} kcal à 184 kcal pour 100 g. Un sandwich shawarma est construit de la même façon : viande, galette de pain et sauce. Ce qui fait le plus varier le total :`,
    },
    {
      type: "ul",
      items: [
        "<b>La quantité de viande.</b> 100 g de garniture au poulet, c’est environ 200 kcal ; un sandwich généreux ou une assiette peut en contenir bien plus.",
        "<b>La sauce à l’ail (toum) et le tahini.</b> La toum est surtout faite d’huile, donc une cuillerée pèse vite dans le total. Nous n’avons trouvé aucune valeur de laboratoire pour cette sauce : notez-la comme un aliment à part, à partir de la base de données de votre appli.",
        "<b>Les frites dans le wrap ou dans l’assiette.</b> Selon un article publié en 2023 dans Heliyon, la friture fait passer la teneur en matières grasses des pommes de terre d’environ 0,2 % à jusqu’à 14 %.",
        "<b>Le pain.</b> Pain saj, pain libanais ou petit pain cuit au four n’ont pas la même taille : notez celui que vous avez mangé.",
      ],
    },
    { type: "h2", text: "Commander plus léger" },
    {
      type: "ul",
      items: [
        "Choisissez le poulet plutôt que la viande si vous voulez plus de protéines pour les mêmes calories.",
        "Demandez la sauce à part et n’en utilisez qu’une partie.",
        "Évitez les frites dans le wrap, ou prenez une assiette avec de la salade à la place des frites.",
        "Un sandwich accompagné d’une salade, c’est un repas simple à noter.",
      ],
    },
    { type: "h2", text: "Comment noter un shawarma" },
    {
      type: "p",
      text: "Notez chaque élément, pas seulement le mot « shawarma » : la garniture au poids ou au nombre de cuillères à soupe indiqué plus haut, le pain, la sauce et les éventuelles frites. Si vous notez votre repas à partir d’une photo, vérifiez la portion : la sauce à l’intérieur d’un wrap est invisible pour l’appareil photo. Notre article sur le <aiguide>suivi des calories par photo avec l’IA</aiguide> explique pourquoi les graisses cachées font partie des cas les plus difficiles, et notre article sur les <hummuscal>calories du houmous</hummuscal> traite d’un autre classique des mezzés.",
    },
    dishSources("shawarma", ["heliyonFrying"]),
  ],
  cta: {
    heading: "Notez votre shawarma élément par élément",
    body: "MyNutriRise affiche chaque aliment détecté avec sa portion, et vous pouvez ajouter la sauce ou les frites oubliées avant d’enregistrer.",
  },
});
