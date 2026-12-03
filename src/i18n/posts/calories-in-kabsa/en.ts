import type { Facts } from "@/data/facts";
import { portionKcal } from "@/data/dishNutrition";
import type { PostContent } from "../types";
import { DISH_LABELS, dishSources, dishTable } from "../dishTable";

// Every figure comes from src/data/dishNutrition.ts (sourced, checked
// 2026-12-01) or is arithmetic on it that the text shows.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Calories in kabsa: chicken and lamb, per 100 g and per plate",
  metaTitle: "Calories in Kabsa: Chicken and Lamb, per Plate",
  description:
    "Calories in chicken and lamb kabsa from Saudi food composition tables and lab studies, with per-plate examples and why one kabsa differs from another.",
  breadcrumb: "Calories in kabsa",
  readTime: "6 min read",
  blocks: [
    {
      type: "p",
      text: "Kabsa is the everyday rice dish of Saudi Arabia and much of the Gulf: long-grain rice cooked in a spiced broth with chicken or lamb. Because every family makes it differently, there is no single calorie number. What we can give you is what laboratories and food tables have actually measured, and how to turn that into a sensible number for your own plate.",
    },
    { type: "h2", text: "Calories in kabsa per 100 g" },
    {
      type: "p",
      text: "These values are for the whole dish as served, rice and meat together. Lab-analysed values come from cooked kabsa that was measured; calculated values were worked out from a recipe's raw ingredients.",
    },
    dishTable("kabsa", {
      ...DISH_LABELS.en,
      items: {
        chickenSfct: "Chicken kabsa",
        lambSfct: "Lamb kabsa",
        meatAlFaris: "Meat kabsa, homemade",
        chickenBasaqr: "Chicken kabsa",
        meatBasaqr: "Meat kabsa",
      },
    }),
    {
      type: "p",
      text: "So a realistic range is roughly 110–190 kcal per 100 g. The Saudi Food and Drug Authority's tables, which analysed the cooked dish, sit at the top of that range; recipe calculations sit lower, partly because they work from raw weights and include more water.",
    },
    { type: "h2", text: "Calories in a plate of kabsa" },
    {
      type: "p",
      text: `Portion size matters more than which number you pick. As a worked example, using the SFDA chicken kabsa value of 187 kcal per 100 g: a 250 g plate is about ${portionKcal(187, 250)} kcal, a 350 g plate about ${portionKcal(187, 350)} kcal and a 500 g plate about ${portionKcal(187, 500)} kcal. With the lower homemade value of 137 kcal per 100 g, the same plates come to about ${portionKcal(137, 250)}, ${portionKcal(137, 350)} and ${portionKcal(137, 500)} kcal.`,
    },
    {
      type: "p",
      text: "For a sense of a family serving: the SFDA chicken kabsa recipe makes about 1,960 g of food for four adults, which works out at roughly 490 g and about 920 kcal each if shared equally. Its lamb version comes to about 640 g and 1,000 kcal each. These are our calculations from the table's recipe totals, not a recommended portion.",
    },
    { type: "h2", text: "Why one kabsa differs from another" },
    {
      type: "ul",
      items: [
        "<b>The fat in the pot.</b> The SFDA recipe renders 80 g of lamb tail fat; others use a little oil or ghee. Ghee has about 876 kcal per 100 g, so every 10 g stirred into the rice adds around 88 kcal.",
        "<b>The rice-to-meat ratio.</b> Plain cooked white rice is about 130 kcal per 100 g. A plate that is mostly rice behaves very differently from one with a large piece of meat.",
        "<b>Chicken skin.</b> Roasted chicken with its skin has about 239 kcal per 100 g against 190 kcal without it (USDA), so removing the skin trims a noticeable amount.",
        "<b>How wet the rice is.</b> The SFDA chicken kabsa is 58% water; a recipe calculation came out at about 75%. More water means fewer calories per 100 g, though not per pot.",
        "<b>Toppings.</b> Fried onions, nuts, raisins and a spoon of daqqous or yogurt on the side all add up.",
      ],
    },
    { type: "h2", text: "Protein, fat and carbs" },
    {
      type: "p",
      text: "Kabsa is mainly a carbohydrate dish: per 100 g the lab values show about 20–25 g of carbohydrate against 5–8 g of protein. If protein is your target, take a bigger share of the meat and a smaller share of the rice, and add a salad. Our <macro>macro calculator</macro> shows how much protein and carbohydrate fit your day.",
    },
    { type: "h2", text: "How to log kabsa accurately" },
    {
      type: "ol",
      items: [
        "Weigh your plate once or twice at home so you learn what 250 g or 400 g looks like.",
        "Log the rice and the meat by weight if you can, or log the whole plate by weight using one of the values above.",
        "Add anything visible on top, such as fried onions, nuts or a ghee drizzle.",
        "If you log from a photo, check the portion before you save. Mixed rice dishes are where photo estimates go furthest wrong, as our <aiaccuracy>article on AI calorie counter accuracy</aiaccuracy> explains.",
      ],
    },
    {
      type: "p",
      text: "For other dishes, see our <gulfguide>guide to calories in Gulf and Arabic dishes</gulfguide>.",
    },
    dishSources("kabsa", ["usdaRice", "usdaChickenSkin"]),
  ],
  cta: {
    heading: "Log kabsa the way your family makes it",
    body: "MyNutriRise lets you log Gulf dishes by photo, search or weight, and adjust the portion before you save.",
  },
});
