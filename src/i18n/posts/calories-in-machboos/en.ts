import type { Facts } from "@/data/facts";
import { portionKcal } from "@/data/dishNutrition";
import type { PostContent } from "../types";
import { DISH_LABELS, dishSources, dishTable } from "../dishTable";

// Figures from src/data/dishNutrition.ts (Habib et al. 2011, the only
// lab-analysed machboos found). No fish machboos value exists; the text says so.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Calories in machboos: chicken and meat, per 100 g and per plate",
  metaTitle: "Calories in Machboos: Chicken and Meat",
  description:
    "How many calories are in chicken and meat machboos, from a lab analysis of UAE restaurant dishes, with per-plate examples and what changes the number at home.",
  breadcrumb: "Calories in machboos",
  readTime: "5 min read",
  blocks: [
    {
      type: "p",
      text: "Machboos (also written majboos) is the spiced rice dish of the UAE, Bahrain, Kuwait and Qatar, cooked with chicken, meat or fish, dried lime and baharat. It is close to kabsa, but the evidence is thinner: only one study has measured it in a laboratory, and this page is honest about that.",
    },
    { type: "h2", text: "Calories in machboos per 100 g" },
    {
      type: "p",
      text: "Researchers in the UAE bought machboos from restaurants in different regions of the country, three samples per dish, and analysed the cooked food:",
    },
    dishTable("machboos", {
      ...DISH_LABELS.en,
      items: { chicken: "Chicken machboos", meat: "Meat machboos" },
    }),
    {
      type: "p",
      text: "That is about 145–150 kcal per 100 g, with most of the energy from rice. The samples were about 65% water. We found no lab-analysed value for fish machboos, so we do not give one.",
    },
    { type: "h2", text: "Calories in a plate of machboos" },
    {
      type: "p",
      text: `Using the chicken value of 144 kcal per 100 g: a 250 g plate is about ${portionKcal(144, 250)} kcal, a 350 g plate about ${portionKcal(144, 350)} kcal and a 500 g plate about ${portionKcal(144, 500)} kcal. These are worked examples, not standard portions; the study did not record a serving size.`,
    },
    { type: "h2", text: "Why your machboos may differ" },
    {
      type: "ul",
      items: [
        "<b>Restaurant versus home.</b> The values come from restaurant dishes. Home cooks may use more or less oil or ghee; every 10 g of ghee adds about 88 kcal to the pot.",
        "<b>Rice versus meat on your plate.</b> Plain cooked white rice is about 130 kcal per 100 g, so a rice-heavy plate stays close to the table, while extra meat changes the protein and fat.",
        "<b>Chicken skin and fat on the meat.</b> Roasted chicken with skin is about 239 kcal per 100 g against 190 kcal without it (USDA).",
        "<b>Daqqous, fried onions and nuts</b> served on top or alongside are extra.",
      ],
    },
    { type: "h2", text: "How to log machboos" },
    {
      type: "p",
      text: "Weigh your plate a few times to learn what a normal serving looks like, log it by weight using the values above, and add anything served on top. Photo estimates struggle most with mixed rice dishes, so check the portion before you save; our <aiaccuracy>article on AI calorie counter accuracy</aiaccuracy> explains why. For the Saudi cousin of this dish, see <kabsacal>calories in kabsa</kabsacal>, and for more dishes our <gulfguide>Gulf and Arabic dishes guide</gulfguide>.",
    },
    dishSources("machboos", ["usdaRice", "usdaChickenSkin"]),
  ],
  cta: {
    heading: "Log machboos in seconds",
    body: "MyNutriRise logs Gulf dishes by photo, search or weight, and lets you adjust the portion before you save.",
  },
});
