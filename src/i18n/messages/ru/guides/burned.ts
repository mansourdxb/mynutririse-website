import type { Facts } from "@/data/facts";
import { activityMet, caloriesBurned, type ActivityKey } from "@/lib/calc";
import type en from "../../en/guides/burned";

// Long-form explainer and FAQ for /tools/calories-burned-calculator.
// Every kcal figure is computed from the calculator's own MET data
// (src/lib/calc.ts), so the text can never disagree with the tool.
// Block types: see src/components/content/ContentBlocks.tsx. Link tags such as
// <tdee>…</tdee> are listed in LINK_TAGS there; keep them when translating.
const kcal = (key: ActivityKey, kg: number, min: number) => Math.round(caloriesBurned(activityMet(key), kg, min).total);
const net = (key: ActivityKey, kg: number, min: number) => Math.round(caloriesBurned(activityMet(key), kg, min).net);
// MET values with a Russian decimal comma (4.8 -> "4,8").
const met = (key: ActivityKey) => String(activityMet(key)).replace(".", ",");
const row = (label: string, key: ActivityKey) => [label, met(key), `${kcal(key, 60, 30)}`, `${kcal(key, 75, 30)}`, `${kcal(key, 90, 30)}`];

// Ready answers for distance, step and time searches. Walking at 5 km/h (the
// calculator's moderate pace) and an average step of 75 cm; running at 10 km/h.
const WALK_KMH = 5;
const STEP_M = 0.75;
const walkKm = (km: number, kg: number) => kcal("walkModerate", kg, (km / WALK_KMH) * 60);
const byWeight = (f: (kg: number) => number) => [60, 75, 90].map((kg) => `${f(kg)}`);
const ruNum = (x: number) => String(x).replace(".", ",");
const kmRow = (km: number) => [`${ruNum(km)} км`, ...byWeight((kg) => walkKm(km, kg))];
const stepRow = (steps: number) => [`${steps.toLocaleString("ru-RU")} шагов (≈${ruNum((steps * STEP_M) / 1000)} км)`, ...byWeight((kg) => walkKm((steps * STEP_M) / 1000, kg))];
const timeRow = (label: string, key: ActivityKey, min: number) => [label, ...byWeight((kg) => kcal(key, kg, min))];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): ReturnType<typeof en> => ({
  blocks: [
    { type: "h2", text: "Что показывает этот калькулятор" },
    {
      type: "p",
      text: "Выбери вид активности, введи свой вес и длительность занятия, и калькулятор оценит, <b>сколько калорий ты сжёг</b>. Он показывает два числа: общий расход калорий за это время и дополнительные калории, которые добавила нагрузка сверх того, что тело и так потратило бы в покое. Именно второе число стоит использовать, когда добавляешь тренировку в дневной бюджет калорий.",
    },
    { type: "h2", text: "Как рассчитывается расход калорий" },
    {
      type: "p",
      text: "У каждого вида активности есть <b>значение MET</b> (метаболический эквивалент): во сколько раз больше энергии он требует, чем спокойное сидение. Сидение в покое — это 1 MET, быстрая ходьба — около 5, бег со скоростью 10 км/ч — около 9. Значения здесь взяты из Adult Compendium of Physical Activities 2024 года — справочника, по которому исследователи определяют энергозатраты разных видов деятельности.",
    },
    {
      type: "formula",
      items: [
        "Сожжено калорий (ккал) = MET × вес тела (кг) × время (ч)",
        "Дополнительно за счёт нагрузки = (MET − 1) × вес тела (кг) × время (ч)",
      ],
    },
    { type: "h2", text: "Пример расчёта" },
    {
      type: "p",
      text: `Человек весом 70 кг 30 минут идёт быстрым шагом (5,6–6,3 км/ч, ${met("walkBrisk")} MET): ${met("walkBrisk")} × 70 × 0,5 = <b>${kcal("walkBrisk", 70, 30)} ккал</b>. Около 35 из этих калорий он сжёг бы, просто сидя на диване, так что прогулка добавила примерно <b>${net("walkBrisk", 70, 30)} ккал</b>.`,
    },
    { type: "h2", text: "Сколько калорий сжигается за 30 минут при разном весе" },
    {
      type: "table",
      head: ["Активность", "MET", "60 кг", "75 кг", "90 кг"],
      rows: [
        row("Ходьба, умеренная (4,5–5,5 км/ч)", "walkModerate"),
        row("Ходьба, быстрая (5,6–6,3 км/ч)", "walkBrisk"),
        row("Ходьба по лестнице", "stairs"),
        row("Бег, около 10 км/ч", "run10"),
        row("Бег, 12 км/ч", "run12"),
        row("Велосипед, умеренный темп (19–22 км/ч)", "bikeModerate"),
        row("Силовая тренировка, 8–15 повторений", "weightsModerate"),
        row("ВИИТ, интенсивно", "hiit"),
        row("Плавание, медленный кроль", "swimSlow"),
        row("Футбол, любительский", "football"),
        row("Йога, обычная", "yoga"),
      ],
    },
    {
      type: "p",
      text: "Чем больше вес, тем больше энергии нужно на движение, поэтому одна и та же активность сжигает больше калорий у более тяжёлого человека. Время важно не меньше интенсивности: час быстрой ходьбы сжигает примерно столько же, сколько 30 минут бега со скоростью 10 км/ч.",
    },
    { type: "h2", text: "Ходьба или бег: расход калорий на 1 км" },
    {
      type: "p",
      text: `За минуту бег сжигает гораздо больше. На километр разница меньше: при весе 70 кг 1 км быстрой ходьбы (около 10 минут) — это примерно ${kcal("walkBrisk", 70, 10)} ккал, а 1 км бега со скоростью 10 км/ч (6 минут) — примерно ${kcal("run10", 70, 6)} ккал. Если времени у тебя больше, чем сил, можно просто пройти больше — результат будет похожим.`,
    },
    { type: "h2", text: "Сколько калорий сжигается при ходьбе: км и шаги" },
    {
      type: "table",
      head: ["Расстояние", "60 кг", "75 кг", "90 кг"],
      rows: [
        kmRow(1),
        kmRow(2),
        kmRow(3),
        kmRow(5),
        kmRow(7),
        kmRow(10),
        stepRow(1000),
        stepRow(5000),
        stepRow(8000),
        stepRow(10000),
      ],
    },
    {
      type: "p",
      text: "Ходьба в обычном темпе, около 5 км/ч; длина шага около 75 см (у высоких людей шаг длиннее, поэтому на тот же километр уходит меньше шагов). Цифры включают расход в покое.",
    },
    { type: "h2", text: "Сколько калорий сжигается за 15, 30 и 60 минут" },
    {
      type: "table",
      head: ["Активность и время", "60 кг", "75 кг", "90 кг"],
      rows: [
        timeRow("Ходьба, 15 минут", "walkModerate", 15),
        timeRow("Ходьба, 30 минут", "walkModerate", 30),
        timeRow("Ходьба, 1 час", "walkModerate", 60),
        timeRow("Бег 10 км/ч, 15 минут", "run10", 15),
        timeRow("Бег 10 км/ч, 30 минут", "run10", 30),
        timeRow("Бег 10 км/ч, 1 час", "run10", 60),
      ],
    },
    { type: "h2", text: "Нужно ли «съедать» сожжённые калории?" },
    {
      type: "p",
      text: "Если твоя цель по калориям уже учитывает уровень активности — например, <tdee>TDEE</tdee> рассчитан для умеренных тренировок, — тренировки в ней уже посчитаны, и добавлять их снова значит считать дважды. Если цель рассчитана для сидячего образа жизни, разумно вернуть в рацион часть дополнительных калорий. Многие добавляют половину, потому что любая оценка расхода калорий — хоть от калькулятора, хоть от часов — может ошибаться.",
    },
    { type: "h2", text: "Насколько это точно?" },
    {
      type: "ul",
      items: [
        "Значения MET — это средние, измеренные на группах взрослых. Твой реальный расход может быть выше или ниже в зависимости от тренированности, техники, рельефа и состава тела.",
        "Формула исходит из расхода в покое 1 ккал на кг в час. У людей, чей расход в покое ниже, — часто это пожилые или невысокие взрослые — реальный расход будет несколько меньше показанного.",
        "Главная неизвестная — интенсивность: «обычная» тренировка в зале может означать очень разное. Выбирай вариант, который лучше всего соответствует тому, насколько тяжело ты на самом деле работал.",
        "Фитнес-часы тоже лишь оценивают — обычно по пульсу, — и разные устройства часто расходятся между собой. Относись к любому отдельному числу как к ориентиру, а не к измерению.",
      ],
    },
    {
      type: "p",
      text: "Чтобы понять, как тренировки вписываются в твою цель, узнай свою норму поддержания с помощью <tdee>калькулятора TDEE</tdee>, а затем задай цель в <deficit>калькуляторе дефицита калорий</deficit>.",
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
      question: "Сколько калорий сжигается при ходьбе за 30 минут?",
      answer: `Зависит от веса и темпа. Быстрым шагом (5,6–6,3 км/ч) человек весом 60 кг сжигает за 30 минут около ${kcal("walkBrisk", 60, 30)} ккал, а весом 90 кг — около ${kcal("walkBrisk", 90, 30)} ккал, включая расход в покое.`,
    },
    {
      question: "Сколько калорий сжигает бег?",
      answer: `Бег со скоростью около 10 км/ч — это ${met("run10")} MET: примерно ${kcal("run10", 70, 30)} ккал за 30 минут для человека весом 70 кг. Чем быстрее бег, тем больше калорий сжигается за минуту.`,
    },
    {
      question: "Что такое MET?",
      answer:
        "MET (метаболический эквивалент) сравнивает энергозатраты активности со спокойным сидением, которое принимают за 1 MET. Активность в 5 MET требует примерно в пять раз больше энергии, чем покой.",
    },
    {
      question: "Почему мои часы показывают другое число?",
      answer:
        "Часы оценивают калории по пульсу, движению и твоему профилю, а этот калькулятор использует средние значения MET. И то и другое — оценки, и они часто заметно расходятся. Пользоваться одним методом постоянно полезнее, чем гнаться за точной цифрой.",
    },
    {
      question: "Много ли калорий сжигает силовая тренировка?",
      answer: `Меньше, чем большинство кардионагрузок за минуту: обычная тренировка на 8–15 повторений — это ${met("weightsModerate")} MET, около ${kcal("weightsModerate", 75, 60)} ккал в час при весе 75 кг. Её главная ценность — набрать и сохранить мышцы, особенно пока ты в дефиците калорий.`,
    },
  ],
});
