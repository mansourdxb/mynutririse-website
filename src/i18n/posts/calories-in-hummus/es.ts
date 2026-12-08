import type { Facts } from "@/data/facts";
import { portionKcal } from "@/data/dishNutrition";
import type { PostContent } from "../types";
import { DISH_LABELS, dishSources, dishTable } from "../dishTable";

// Figures from src/data/dishNutrition.ts. Serving weights: USDA (1 tbsp = 15 g,
// 60 g "quantity not specified"), Lebanese report (100 g = 6 tbsp).
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Calorías del hummus: por cucharada, por 100 g y por plato",
  metaTitle: "Calorías del hummus: por cucharada y 100 g",
  description:
    "¿Cuántas calorías tiene el hummus? Datos de Líbano, Arabia Saudí, EE. UU. y Reino Unido, por qué uno puede tener el doble que otro y cómo registrarlo bien.",
  breadcrumb: "Calorías del hummus",
  readTime: "5 min de lectura",
  blocks: [
    {
      type: "p",
      text: "El hummus bi tahini lleva garbanzos, tahini, limón y ajo, y a menudo se termina con un chorrito de aceite de oliva. Es una buena fuente de fibra y de proteína vegetal, pero sus calorías varían más de lo que la mayoría imagina, porque la cantidad de tahini y de aceite cambia de una cocina a otra.",
    },
    { type: "h2", text: "Calorías del hummus por 100 g" },
    dishTable("hummus", {
      ...DISH_LABELS.es,
      items: {
        lebanon: "Hummus bi tahini, Líbano",
        usdaHome: "Hummus, receta casera",
        usdaCommercial: "Hummus comprado (de supermercado)",
        riyadh: "Hummus de restaurantes de Riad",
        uk: "Hummus, Reino Unido",
      },
    }),
    {
      type: "p",
      text: "El rango va de unas 150 a 300 kcal por 100 g, y la grasa explica casi toda la diferencia: 5 g de grasa por 100 g en la muestra libanesa, unos 18 g en el hummus comprado y en el de Riad, y 27 g en el producto británico. La receta casera del USDA es sobre todo garbanzo, con un 5 % de tahini y un 5 % de aceite de oliva. El valor tan bajo de grasa de la muestra libanesa es poco habitual frente a los demás, así que tómalo como el extremo más ligero del rango.",
    },
    { type: "h2", text: "Calorías por cucharada y por plato" },
    {
      type: "table",
      head: ["Cantidad", "Receta casera (177 kcal/100 g)", "Comprado (237 kcal/100 g)", "Restaurantes de Riad (258 kcal/100 g)"],
      rows: [
        ["1 cucharada (15 g)", `${portionKcal(177, 15)} kcal`, `${portionKcal(237, 15)} kcal`, `${portionKcal(258, 15)} kcal`],
        ["Ración pequeña (60 g)", `${portionKcal(177, 60)} kcal`, `${portionKcal(237, 60)} kcal`, `${portionKcal(258, 60)} kcal`],
        ["Plato (150 g)", `${portionKcal(177, 150)} kcal`, `${portionKcal(237, 150)} kcal`, `${portionKcal(258, 150)} kcal`],
      ],
    },
    {
      type: "p",
      text: "Los pesos de la cucharada y de la ración pequeña son los del USDA; el plato de 150 g es nuestro ejemplo de cálculo. El pan va aparte: el hummus casi nunca se come solo, y el pan con el que lo untas suele sumar tanto como el propio hummus.",
    },
    { type: "h2", text: "Un hummus más ligero sin cambiar el plato" },
    {
      type: "ul",
      items: [
        "Pide el aceite de oliva aparte, o usa solo un poco.",
        "Úntalo con pepino, zanahoria o pimiento además de con pan.",
        "En casa, una receta con más garbanzos y limón y menos tahini queda cerca del extremo bajo del rango.",
      ],
    },
    { type: "h2", text: "Cómo registrar el hummus" },
    {
      type: "p",
      text: "Registra el hummus por peso o por cucharadas, elige el valor más parecido a cómo se preparó (el hummus de restaurante y el comprado suelen ser más calóricos que el casero) y apunta el pan y el aceite por separado. Si lo acompañas de un shawarma, consulta también <shawarmacal>las calorías del shawarma</shawarmacal>.",
    },
    dishSources("hummus"),
  ],
  cta: {
    heading: "Cuenta el hummus y también el pan",
    body: "MyNutriRise registra tus entrantes con una foto, el código de barras o el buscador, y te deja ajustar la ración exacta antes de guardar.",
  },
});
