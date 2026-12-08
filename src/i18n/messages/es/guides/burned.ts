import type { Facts } from "@/data/facts";
import { activityMet, caloriesBurned, type ActivityKey } from "@/lib/calc";
import type en from "../../en/guides/burned";

// Long-form explainer and FAQ for /tools/calories-burned-calculator.
// Every kcal figure is computed from the calculator's own MET data
// (src/lib/calc.ts), so the text can never disagree with the tool.
// Block types: see src/components/content/ContentBlocks.tsx.
const kcal = (key: ActivityKey, kg: number, min: number) => Math.round(caloriesBurned(activityMet(key), kg, min).total);
const net = (key: ActivityKey, kg: number, min: number) => Math.round(caloriesBurned(activityMet(key), kg, min).net);
// MET values with a Spanish decimal comma.
const met = (key: ActivityKey) => String(activityMet(key)).replace(".", ",");
const row = (label: string, key: ActivityKey) => [label, met(key), `${kcal(key, 60, 30)}`, `${kcal(key, 75, 30)}`, `${kcal(key, 90, 30)}`];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): ReturnType<typeof en> => ({
  blocks: [
    { type: "h2", text: "Qué te dice esta calculadora" },
    {
      type: "p",
      text: "Elige una actividad, introduce tu peso y cuánto tiempo la hiciste, y la calculadora estima las <b>calorías que quemaste</b>. Te muestra dos cifras: el total de ese tiempo y las calorías extra que sumó el ejercicio por encima de lo que tu cuerpo habría quemado igualmente en reposo. La segunda es la que debes usar cuando añades el ejercicio a tu presupuesto diario de calorías.",
    },
    { type: "h2", text: "Cómo se calculan las calorías quemadas" },
    {
      type: "p",
      text: "Cada actividad tiene un <b>valor MET</b> (equivalente metabólico de la tarea): cuántas veces más energía requiere que estar sentado tranquilamente. Estar sentado en reposo es 1 MET, caminar a paso ligero son unos 5 y correr a 10 km/h, unos 9. Los valores proceden del Compendio de Actividades Físicas para Adultos de 2024 (2024 Adult Compendium of Physical Activities), la referencia que usan los investigadores para asignar un gasto energético a cada actividad.",
    },
    {
      type: "formula",
      items: [
        "Calorías quemadas (kcal) = MET × peso corporal (kg) × tiempo (horas)",
        "Extra por el ejercicio   = (MET − 1) × peso corporal (kg) × tiempo (horas)",
      ],
    },
    { type: "h2", text: "Ejemplo práctico" },
    {
      type: "p",
      text: `Una persona de 70 kg camina a paso ligero (5,6–6,3 km/h, ${met("walkBrisk")} MET) durante 30 minutos: ${met("walkBrisk")} × 70 × 0,5 = <b>${kcal("walkBrisk", 70, 30)} kcal</b>. Unas 35 de esas calorías las habría quemado igualmente sentada en el sofá, así que el paseo sumó aproximadamente <b>${net("walkBrisk", 70, 30)} kcal</b>.`,
    },
    { type: "h2", text: "Calorías quemadas en 30 minutos según tu peso" },
    {
      type: "table",
      head: ["Actividad", "MET", "60 kg", "75 kg", "90 kg"],
      rows: [
        row("Caminar, a paso moderado (4,5–5,5 km/h)", "walkModerate"),
        row("Caminar, a paso ligero (5,6–6,3 km/h)", "walkBrisk"),
        row("Subir escaleras", "stairs"),
        row("Correr, unos 10 km/h", "run10"),
        row("Correr, 12 km/h", "run12"),
        row("Bicicleta, ritmo moderado (19–22 km/h)", "bikeModerate"),
        row("Pesas, 8–15 repeticiones", "weightsModerate"),
        row("HIIT, intensidad alta", "hiit"),
        row("Natación, largos a crol lento", "swimSlow"),
        row("Fútbol, partido informal", "football"),
        row("Yoga, en general", "yoga"),
      ],
    },
    {
      type: "p",
      text: "Un cuerpo más pesado gasta más energía al moverse, así que la misma actividad quema más calorías en una persona con más peso. El tiempo importa tanto como la intensidad: una hora caminando a paso ligero quema más o menos lo mismo que 30 minutos corriendo a 10 km/h.",
    },
    { type: "h2", text: "Calorías quemadas caminando o corriendo, por kilómetro" },
    {
      type: "p",
      text: `Por minuto, correr quema mucho más. Por kilómetro la diferencia es menor: con 70 kg, 1 km caminando a paso ligero (unos 10 minutos) son unas ${kcal("walkBrisk", 70, 10)} kcal, mientras que 1 km corriendo a 10 km/h (6 minutos) son unas ${kcal("run10", 70, 6)} kcal. Si tienes más tiempo que energía, caminar (o andar) una distancia mayor te da un resultado parecido.`,
    },
    { type: "h2", text: "¿Debes volver a comerte las calorías del ejercicio?" },
    {
      type: "p",
      text: "Si tu objetivo de calorías ya tiene en cuenta un nivel de actividad, como un <tdee>TDEE</tdee> calculado para ejercicio moderado, tus entrenamientos ya están contados y sumarlos de nuevo los cuenta dos veces. Si tu objetivo da por hecho que eres sedentario, es razonable recuperar parte de las calorías extra. Muchas personas recuperan la mitad, porque cualquier estimación de calorías quemadas, sea de una calculadora o de un reloj, puede desviarse.",
    },
    { type: "h2", text: "¿Qué precisión tiene?" },
    {
      type: "ul",
      items: [
        "Los valores MET son medias medidas en grupos de adultos. Tu gasto real puede ser mayor o menor según tu forma física, tu técnica, el terreno y tu composición corporal.",
        "La fórmula supone un gasto en reposo de 1 kcal por kg y por hora. Quienes tienen un gasto en reposo más bajo, a menudo adultos mayores o de menor estatura, quemarán algo menos de lo que se muestra.",
        "La intensidad es la gran incógnita: una sesión de gym «en general» puede significar cosas muy distintas. Elige la opción que mejor refleje lo duro que entrenaste de verdad.",
        "Los relojes deportivos también estiman, normalmente a partir de la frecuencia cardiaca, y distintos dispositivos a menudo no coinciden entre sí. Toma cualquier cifra suelta como una orientación, no como una medición.",
      ],
    },
    {
      type: "p",
      text: "Para ver cómo encaja el ejercicio en tu objetivo, calcula tu mantenimiento diario con la <tdee>calculadora de TDEE</tdee> y después fija una meta con la <deficit>calculadora de déficit calórico</deficit>.",
    },
    {
      type: "sources",
      sources: [
        {
          label: "Herrmann SD et al. 2024 Adult Compendium of Physical Activities: a third update of the energy costs of human activities. J Sport Health Sci, 2024;13(1):6–12.",
          url: "https://pubmed.ncbi.nlm.nih.gov/38242596/",
        },
        {
          label: "Compendium of Physical Activities: Adult Compendium activity tables (MET values and activity codes).",
          url: "https://pacompendium.com/adult-compendium/",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "¿Cuántas calorías se queman caminando 30 minutos?",
      answer: `Depende de tu peso y de tu ritmo. A paso ligero (5,6–6,3 km/h), una persona de 60 kg quema unas ${kcal("walkBrisk", 60, 30)} kcal y una de 90 kg, unas ${kcal("walkBrisk", 90, 30)} kcal en 30 minutos, incluidas las calorías en reposo.`,
    },
    {
      question: "¿Cuántas calorías se queman corriendo?",
      answer: `Correr a unos 10 km/h equivale a ${met("run10")} MET: aproximadamente ${kcal("run10", 70, 30)} kcal en 30 minutos para una persona de 70 kg. Correr más rápido quema más por minuto.`,
    },
    {
      question: "¿Qué es un MET?",
      answer:
        "Un MET (equivalente metabólico de la tarea) compara el gasto energético de una actividad con el de estar sentado tranquilamente, que es 1 MET. Una actividad de 5 MET gasta unas cinco veces más energía que el reposo.",
    },
    {
      question: "¿Por qué mi reloj muestra una cifra distinta?",
      answer:
        "Los relojes estiman las calorías a partir de la frecuencia cardiaca, el movimiento y tu perfil, mientras que esta calculadora usa valores MET medios. Ambos son estimaciones y a menudo difieren de forma apreciable. Usar siempre el mismo método es más útil que perseguir una cifra exacta.",
    },
    {
      question: "¿Se queman muchas calorías en el gym con pesas?",
      answer: `Menos que con la mayoría del cardio por minuto: una sesión típica de 8–15 repeticiones equivale a ${met("weightsModerate")} MET, unas ${kcal("weightsModerate", 75, 60)} kcal por hora con 75 kg. Su principal valor es ganar y conservar músculo, sobre todo mientras estás en déficit calórico.`,
    },
  ],
});
