import type { Facts } from "@/data/facts";
import { portionKcal } from "@/data/dishNutrition";
import type { PostContent } from "../types";
import { DISH_LABELS, dishSources, dishTable } from "../dishTable";

// Figures from src/data/dishNutrition.ts. Serving weights: USDA (1 tbsp = 15 g,
// 60 g "quantity not specified"), Lebanese report (100 g = 6 tbsp).
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Calories in hummus: per spoon, per 100 g and per plate",
  metaTitle: "Calories in Hummus: per Spoon, 100 g and Plate",
  description:
    "How many calories are in hummus, from Lebanese, Saudi, US and UK food data, why one hummus can have twice the calories of another, and how to log it properly.",
  breadcrumb: "Calories in hummus",
  readTime: "5 min read",
  blocks: [
    {
      type: "p",
      text: "Hummus bi tahini is chickpeas, tahini, lemon and garlic, often finished with olive oil. It is a good source of fibre and plant protein, but its calories vary more than most people expect, because the amount of tahini and oil changes from one kitchen to the next.",
    },
    { type: "h2", text: "Calories in hummus per 100 g" },
    dishTable("hummus", {
      ...DISH_LABELS.en,
      items: {
        lebanon: "Hummus bi tahini, Lebanon",
        usdaHome: "Hummus, home recipe",
        usdaCommercial: "Hummus, shop-bought",
        riyadh: "Hummus from Riyadh outlets",
        uk: "Houmous, UK",
      },
    }),
    {
      type: "p",
      text: "The range runs from about 150 to 300 kcal per 100 g, and fat explains almost all of it: 5 g of fat per 100 g in the Lebanese sample, around 18 g in shop-bought and Riyadh hummus, and 27 g in the UK product. The USDA home recipe is mostly chickpeas, with 5% tahini and 5% olive oil. The low fat value in the Lebanese sample is unusual next to the others, so treat it as the lean end of the range.",
    },
    { type: "h2", text: "Calories per spoon and per plate" },
    {
      type: "table",
      head: ["Amount", "Home recipe (177 kcal/100 g)", "Shop-bought (237 kcal/100 g)", "Riyadh outlets (258 kcal/100 g)"],
      rows: [
        ["1 tablespoon (15 g)", `${portionKcal(177, 15)} kcal`, `${portionKcal(237, 15)} kcal`, `${portionKcal(258, 15)} kcal`],
        ["Small serving (60 g)", `${portionKcal(177, 60)} kcal`, `${portionKcal(237, 60)} kcal`, `${portionKcal(258, 60)} kcal`],
        ["Plate (150 g)", `${portionKcal(177, 150)} kcal`, `${portionKcal(237, 150)} kcal`, `${portionKcal(258, 150)} kcal`],
      ],
    },
    {
      type: "p",
      text: "Spoon and small-serving weights are USDA's; the 150 g plate is our worked example. Bread is extra: hummus is rarely eaten on its own, and the bread you scoop it with often adds as much as the hummus.",
    },
    { type: "h2", text: "Lighter hummus without changing the dish" },
    {
      type: "ul",
      items: [
        "Ask for the olive oil on the side, or use a little of it.",
        "Scoop with cucumber, carrot or peppers as well as bread.",
        "At home, a recipe with more chickpeas and lemon and less tahini lands near the lower end of the range.",
      ],
    },
    { type: "h2", text: "How to log hummus" },
    {
      type: "p",
      text: "Log hummus by weight or by the spoon, pick the value closest to how it was made (restaurant and shop hummus are usually richer than homemade), and log the bread and oil separately. For more mezze and Gulf dishes, see our <gulfguide>Gulf and Arabic dishes guide</gulfguide>.",
    },
    dishSources("hummus"),
  ],
  cta: {
    heading: "Count the hummus and the bread",
    body: "MyNutriRise logs mezze by photo, barcode or search, and lets you set the exact portion before you save.",
  },
});
