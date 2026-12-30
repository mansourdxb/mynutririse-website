import type { Facts } from "@/data/facts";
import { portionKcal } from "@/data/dishNutrition";
import type { PostContent } from "../types";
import { DISH_LABELS, dishSources, dishTable } from "../dishTable";

// Only the FILLING has been lab-analysed (Lebanon). No analysed Gulf sandwich,
// wrap or plate exists; the sandwich rows are labelled proxies. No figure for
// garlic sauce is given because none was found.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Calories in shawarma: chicken and meat, filling and sandwich",
  metaTitle: "Shawarma Calories: Chicken, Meat and Sandwich",
  description:
    "Calories in chicken and meat shawarma from lab-analysed filling values, what the bread, sauce and fries add, and how to log a sandwich or plate.",
  breadcrumb: "Calories in shawarma",
  readTime: "5 min read",
  blocks: [
    {
      type: "p",
      text: "Shawarma is sold on every corner of the Gulf, as a sandwich, a wrap or a plate. The catch for anyone counting calories is that the meat is only part of the story: the bread, the garlic sauce and the fries can add as much again. Here is what has been measured, and what has not.",
    },
    { type: "h2", text: "Calories in shawarma filling per 100 g" },
    {
      type: "p",
      text: "The most direct measurements come from the Lebanese University's food composition work with the World Health Organization, which analysed shawarma filling without fries. For comparison, the table also shows two sandwich-type dishes from US and UK food tables; they are similar dishes, not Gulf shawarma.",
    },
    dishTable("shawarma", {
      ...DISH_LABELS.en,
      items: {
        chickenFilling: "Chicken shawarma, filling only",
        meatFilling: "Meat shawarma, filling only",
        gyroSandwich: "Gyro sandwich with pita and sauce",
        donerPitta: "Doner kebab in pitta with salad",
      },
    }),
    {
      type: "p",
      text: "The Lebanese study gives four tablespoons (54 g) of chicken shawarma filling as about 106 kcal, and 50 g of meat shawarma as about 90 kcal. Chicken shawarma filling is a good protein source, at about 30 g of protein per 100 g.",
    },
    { type: "h2", text: "What a sandwich or plate adds" },
    {
      type: "p",
      text: `No laboratory has published an analysis of a Gulf shawarma sandwich, so we cannot give you a measured number for one. The closest reference is the US gyro sandwich, listed at 200 g for one sandwich, which at 184 kcal per 100 g comes to about ${portionKcal(184, 200)} kcal. A shawarma sandwich is built the same way: meat, flatbread and sauce. The parts that change the total most are:`,
    },
    {
      type: "ul",
      items: [
        "<b>The amount of meat.</b> 100 g of chicken filling is about 200 kcal; a generous sandwich or a plate can hold much more.",
        "<b>Garlic sauce (toum) and tahini.</b> Toum is made mostly of oil, so a spoonful adds noticeably. We found no lab value for it, so log it as a separate item from your app's database.",
        "<b>Fries inside the wrap or on the plate.</b> Deep-frying raises the fat in potatoes from about 0.2% to as much as 14%, according to a 2023 paper in Heliyon.",
        "<b>The bread.</b> Saj, Arabic bread and a baked roll differ in size; log the one you had.",
      ],
    },
    { type: "h2", text: "Lighter ways to order" },
    {
      type: "ul",
      items: [
        "Choose chicken over meat if you want more protein for the calories.",
        "Ask for the sauce on the side and use part of it.",
        "Skip the fries in the wrap, or order a plate with salad instead of fries.",
        "One sandwich with a salad keeps the meal simple to log.",
      ],
    },
    { type: "h2", text: "How to log shawarma" },
    {
      type: "p",
      text: "Log the parts, not just the word shawarma: the filling by weight or by the tablespoon count above, the bread, the sauce and any fries. If you log from a photo, check the portion; the sauce inside a wrap is invisible to a camera. Our <aiaccuracy>article on AI calorie counter accuracy</aiaccuracy> explains why hidden fat is the main source of error, and our <gulfguide>Gulf and Arabic dishes guide</gulfguide> covers other street food.",
    },
    dishSources("shawarma", ["heliyonFrying"]),
  ],
  cta: {
    heading: "Log your shawarma part by part",
    body: "MyNutriRise shows each item it finds with its portion, and you can add the sauce or fries it missed before saving.",
  },
});
