/**
 * Sourced nutrition values for the dish-calorie articles. Every number here was
 * read in the cited source (checked 2026-12-01). Per 100 g of the dish as
 * described by the source. Do NOT add a value that has no source; if a dish has
 * no reliable figure, leave it out and say so in the article.
 *
 * Basis: "analysed" = laboratory analysis of the cooked dish; "calculated" =
 * computed from a recipe (raw ingredient weights) with nutrition software or a
 * food database; "proxy" = a similar dish from another country's table, shown
 * only for comparison.
 */
export type Basis = "analysed" | "calculated" | "proxy";

export type SourceRef = { label: string; url: string };

export const SOURCES = {
  sfct: {
    label: "Saudi Food and Drug Authority (SFDA). Saudi Food Composition Tables (SFCT), 2026 edition.",
    url: "https://www.sfda.gov.sa/sites/default/files/2026-04/SFCT-E.pdf",
  },
  alFaris: {
    label: "Al-Faris NA. Nutritional evaluation of selected traditional foods commonly consumed in Saudi Arabia. Journal of Food and Nutrition Research, 2017;5(3):168–175.",
    url: "https://pubs.sciepub.com/jfnr/5/3/5/",
  },
  basaqr: {
    label: "Basaqr R et al. Frontiers in Nutrition, 2025;12 (carbohydrate content of traditional Saudi dishes, calculated with ESHA software).",
    url: "https://www.frontiersin.org/articles/10.3389/fnut.2025.1658078/full",
  },
  habib: {
    label: "Habib HM, Ali HI, Ibrahim WH, Afifi HS. Nutritional value of 10 traditional dishes of the United Arab Emirates. Ecology of Food and Nutrition, 2011;50(6):526–538.",
    url: "https://doi.org/10.1080/03670244.2011.620880",
  },
  lebanon: {
    label: "Lebanese University with WHO EMRO. Lebanon Food Composition Data: Traditional Dishes, Arabic Sweets and Market Foods, 2021.",
    url: "https://ul.edu.lb/files/ann/20210422-LU-RePa-Report.pdf",
  },
  usdaHummusHome: {
    label: "USDA FoodData Central, SR Legacy 172454: Hummus, home prepared.",
    url: "https://fdc.nal.usda.gov/food-details/172454",
  },
  usdaHummusCommercial: {
    label: "USDA FoodData Central, SR Legacy 174289: Hummus, commercial.",
    url: "https://fdc.nal.usda.gov/food-details/174289",
  },
  usdaGyro: {
    label: "USDA FoodData Central, FNDDS 2706962: Gyro sandwich.",
    url: "https://fdc.nal.usda.gov/food-details/2706962",
  },
  cofid: {
    label: "UK Composition of Foods Integrated Dataset (CoFID), 2021.",
    url: "https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid",
  },
  usdaRice: {
    label: "USDA FoodData Central, SR Legacy 168878: Rice, white, cooked; and 173412: Butter oil, anhydrous (ghee).",
    url: "https://fdc.nal.usda.gov/food-details/168878",
  },
  usdaChickenSkin: {
    label: "USDA FoodData Central, SR Legacy 171450 (chicken meat and skin, roasted) and 171054 (meat only, roasted).",
    url: "https://fdc.nal.usda.gov/food-details/171450",
  },
  heliyonFrying: {
    label: "Mahmud N et al. Heliyon, 2023 (fat uptake during deep-fat frying).",
    url: "https://doi.org/10.1016/j.heliyon.2023.e21500",
  },
} as const satisfies Record<string, SourceRef>;

export type SourceKey = keyof typeof SOURCES;

/** One sourced row: values per 100 g. `item` is a key into each article's own labels. */
export type DishRow = {
  item: string;
  source: SourceKey;
  basis: Basis;
  kcal: number;
  protein: number;
  fat: number;
  carbs: number;
};

export const DISH_ROWS = {
  kabsa: [
    { item: "chickenSfct", source: "sfct", basis: "analysed", kcal: 187, protein: 8.4, fat: 5.6, carbs: 25.0 },
    { item: "lambSfct", source: "sfct", basis: "analysed", kcal: 158, protein: 4.7, fat: 6.1, carbs: 20.0 },
    { item: "meatAlFaris", source: "alFaris", basis: "analysed", kcal: 137, protein: 5.5, fat: 1.9, carbs: 24.5 },
    { item: "chickenBasaqr", source: "basaqr", basis: "calculated", kcal: 108, protein: 5.1, fat: 3.3, carbs: 14.6 },
    { item: "meatBasaqr", source: "basaqr", basis: "calculated", kcal: 137, protein: 7.3, fat: 5.0, carbs: 15.6 },
  ],
  machboos: [
    { item: "chicken", source: "habib", basis: "analysed", kcal: 144, protein: 6.1, fat: 2.6, carbs: 23.9 },
    { item: "meat", source: "habib", basis: "analysed", kcal: 149, protein: 6.7, fat: 2.3, carbs: 25.3 },
  ],
  shawarma: [
    { item: "chickenFilling", source: "lebanon", basis: "analysed", kcal: 197, protein: 29.7, fat: 8.2, carbs: 1.1 },
    { item: "meatFilling", source: "lebanon", basis: "analysed", kcal: 179, protein: 17.5, fat: 11.0, carbs: 2.6 },
    { item: "gyroSandwich", source: "usdaGyro", basis: "proxy", kcal: 184, protein: 11.2, fat: 6.8, carbs: 18.8 },
    { item: "donerPitta", source: "cofid", basis: "proxy", kcal: 248, protein: 14.1, fat: 16.0, carbs: 12.5 },
  ],
  hummus: [
    { item: "lebanon", source: "lebanon", basis: "analysed", kcal: 146, protein: 7.5, fat: 5.2, carbs: 17.2 },
    { item: "usdaHome", source: "usdaHummusHome", basis: "calculated", kcal: 177, protein: 4.9, fat: 8.6, carbs: 20.1 },
    { item: "usdaCommercial", source: "usdaHummusCommercial", basis: "analysed", kcal: 237, protein: 7.8, fat: 17.8, carbs: 15.0 },
    { item: "riyadh", source: "alFaris", basis: "analysed", kcal: 258, protein: 8.4, fat: 17.8, carbs: 15.9 },
    { item: "uk", source: "cofid", basis: "analysed", kcal: 307, protein: 6.8, fat: 26.7, carbs: 10.5 },
  ],
  kunafa: [
    { item: "cheeseSfct", source: "sfct", basis: "analysed", kcal: 414, protein: 5.5, fat: 21.6, carbs: 49.7 },
    { item: "creamSfct", source: "sfct", basis: "analysed", kcal: 417, protein: 3.2, fat: 25.2, carbs: 44.0 },
    { item: "cheeseLebanon", source: "lebanon", basis: "analysed", kcal: 279, protein: 6.1, fat: 13.2, carbs: 40.4 },
    { item: "kashtaLebanon", source: "lebanon", basis: "analysed", kcal: 262, protein: 8.1, fat: 8.7, carbs: 42.2 },
  ],
} as const satisfies Record<string, readonly DishRow[]>;

export type DishKey = keyof typeof DISH_ROWS;

/** kcal for a portion, rounded to the nearest 5, from a per-100 g value. */
export function portionKcal(kcalPer100: number, grams: number): number {
  return Math.round((kcalPer100 * grams) / 100 / 5) * 5;
}
