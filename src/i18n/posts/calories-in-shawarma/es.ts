import type { Facts } from "@/data/facts";
import { portionKcal } from "@/data/dishNutrition";
import type { PostContent } from "../types";
import { DISH_LABELS, dishSources, dishTable } from "../dishTable";

// Only the FILLING has been lab-analysed (Lebanon). No analysed Gulf sandwich,
// wrap or plate exists; the sandwich rows are labelled proxies. No figure for
// garlic sauce is given because none was found.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Calorías del shawarma de pollo y de carne: relleno, bocadillo y al plato",
  metaTitle: "Calorías del shawarma de pollo y de carne",
  description:
    "Calorías del shawarma de pollo y de carne según análisis de laboratorio del relleno, lo que suman el pan, la salsa y las patatas fritas, y cómo registrarlo.",
  breadcrumb: "Calorías del shawarma",
  readTime: "5 min de lectura",
  blocks: [
    {
      type: "p",
      text: "En los países del Golfo hay shawarma en cada esquina, en bocadillo, en wrap o al plato. El problema para quien cuenta calorías es que la carne es solo una parte de la historia: el pan, la salsa de ajo y las patatas fritas pueden sumar otro tanto. Esto es lo que se ha medido y lo que no.",
    },
    { type: "h2", text: "Calorías del relleno de shawarma por 100 g" },
    {
      type: "p",
      text: "Las mediciones más directas proceden del trabajo sobre composición de alimentos de la Universidad Libanesa con la Organización Mundial de la Salud, que analizó el relleno de shawarma sin patatas fritas. Para comparar, la tabla muestra también dos platos tipo bocadillo de las tablas de alimentos de EE. UU. y del Reino Unido; son platos parecidos, no shawarma del Golfo.",
    },
    dishTable("shawarma", {
      ...DISH_LABELS.es,
      items: {
        chickenFilling: "Shawarma de pollo, solo relleno",
        meatFilling: "Shawarma de carne, solo relleno",
        gyroSandwich: "Bocadillo de gyros con pan pita y salsa",
        donerPitta: "Döner kebab en pan pita con ensalada",
      },
    }),
    {
      type: "p",
      text: "El estudio libanés indica que cuatro cucharadas (54 g) de relleno de shawarma de pollo aportan unas 106 kcal, y 50 g de shawarma de carne, unas 90 kcal. El relleno de shawarma de pollo es una buena fuente de proteína, con unos 30 g por 100 g.",
    },
    { type: "h2", text: "Lo que suma el bocadillo o el plato" },
    {
      type: "p",
      text: `Ningún laboratorio ha publicado un análisis de un bocadillo de shawarma del Golfo, así que no podemos darte una cifra medida. La referencia más cercana es el bocadillo de gyros estadounidense, que figura con 200 g por unidad y, a 184 kcal por 100 g, sale por unas ${portionKcal(184, 200)} kcal. Un shawarma se monta igual: carne, pan plano y salsa. Lo que más cambia el total es:`,
    },
    {
      type: "ul",
      items: [
        "<b>La cantidad de carne.</b> 100 g de relleno de pollo son unas 200 kcal; un bocadillo generoso o un plato pueden llevar bastante más.",
        "<b>La salsa de ajo (toum) y el tahini.</b> El toum es sobre todo aceite, así que una cucharada se nota. No encontramos ningún valor de laboratorio para ella, así que regístrala como un alimento aparte con la base de datos de tu app.",
        "<b>Las patatas (papas) fritas dentro del wrap o en el plato.</b> Freírlas en abundante aceite eleva la grasa de la patata de alrededor del 0,2 % hasta un 14 %, según un artículo de 2023 en Heliyon.",
        "<b>El pan.</b> El saj, el pan árabe y un panecillo horneado no tienen el mismo tamaño; registra el que hayas comido.",
      ],
    },
    { type: "h2", text: "Cómo pedirlo más ligero" },
    {
      type: "ul",
      items: [
        "Elige pollo en lugar de carne si quieres más proteína por las mismas calorías.",
        "Pide la salsa aparte y usa solo una parte.",
        "Quita las patatas fritas del wrap, o pide el plato con ensalada en lugar de patatas.",
        "Un bocadillo con una ensalada hace que la comida sea fácil de registrar.",
      ],
    },
    { type: "h2", text: "Cómo registrar el shawarma" },
    {
      type: "p",
      text: "Registra las partes, no solo la palabra shawarma: el relleno por peso o por el número de cucharadas de arriba, el pan, la salsa y las patatas fritas si las hay. Si lo registras con una foto, revisa la ración: la cámara no ve la salsa que va dentro del wrap, y esa grasa oculta es la principal fuente de error. Si lo acompañas de hummus, mira también <hummuscal>las calorías del hummus</hummuscal>.",
    },
    dishSources("shawarma", ["heliyonFrying"]),
  ],
  cta: {
    heading: "Registra tu shawarma parte por parte",
    body: "MyNutriRise te muestra cada alimento que detecta con su ración, y puedes añadir la salsa o las patatas que se le hayan escapado antes de guardar.",
  },
});
