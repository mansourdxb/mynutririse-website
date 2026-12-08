import type { Facts } from "@/data/facts";
import { activityMet, caloriesBurned, type ActivityKey } from "@/lib/calc";

// Long-form explainer and FAQ for /tools/calories-burned-calculator.
// Every kcal figure is computed from the calculator's own MET data
// (src/lib/calc.ts), so the text can never disagree with the tool.
// Block types: see src/components/content/ContentBlocks.tsx.
const kcal = (key: ActivityKey, kg: number, min: number) => Math.round(caloriesBurned(activityMet(key), kg, min).total);
const net = (key: ActivityKey, kg: number, min: number) => Math.round(caloriesBurned(activityMet(key), kg, min).net);
const row = (label: string, key: ActivityKey) => [label, String(activityMet(key)), `${kcal(key, 60, 30)}`, `${kcal(key, 75, 30)}`, `${kcal(key, 90, 30)}`];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts) => ({
  blocks: [
    { type: "h2", text: "What this calculator tells you" },
    {
      type: "p",
      text: "Pick an activity, enter your weight and how long you did it, and the calculator estimates the <b>calories you burned</b>. It shows two numbers: the total for that time, and the extra calories the exercise added on top of what your body would have burned anyway at rest. The second number is the one to use when you add exercise to a daily calorie budget.",
    },
    { type: "h2", text: "How calories burned are calculated" },
    {
      type: "p",
      text: "Each activity has a <b>MET value</b> (metabolic equivalent of task): how many times more energy it takes than sitting quietly. Sitting at rest is 1 MET, a brisk walk is about 5, and running at 10 km/h is about 9. The values here come from the 2024 Adult Compendium of Physical Activities, the reference researchers use to assign energy costs to activities.",
    },
    {
      type: "formula",
      items: [
        "Calories burned (kcal) = MET × body weight (kg) × time (hours)",
        "Extra from exercise    = (MET − 1) × body weight (kg) × time (hours)",
      ],
    },
    { type: "h2", text: "Worked example" },
    {
      type: "p",
      text: `A 70 kg person walks briskly (5.6–6.3 km/h, ${activityMet("walkBrisk")} METs) for 30 minutes: ${activityMet("walkBrisk")} × 70 × 0.5 = <b>${kcal("walkBrisk", 70, 30)} kcal</b>. About 35 of those calories would have been burned sitting on the sofa, so the walk added roughly <b>${net("walkBrisk", 70, 30)} kcal</b>.`,
    },
    { type: "h2", text: "Calories burned in 30 minutes by body weight" },
    {
      type: "table",
      head: ["Activity", "METs", "60 kg", "75 kg", "90 kg"],
      rows: [
        row("Walking, moderate (4.5–5.5 km/h)", "walkModerate"),
        row("Walking, brisk (5.6–6.3 km/h)", "walkBrisk"),
        row("Climbing stairs", "stairs"),
        row("Running, about 10 km/h", "run10"),
        row("Running, 12 km/h", "run12"),
        row("Cycling, moderate (19–22 km/h)", "bikeModerate"),
        row("Weight training, 8–15 reps", "weightsModerate"),
        row("HIIT, vigorous", "hiit"),
        row("Swimming laps, slow freestyle", "swimSlow"),
        row("Football (soccer), casual", "football"),
        row("Yoga, general", "yoga"),
      ],
    },
    {
      type: "p",
      text: "Heavier bodies use more energy to move, so the same activity burns more calories for a heavier person. Time matters as much as intensity: an hour of brisk walking burns about as much as 30 minutes of running at 10 km/h.",
    },
    { type: "h2", text: "Walking vs running per kilometre" },
    {
      type: "p",
      text: `Per minute, running burns far more. Per kilometre the gap is smaller: at 70 kg, 1 km of brisk walking (about 10 minutes) is around ${kcal("walkBrisk", 70, 10)} kcal, while 1 km of running at 10 km/h (6 minutes) is around ${kcal("run10", 70, 6)} kcal. If you have more time than energy, walking further gets you a similar result.`,
    },
    { type: "h2", text: "Should you eat back exercise calories?" },
    {
      type: "p",
      text: "If your calorie target already assumes an activity level, such as a <tdee>TDEE</tdee> set for moderate exercise, your workouts are already counted and adding them again double-counts them. If your target assumes you are sedentary, adding back part of the extra calories is reasonable. Many people add back half, because every estimate of calories burned, from a calculator or a watch, can be off.",
    },
    { type: "h2", text: "How accurate is this?" },
    {
      type: "ul",
      items: [
        "MET values are averages measured in groups of adults. Your real burn can be higher or lower depending on fitness, technique, terrain and body composition.",
        "The formula assumes a resting rate of 1 kcal per kg per hour. People whose resting rate is lower than that, often older or shorter adults, will burn somewhat less than shown.",
        "Intensity is the biggest unknown: a 'general' gym session can mean very different things. Choose the option that best matches how hard you actually worked.",
        "Fitness watches also estimate, usually from heart rate, and different devices often disagree with each other. Treat any single number as a guide, not a measurement.",
      ],
    },
    {
      type: "p",
      text: "To see how exercise fits your goal, find your daily maintenance with the <tdee>TDEE calculator</tdee>, then set a target with the <deficit>calorie deficit calculator</deficit>.",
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
      question: "How many calories does a 30-minute walk burn?",
      answer: `It depends on your weight and pace. At a brisk pace (5.6–6.3 km/h), a 60 kg person burns about ${kcal("walkBrisk", 60, 30)} kcal and a 90 kg person about ${kcal("walkBrisk", 90, 30)} kcal in 30 minutes, including resting calories.`,
    },
    {
      question: "How many calories does running burn?",
      answer: `Running at about 10 km/h is ${activityMet("run10")} METs: roughly ${kcal("run10", 70, 30)} kcal in 30 minutes for a 70 kg person. Faster running burns more per minute.`,
    },
    {
      question: "What is a MET?",
      answer:
        "A MET (metabolic equivalent of task) compares an activity's energy cost with sitting quietly, which is 1 MET. An activity of 5 METs uses about five times as much energy as rest.",
    },
    {
      question: "Why does my watch show a different number?",
      answer:
        "Watches estimate calories from heart rate, movement and your profile, while this calculator uses average MET values. Both are estimates, and they often differ by a meaningful amount. Using one method consistently is more useful than chasing an exact figure.",
    },
    {
      question: "Does weight training burn many calories?",
      answer: `Less than most cardio per minute: a typical session of 8–15 reps is ${activityMet("weightsModerate")} METs, about ${kcal("weightsModerate", 75, 60)} kcal an hour at 75 kg. Its main value is building and keeping muscle, especially while you are in a calorie deficit.`,
    },
  ],
});
