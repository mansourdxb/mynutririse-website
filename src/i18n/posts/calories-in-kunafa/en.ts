import type { Facts } from "@/data/facts";
import { portionKcal } from "@/data/dishNutrition";
import type { PostContent } from "../types";
import { DISH_LABELS, dishSources, dishTable } from "../dishTable";

// Figures from src/data/dishNutrition.ts. No nabulsi-specific value exists.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Calories in kunafa: cheese and cream, per 100 g and per slice",
  metaTitle: "Calories in Kunafa: Cheese and Cream",
  description:
    "Calories in cheese and cream kunafa from Saudi food composition tables and Lebanese lab data, per slice and per 100 g, and why the range is so wide.",
  breadcrumb: "Calories in kunafa",
  readTime: "5 min read",
  blocks: [
    {
      type: "p",
      text: "Kunafa is shredded pastry or semolina dough baked with ghee, filled with cheese or cream (ashta) and soaked in sugar syrup. It is the centrepiece of many Ramadan and Eid tables, and it is one of the most calorie-dense dishes in Arabic cooking, which makes the portion worth knowing.",
    },
    { type: "h2", text: "Calories in kunafa per 100 g" },
    dishTable("kunafa", {
      ...DISH_LABELS.en,
      items: {
        cheeseSfct: "Cheese kunafa",
        creamSfct: "Cream kunafa",
        cheeseLebanon: "Cheese kunafa, pastry shops",
        kashtaLebanon: "Kunafa with ashta in kaak bread",
      },
    }),
    {
      type: "p",
      text: "The Saudi values are about 415 kcal per 100 g and the Lebanese pastry-shop values about 260–280 kcal. The difference is mostly water and fat: the Saudi sample was 22% water against 43% in the Lebanese one, and the SFDA cheese kunafa recipe uses 270 g of ghee for 500 g of dough. The Saudi versions also carry about 19 g of sugars per 100 g.",
    },
    { type: "h2", text: "Calories in a slice of kunafa" },
    {
      type: "table",
      head: ["Portion", "Lebanese shop value (279 kcal/100 g)", "SFDA value (414 kcal/100 g)"],
      rows: [
        ["Small piece (37 g)", `${portionKcal(279, 37)} kcal`, `${portionKcal(414, 37)} kcal`],
        ["Slice (100 g)", `${portionKcal(279, 100)} kcal`, `${portionKcal(414, 100)} kcal`],
        ["Large slice (150 g)", `${portionKcal(279, 150)} kcal`, `${portionKcal(414, 150)} kcal`],
      ],
    },
    {
      type: "p",
      text: "The 37 g piece is the serving the Lebanese report uses; the 100 g and 150 g slices are our worked examples. For scale, the SFDA cheese kunafa recipe serves six and comes to roughly 220 g and 910 kcal per person if shared equally, which is our calculation from the table's recipe total.",
    },
    { type: "h2", text: "Enjoying kunafa without losing track" },
    {
      type: "ul",
      items: [
        "Take a small piece and eat it slowly, rather than a large slice.",
        "Ask for less syrup, or skip the extra syrup poured at the table.",
        "Have it as part of a meal you have planned for, rather than on top of a full iftar every night.",
        "Log it straight away; sweets are the item people most often forget.",
      ],
    },
    { type: "h2", text: "How to log kunafa" },
    {
      type: "p",
      text: "Pick the value closest to what you ate: a dense, syrup-soaked tray piece is nearer the SFDA figure, a lighter pastry-shop piece nearer the Lebanese one. Then log it by weight or by the slice sizes above. For other sweets such as luqaimat and qatayef, see our <gulfguide>Gulf and Arabic dishes guide</gulfguide>, and for the rest of Ramadan our <ramadannutrition>Ramadan nutrition guide</ramadannutrition>.",
    },
    dishSources("kunafa"),
  ],
  cta: {
    heading: "Make room for kunafa",
    body: "MyNutriRise shows how a sweet fits your day, so you can plan for it instead of guessing.",
  },
});
