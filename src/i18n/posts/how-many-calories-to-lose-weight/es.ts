import type { Facts } from "@/data/facts";
import type { PostContent } from "../types";

// Blocks render through src/components/content/ContentBlocks.tsx; link tags
// such as <deficit>…</deficit> are listed in LINK_TAGS there.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "¿Cuántas calorías debo comer al día para bajar de peso?",
  metaTitle: "¿Cuántas calorías comer para bajar de peso?",
  description:
    "Calcula cuántas calorías comer para bajar de peso: estima tu mantenimiento, fija un déficit calórico seguro, mira ejemplos y entiende por qué se frena.",
  breadcrumb: "Calorías para bajar de peso",
  readTime: "8 min de lectura",
  blocks: [
    {
      type: "p",
      text: "<b>Respuesta corta:</b> empieza comiendo unas 500 kcal al día menos que tus calorías de mantenimiento, es decir, la cantidad que mantiene tu peso estable. Para la mayoría de la gente eso supone perder alrededor de 0,5 kg por semana al principio. No bajes nunca de 1.200 kcal al día si eres mujer ni de 1.500 kcal al día si eres hombre sin supervisión médica. El resto de esta guía te enseña a calcular tu propia cifra para adelgazar, por qué cambia con el tiempo y cómo ajustarla.",
    },
    { type: "h2", text: "Paso 1: estima tus calorías de mantenimiento" },
    {
      type: "p",
      text: "Tus calorías de mantenimiento, también llamadas gasto energético total diario (TDEE, por sus siglas en inglés), son la energía que quemas en un día normal. Tienen dos partes principales: la energía que tu cuerpo usa en reposo (la tasa metabólica basal, o TMB) y todo lo que haces además de eso, desde caminar y trabajar hasta entrenar.",
    },
    {
      type: "p",
      text: "La fórmula más utilizada para calcular la TMB es la <b>ecuación de Mifflin–St Jeor</b>. Una revisión sistemática que comparó las ecuaciones más comunes concluyó que es la más fiable en adultos sanos: se quedó a menos de un 10 % del valor medido en más personas que las alternativas.",
    },
    {
      type: "formula",
      items: [
        "Hombres: TMB = 10 × peso (kg) + 6,25 × altura (cm) − 5 × edad + 5",
        "Mujeres: TMB = 10 × peso (kg) + 6,25 × altura (cm) − 5 × edad − 161",
        "Mantenimiento = TMB × factor de actividad (de 1,2 sedentario a 1,9 muy activo)",
      ],
    },
    {
      type: "p",
      text: "No hace falta que lo calcules a mano: la <tdee>calculadora de TDEE</tdee> te muestra tu mantenimiento para cada nivel de actividad, y la <calorie>calculadora de calorías</calorie> te sugiere además objetivos para perder, mantener y ganar peso. Para saber cuánto gastas al caminar o entrenar, usa la <burned>calculadora de calorías quemadas</burned>.",
    },
    { type: "h2", text: "Paso 2: elige tu déficit calórico" },
    {
      type: "p",
      text: "Para perder peso necesitas comer menos energía de la que quemas: eso es el déficit calórico. Un déficit de unas <b>500 kcal al día</b> es un buen punto de partida. Es lo bastante grande como para ver avances en pocas semanas y lo bastante pequeño como para que el hambre, la energía y el entrenamiento sigan siendo llevaderos. El NHS, el servicio público de salud británico, recomienda procurar perder unos 0,5–1 kg por semana; un déficit mayor puede acercarte a 1 kg por semana si tienes más peso que perder, pero cuesta más mantenerlo.",
    },
    {
      type: "table",
      head: ["Déficit diario", "Pérdida semanal aprox. al principio", "Ideal para"],
      rows: [
        ["250 kcal", "unos 0,25 kg", "Personas delgadas, ritmo lento y constante, proteger el entrenamiento"],
        ["500 kcal", "unos 0,5 kg", "La mayoría de la gente"],
        ["750 kcal", "unos 0,7 kg", "Personas con más peso que perder, fases cortas"],
      ],
    },
    {
      type: "p",
      text: "Estas cifras semanales se basan en la regla práctica habitual de que 1 kg de peso corporal equivale a unas 7.700 kcal. Es una estimación inicial útil, pero, como explican las secciones siguientes, la pérdida de peso real se ralentiza con el tiempo.",
    },
    { type: "h2", text: "Paso 3: respeta el mínimo" },
    {
      type: "p",
      text: "Digan lo que digan las cuentas, no planees comer menos de <b>1.200 kcal al día si eres mujer ni menos de 1.500 kcal al día si eres hombre</b> sin supervisión médica. Por debajo de estos niveles es muy difícil obtener suficientes proteínas, vitaminas y minerales, el hambre cuesta mucho de controlar y te arriesgas a perder más músculo. Si tu cálculo queda por debajo del mínimo, come en el mínimo y acepta un ritmo más lento, o aumenta tu actividad diaria.",
    },
    { type: "h2", text: "Ejemplos prácticos" },
    {
      type: "p",
      text: "<b>Ejemplo 1:</b> una mujer de 34 años, 163 cm, 74 kg, poco activa. TMB = 10 × 74 + 6,25 × 163 − 5 × 34 − 161 ≈ 1.428 kcal. Mantenimiento ≈ 1.428 × 1,375 ≈ 1.964 kcal. Con un déficit de 500 kcal, su objetivo queda en unas <b>1.460 kcal al día</b>, holgadamente por encima del mínimo de 1.200 kcal.",
    },
    {
      type: "p",
      text: "<b>Ejemplo 2:</b> un hombre de 45 años, 176 cm, 96 kg, sedentario. TMB = 10 × 96 + 6,25 × 176 − 5 × 45 + 5 = 1.840 kcal. Mantenimiento ≈ 1.840 × 1,2 = 2.208 kcal. Con un déficit de 500 kcal, su objetivo queda en unas <b>1.710 kcal al día</b>, por encima del mínimo de 1.500 kcal para los hombres. Si añadiera un paseo diario, subiría su mantenimiento y podría comer un poco más con el mismo déficit.",
    },
    { type: "h2", text: "Por qué se frena la pérdida de peso" },
    {
      type: "p",
      text: "Casi todo el mundo nota que las primeras semanas son las más rápidas y que luego el progreso se ralentiza. Parte de la bajada inicial es agua y carbohidratos almacenados. Después pasan dos cosas: al pesar menos quemas menos energía, de modo que la misma ingesta crea un déficit más pequeño, y el cuerpo se adapta de otras pequeñas maneras. La investigación sobre balance energético ha mostrado que la regla simple de «7.700 kcal por kg» sobrestima la pérdida de peso a largo plazo precisamente por estos motivos.",
    },
    {
      type: "ul",
      items: [
        "Vuelve a calcular tu objetivo cada 4–5 kg perdidos.",
        "Cuenta con estancamientos de una o dos semanas aunque lo estés haciendo todo bien; el agua puede ocultar la pérdida de grasa.",
        "Valora tu progreso por tu peso medio a lo largo de una o dos semanas, no por pesadas sueltas.",
      ],
    },
    { type: "h2", text: "Paso 4: contrasta tu cifra con datos reales" },
    {
      type: "p",
      text: "Las fórmulas son estimaciones, y dos personas con los mismos datos pueden diferir en un 10 % o más. La forma de encontrar tu cifra real es registrar durante unas semanas. Una revisión sistemática de estudios sobre pérdida de peso encontró una relación constante entre el autorregistro, como apuntar la comida y el peso, y adelgazar, aunque la calidad de la evidencia era limitada.",
    },
    {
      type: "ol",
      items: [
        "Come en tu objetivo y registra todo durante 2–3 semanas, incluidos aceites, salsas y bebidas.",
        "Pésate varias veces por semana a la misma hora del día y compara las medias semanales.",
        "Si tu media baja más o menos al ritmo previsto, sigue así.",
        "Si no se ha movido, reduce tu ingesta en 100–200 kcal o añade actividad, y comprueba que las raciones no hayan ido creciendo.",
        "Si pierdes mucho más rápido de lo previsto, suma 100–200 kcal para proteger el músculo y la energía.",
      ],
    },
    { type: "h2", text: "Saca más partido a tus calorías" },
    {
      type: "ul",
      items: [
        "<b>Mantén la proteína alta.</b> Unos 1,6–2,4 g por kg de peso corporal te ayudan a conservar músculo mientras pierdes grasa, y la proteína es el macronutriente que más sacia. La <protein>calculadora de proteínas</protein> te da tu cifra.",
        "<b>Sigue haciendo algo de entrenamiento de fuerza</b> para que tu cuerpo tenga un motivo para conservar el músculo.",
        "<b>Llena la mitad del plato con verduras o ensalada</b> en las comidas principales: mucho volumen con pocas calorías.",
        "<b>Vigila las calorías líquidas</b>, como zumos (jugos), cafés azucarados y refrescos.",
        "<b>Planifica con antelación.</b> Un menú semanal hace mucho más fácil cumplir tu objetivo.",
      ],
    },
    { type: "h2", text: "¿Tengo que contar calorías para siempre?" },
    {
      type: "p",
      text: "No. Muchas personas registran con detalle durante unos meses para aprender el tamaño de las raciones y las calorías de sus comidas habituales, y después pasan a registrar unos pocos días por semana o solo cuando cambia la tendencia de su peso. Registrar rápido ayuda: con MyNutriRise puedes hacer una foto a tu comida y la IA estima las calorías y los macros, lo que hace realista seguir haciéndolo. Nuestra guía sobre el <aiguide>registro de calorías con fotos e IA</aiguide> explica lo precisas que son estas estimaciones.",
    },
    { type: "h2", text: "Cuándo pedir consejo personalizado" },
    {
      type: "p",
      text: "Habla con un médico o con un dietista-nutricionista antes de empezar una dieta si estás embarazada o en periodo de lactancia, eres menor de 18 años, tienes diabetes, una enfermedad renal u otra afección médica, tomas medicación que afecta al apetito o al azúcar en sangre, o tienes antecedentes de trastornos de la conducta alimentaria. Este artículo es información general, no consejo médico.",
    },
    {
      type: "p",
      text: "¿Quieres conocer tu cifra? Usa la <deficit>calculadora de déficit calórico</deficit> para planificar un peso objetivo y una fecha, con el mínimo seguro ya incluido.",
    },
    {
      type: "sources",
      sources: [
        {
          label: "Mifflin MD et al. A new predictive equation for resting energy expenditure in healthy individuals. Am J Clin Nutr, 1990.",
          url: "https://pubmed.ncbi.nlm.nih.gov/2305711/",
        },
        {
          label: "Frankenfield D et al. Comparison of predictive equations for resting metabolic rate in healthy nonobese and obese adults: a systematic review. J Am Diet Assoc, 2005.",
          url: "https://pubmed.ncbi.nlm.nih.gov/15883556/",
        },
        {
          label: "Hall KD et al. Quantification of the effect of energy imbalance on bodyweight. Lancet, 2011.",
          url: "https://pubmed.ncbi.nlm.nih.gov/21872751/",
        },
        {
          label: "Burke LE et al. Self-monitoring in weight loss: a systematic review of the literature. J Am Diet Assoc, 2011.",
          url: "https://pubmed.ncbi.nlm.nih.gov/21185970/",
        },
        {
          label: "Helms ER et al. A systematic review of dietary protein during caloric restriction in resistance trained lean athletes. Int J Sport Nutr Exerc Metab, 2014.",
          url: "https://pubmed.ncbi.nlm.nih.gov/24092765/",
        },
        {
          label: "NHS. Obesity: treatment (aim to lose 0.5 to 1 kg a week).",
          url: "https://www.nhs.uk/conditions/obesity/treatment/",
        },
      ],
    },
  ],
  cta: {
    heading: "Cumple tu objetivo de calorías cada día",
    body: "MyNutriRise fija un objetivo diario seguro y registra tus comidas a partir de una foto, así que mantenerte en déficit te lleva segundos.",
  },
});
