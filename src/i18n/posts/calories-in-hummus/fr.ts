import type { Facts } from "@/data/facts";
import { portionKcal } from "@/data/dishNutrition";
import type { PostContent } from "../types";
import { DISH_LABELS, dishSources, dishTable } from "../dishTable";

// Figures from src/data/dishNutrition.ts. Serving weights: USDA (1 tbsp = 15 g,
// 60 g "quantity not specified"), Lebanese report (100 g = 6 tbsp).
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Calories du houmous : par cuillère, pour 100 g et par assiette",
  metaTitle: "Calories houmous : par cuillère et 100 g",
  description:
    "Combien de calories dans le houmous ? Valeurs par cuillère, pour 100 g et par assiette, pourquoi elles varient du simple au double et comment bien le noter.",
  breadcrumb: "Calories du houmous",
  readTime: "5 min de lecture",
  blocks: [
    {
      type: "p",
      text: "Le houmous bi tahini (que l’on voit aussi écrit hummus) associe pois chiches, tahini, citron et ail, avec souvent un filet d’huile d’olive pour finir. C’est une bonne source de fibres et de protéines végétales, mais ses calories varient bien plus qu’on ne le pense, car la quantité de tahini et d’huile change d’une cuisine à l’autre.",
    },
    { type: "h2", text: "Calories du houmous pour 100 g" },
    dishTable("hummus", {
      ...DISH_LABELS.fr,
      items: {
        lebanon: "Houmous bi tahini, Liban",
        usdaHome: "Houmous, recette maison",
        usdaCommercial: "Houmous du commerce",
        riyadh: "Houmous de restaurants de Riyad",
        uk: "Houmous, Royaume-Uni",
      },
    }),
    {
      type: "p",
      text: "Les valeurs vont d’environ 150 à 300 kcal pour 100 g, et les lipides expliquent presque tout l’écart : 5 g de lipides pour 100 g dans l’échantillon libanais, autour de 18 g dans le houmous du commerce et celui de Riyad, et 27 g dans le produit britannique. La recette maison de l’USDA est surtout composée de pois chiches, avec 5 % de tahini et 5 % d’huile d’olive. La faible teneur en lipides de l’échantillon libanais est inhabituelle par rapport aux autres : considérez-la comme le bas de la fourchette.",
    },
    { type: "h2", text: "Calories par cuillère et par assiette" },
    {
      type: "table",
      head: ["Quantité", "Recette maison (177 kcal/100 g)", "Du commerce (237 kcal/100 g)", "Restaurants de Riyad (258 kcal/100 g)"],
      rows: [
        ["1 cuillère à soupe (15 g)", `${portionKcal(177, 15)} kcal`, `${portionKcal(237, 15)} kcal`, `${portionKcal(258, 15)} kcal`],
        ["Petite portion (60 g)", `${portionKcal(177, 60)} kcal`, `${portionKcal(237, 60)} kcal`, `${portionKcal(258, 60)} kcal`],
        ["Assiette (150 g)", `${portionKcal(177, 150)} kcal`, `${portionKcal(237, 150)} kcal`, `${portionKcal(258, 150)} kcal`],
      ],
    },
    {
      type: "p",
      text: "Les poids de la cuillère et de la petite portion sont ceux de l’USDA ; l’assiette de 150 g est notre exemple de calcul. Le pain est en plus : on mange rarement le houmous seul, et le pain qui sert à le saucer apporte souvent autant que le houmous lui-même.",
    },
    { type: "h2", text: "Un houmous plus léger sans changer le plat" },
    {
      type: "ul",
      items: [
        "Demandez l’huile d’olive à part, ou n’en mettez qu’un peu.",
        "Trempez aussi du concombre, de la carotte ou du poivron, pas seulement du pain.",
        "À la maison, une recette avec plus de pois chiches et de citron et moins de tahini se situe vers le bas de la fourchette.",
      ],
    },
    { type: "h2", text: "Comment noter le houmous" },
    {
      type: "p",
      text: "Notez le houmous au poids ou à la cuillère, choisissez la valeur la plus proche de sa préparation (le houmous de restaurant ou du commerce est en général plus riche que le fait maison), et notez le pain et l’huile à part. Pour un autre grand classique de la street-food orientale, voyez aussi les <shawarmacal>calories du shawarma</shawarmacal>.",
    },
    dishSources("hummus"),
  ],
  cta: {
    heading: "Comptez le houmous et le pain",
    body: "MyNutriRise enregistre vos mezzés par photo, code-barres ou recherche, et vous laisse ajuster la portion exacte avant d’enregistrer.",
  },
});
