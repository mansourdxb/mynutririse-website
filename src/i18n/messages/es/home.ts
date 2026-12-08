import type { Facts } from "@/data/facts";
import type en from "../en/home";

export default (f: Facts): ReturnType<typeof en> => ({
  jsonLd: {
    appDescription:
      "Controla tus calorías, escanea tus comidas con IA, sigue planes de alimentación halal y culturales, haz seguimiento de tu ayuno y recibe coaching nutricional inteligente.",
  },
  hero: {
    eyebrow: "Contador de calorías con IA · Empieza gratis",
    title: "Contador de calorías con IA para <hl>adelgazar y ganar músculo</hl>",
    lead: "Haz una foto de tu comida y la IA registra las calorías y los macros. Sigue planes de comidas basados en la cocina árabe, del Golfo y del mundo, y controla el ayuno, los entrenamientos y tu progreso en una sola app.",
    facts: [
      `${f.LANGUAGE_COUNT} idiomas, incluido el árabe`,
      `${f.CATALOGUE_DISHES} platos de ${f.CUISINES} cocinas`,
      "Catálogo de platos revisado para excluir cerdo y alcohol",
    ],
    quizLink: "¿No sabes por dónde empezar? Obtén tu plan personalizado en 1 minuto →",
    screenshotAlt: "Pantalla Hoy de MyNutriRise con las calorías restantes, los macros y las comidas del día",
  },
  features: {
    eyebrow: "Qué hace",
    title: "Todo lo que necesitas para comer bien, en una app",
    items: {
      scan: {
        title: "Haz una foto",
        description:
          "La IA reconoce cada alimento del plato, calcula la porción y muestra sus calorías y macros. Revísalo, ajústalo y regístralo.",
        link: "Cómo funciona el registro con fotos",
        alt: "Resultado del escaneo: wrap de shawarma de pollo con calorías, proteínas, carbohidratos y grasas",
      },
      log: {
        title: "Calorías y macros",
        description:
          "Registra con foto, código de barras, voz o búsqueda. Las calorías, proteínas, carbohidratos y grasas se actualizan con cada comida.",
        link: "Calculadora de macros gratis",
        alt: "Menú de registro con escaneo de fotos, búsqueda, código de barras y voz",
      },
      plans: {
        title: "Planes de comidas para tu cocina",
        description: `Ideas de comidas de un catálogo de ${f.CATALOGUE_DISHES} platos, ${f.DISHES} de ellos con receta completa, con opciones árabes, del Golfo y aptas para halal.`,
        link: "Planificador de comidas",
        alt: "Planes de alimentación: más saciante, bajo en carbohidratos y alto en proteína",
      },
      fasting: {
        title: "Ayuno, también en Ramadán",
        description: `${f.FASTING_PLAN_COUNT} planes de ayuno, del 16:8 a un horario de Ramadán, con temporizador en directo.`,
        link: "Plan de dieta para Ramadán",
        alt: "Temporizador de ayuno listo para un ayuno de 16 horas",
      },
      coach: {
        title: "Coach de nutrición con IA",
        description:
          "Pregunta qué comer a continuación. Las respuestas se basan en las calorías y los macros que te quedan hoy.",
        link: "Todas las funciones",
        alt: "El coach de IA sugiere un almuerzo alto en proteína según las calorías restantes",
      },
    },
    more: "Ver todas las funciones",
  },
  steps: {
    eyebrow: "Cómo funciona",
    title: "Empieza en tres pasos",
    items: [
      {
        title: "Fija tu objetivo",
        description:
          "Descarga la app gratis y elige tu objetivo: adelgazar, ganar músculo o comer mejor. Calcula tu objetivo diario de calorías.",
      },
      {
        title: "Registra tus comidas",
        description: "Haz una foto, escanea un código de barras, habla o busca. Registrar una comida lleva segundos.",
      },
      {
        title: "Sigue tu plan",
        description: "Elige un plan de comidas o de ayuno y sigue tu peso y tus rachas en la pantalla Progreso.",
      },
    ],
  },
  culture: {
    eyebrow: "Pensada para comida de todo el mundo",
    title: "Cocinas del mundo y nutrición personalizada, en tu idioma",
    body: `MyNutriRise reúne ${f.CATALOGUE_DISHES} alimentos y platos de ${f.CUISINES} cocinas, desde los favoritos de Oriente Medio y el Mediterráneo hasta platos del sur de Asia, Europa, Asia y de todo el mundo. Registra calorías y macros de lo que realmente comes, con una app disponible en ${f.LANGUAGE_COUNT} idiomas.`,
    points: [
      "Explora platos y recetas de las cocinas del Golfo, emiratí, levantina, persa, turca, del sur de Asia, europea y otras cocinas del mundo.",
      "Registra calorías y macros con información nutricional de miles de alimentos y platos.",
      "Consulta un catálogo de alimentos revisado para excluir cerdo y alcohol.",
      "Disfruta de la app completa en inglés, árabe, alemán, español, francés y ruso, con soporte completo del árabe de derecha a izquierda.",
    ],
    links: {
      arabic: "Descubre el registro de comida árabe",
      halal: "Descubre el seguimiento nutricional compatible con halal",
      gulf: "Calorías de platos árabes y del Golfo",
    },
    screenshotAlt: "Pantalla de cocinas del mundo con platos árabes, del Golfo, libaneses e indios",
    rtlAlt: "La pantalla Hoy de MyNutriRise en árabe",
  },
  resources: {
    toolsEyebrow: "Herramientas gratis",
    toolsTitle: "Calculadoras de nutrición gratuitas",
    allTools: "Ver todas las herramientas",
    guidesEyebrow: "Guías",
    guidesTitle: "Últimas guías",
    allGuides: "Leer todas las guías",
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Respuestas a tus preguntas",
    more: "¿Tienes más preguntas? <link>Visita el Centro de ayuda</link>",
    items: [
      {
        question: "¿MyNutriRise es gratis?",
        answer: `Sí. Puedes descargar y usar MyNutriRise gratis, con ${f.FREE_PHOTO_SCANS_PER_DAY} escaneos de fotos con IA y ${f.FREE_COACH_MESSAGES_PER_DAY} mensajes al coach al día. Premium es opcional: sube los límites a ${f.PREMIUM_PHOTO_SCANS_PER_DAY} escaneos y ${f.PREMIUM_COACH_MESSAGES_PER_DAY} mensajes al día y añade el seguimiento de micronutrientes y los informes en PDF.`,
      },
      {
        question: "¿Qué precisión tiene el escaneo de fotos?",
        answer:
          "Es una estimación. Las porciones son difíciles de calcular a partir de una foto, así que la app muestra cada alimento y su porción antes de registrarlo y te deja cambiar lo que quieras. Para alimentos envasados, escanear el código de barras es más exacto.",
      },
      {
        question: "¿Conoce la comida árabe y del Golfo?",
        answer: `Sí. El catálogo tiene ${f.CATALOGUE_DISHES} platos de ${f.CUISINES} cocinas, entre ellas la del Golfo y emiratí, libanesa, persa y pakistaní, y toda la app está disponible en árabe.`,
      },
      {
        question: "¿La comida de la app es halal?",
        answer:
          "Nuestro catálogo de platos y recetas se revisa para excluir cerdo y alcohol, y los platos que contienen alguno de los dos se eliminan. No es una certificación halal y no incluye productos envasados, alimentos que añadas tú ni las estimaciones de fotos con IA.",
      },
      {
        question: "¿Puedo controlar también el ayuno y los entrenamientos?",
        answer: `Sí. Hay ${f.FASTING_PLAN_COUNT} planes de ayuno, del 16:8 a un horario de Ramadán, además de rutinas de entrenamiento, una biblioteca de ejercicios y sincronización con Apple Health y Health Connect.`,
      },
      {
        question: "¿En qué dispositivos está disponible?",
        answer:
          "MyNutriRise está diseñada para teléfonos iPhone y Android. Descárgala desde los enlaces a las tiendas de aplicaciones de esta página y tus datos se sincronizarán con tu cuenta.",
      },
      {
        question: "¿MyNutriRise es lo mismo que Nutri Rise?",
        answer:
          "Sí. MyNutriRise es el nombre completo de la app y mucha gente la busca como Nutri Rise. Es la misma app gratuita en App Store y Google Play, con las mismas funciones y la misma cuenta.",
      },
    ],
  },
  download: {
    title: "Empieza con tu próxima comida",
    lead: "Gratis para iPhone y Android. Premium es opcional.",
  },
  cta: {
    title: "Empieza hoy tu camino hacia el bienestar",
    lead: "Tu vida más saludable está a una descarga de distancia.",
  },
});
