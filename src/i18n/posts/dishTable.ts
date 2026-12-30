import type { Block } from "@/components/content/ContentBlocks";
import { DISH_ROWS, SOURCES, type Basis, type DishKey, type SourceKey } from "@/data/dishNutrition";

/**
 * Builds the per-100 g table for a dish-calorie post from the sourced rows in
 * src/data/dishNutrition.ts, so the article text can never carry a number the
 * data file does not. `items` labels each row; `basis` and `source` labels are
 * per language.
 */
export function dishTable(
  dish: DishKey,
  t: {
    head: readonly [string, string, string, string, string];
    items: Record<string, string>;
    basis: Record<Basis, string>;
    source: Partial<Record<SourceKey, string>>;
    kcal: string;
    g: string;
  },
): Block {
  return {
    type: "table",
    head: t.head,
    rows: DISH_ROWS[dish].map((r) => [
      `${t.items[r.item]} (${t.source[r.source]}, ${t.basis[r.basis]})`,
      `${r.kcal} ${t.kcal}`,
      `${r.protein} ${t.g}`,
      `${r.fat} ${t.g}`,
      `${r.carbs} ${t.g}`,
    ]),
  };
}

/** The sources block for a post: the dish's own sources first, then extras. */
export function dishSources(dish: DishKey, extra: readonly SourceKey[] = []): Block {
  const keys = [...new Set<SourceKey>([...DISH_ROWS[dish].map((r) => r.source), ...extra])];
  return { type: "sources", sources: keys.map((k) => SOURCES[k]) };
}

export const DISH_LABELS = {
  en: {
    head: ["Version (source, method)", "Calories", "Protein", "Fat", "Carbs"],
    basis: { analysed: "lab-analysed", calculated: "calculated from a recipe", proxy: "similar dish, for comparison" },
    source: {
      sfct: "SFDA Saudi tables",
      alFaris: "Riyadh study",
      basaqr: "Saudi recipe study",
      habib: "UAE study",
      lebanon: "Lebanese University/WHO",
      usdaHummusHome: "USDA",
      usdaHummusCommercial: "USDA",
      usdaGyro: "USDA",
      cofid: "UK tables",
    },
    kcal: "kcal",
    g: "g",
  },
  ar: {
    head: ["النسخة (المصدر، الطريقة)", "السعرات", "البروتين", "الدهون", "الكربوهيدرات"],
    basis: { analysed: "تحليل مخبري", calculated: "محسوبة من وصفة", proxy: "طبق مشابه للمقارنة" },
    source: {
      sfct: "جداول هيئة الغذاء والدواء السعودية",
      alFaris: "دراسة من الرياض",
      basaqr: "دراسة وصفات سعودية",
      habib: "دراسة إماراتية",
      lebanon: "الجامعة اللبنانية/منظمة الصحة العالمية",
      usdaHummusHome: "وزارة الزراعة الأمريكية",
      usdaHummusCommercial: "وزارة الزراعة الأمريكية",
      usdaGyro: "وزارة الزراعة الأمريكية",
      cofid: "الجداول البريطانية",
    },
    kcal: "سعرة",
    g: "غ",
  },
  de: {
    head: ["Variante (Quelle, Methode)", "Kalorien", "Eiweiß", "Fett", "Kohlenhydrate"],
    basis: { analysed: "im Labor analysiert", calculated: "aus einem Rezept berechnet", proxy: "ähnliches Gericht, zum Vergleich" },
    source: {
      sfct: "Saudische SFDA-Tabellen",
      alFaris: "Studie aus Riad",
      basaqr: "Saudische Rezeptstudie",
      habib: "Studie aus den VAE",
      lebanon: "Libanesische Universität/WHO",
      usdaHummusHome: "USDA",
      usdaHummusCommercial: "USDA",
      usdaGyro: "USDA",
      cofid: "Britische Tabellen",
    },
    kcal: "kcal",
    g: "g",
  },
  es: {
    head: ["Versión (fuente, método)", "Calorías", "Proteína", "Grasa", "Carbohidratos"],
    basis: { analysed: "analizado en laboratorio", calculated: "calculado a partir de una receta", proxy: "plato similar, para comparar" },
    source: {
      sfct: "tablas de la SFDA saudí",
      alFaris: "estudio de Riad",
      basaqr: "estudio de recetas saudíes",
      habib: "estudio de los EAU",
      lebanon: "Universidad Libanesa/OMS",
      usdaHummusHome: "USDA",
      usdaHummusCommercial: "USDA",
      usdaGyro: "USDA",
      cofid: "tablas británicas",
    },
    kcal: "kcal",
    g: "g",
  },
  fr: {
    head: ["Version (source, méthode)", "Calories", "Protéines", "Lipides", "Glucides"],
    basis: { analysed: "analysé en laboratoire", calculated: "calculé à partir d’une recette", proxy: "plat similaire, pour comparaison" },
    source: {
      sfct: "tables de la SFDA saoudienne",
      alFaris: "étude de Riyad",
      basaqr: "étude de recettes saoudiennes",
      habib: "étude émiratie",
      lebanon: "Université libanaise/OMS",
      usdaHummusHome: "USDA",
      usdaHummusCommercial: "USDA",
      usdaGyro: "USDA",
      cofid: "tables britanniques",
    },
    kcal: "kcal",
    g: "g",
  },
  ru: {
    head: ["Вариант (источник, метод)", "Калории", "Белки", "Жиры", "Углеводы"],
    basis: { analysed: "лабораторный анализ", calculated: "рассчитано по рецепту", proxy: "похожее блюдо, для сравнения" },
    source: {
      sfct: "таблицы SFDA (Саудовская Аравия)",
      alFaris: "исследование из Эр-Рияда",
      basaqr: "исследование саудовских рецептов",
      habib: "исследование из ОАЭ",
      lebanon: "Ливанский университет/ВОЗ",
      usdaHummusHome: "USDA",
      usdaHummusCommercial: "USDA",
      usdaGyro: "USDA",
      cofid: "британские таблицы",
    },
    kcal: "ккал",
    g: "г",
  },
} as const;
