import type { Facts } from "@/data/facts";
import type { PostContent } from "../types";

// Evidence checked 2026-12-01. Guidance quotes the Dubai Health Authority
// "Ramadan Health Guide 2026" (the file at the DHA URL is the 2026 edition).
// App features described here are the 1.2.8 Ramadan mode as shipped: the app
// does NOT calculate prayer times; the user enters Suhoor and Iftar times.
export default (f: Facts): PostContent => ({
  title: "Ramadan nutrition guide: suhoor, iftar, water and calories",
  metaTitle: "Ramadan 2027 Nutrition Guide: Suhoor & Iftar",
  description:
    "A practical Ramadan eating guide: how to plan suhoor and iftar, how much water to drink and when, how to handle sweets, and how to track calories while fasting.",
  breadcrumb: "Ramadan nutrition guide",
  readTime: "9 min read",
  blocks: [
    { type: "p", text: "Ramadan 2027 is expected to begin around 8 February and end around 9 March; the exact dates depend on the moon sighting in your country." },
    {
      type: "p",
      text: "Ramadan changes when you eat, not how much your body needs. You still need roughly the same energy, protein and water, but you have to fit them into the hours between sunset and dawn. This guide covers the practical side: building suhoor and iftar, spreading water across the night, handling sweets and fried food, and keeping an eye on calories. If your goal is fat loss while keeping muscle, our <ramadanguide>Ramadan weight loss guide</ramadanguide> goes deeper.",
    },
    { type: "h2", text: "Plan the night, not just iftar" },
    {
      type: "p",
      text: "Most people eat two main meals, iftar and suhoor, with a smaller meal or snack in between. Planning all three helps you spread protein and water instead of eating everything at sunset. A simple way to build each plate, recommended by the Dubai Health Authority, is half vegetables, a quarter protein and a quarter complex carbohydrate such as brown rice, wholegrain bread or freekeh.",
    },
    { type: "h2", text: "Iftar: break the fast gently" },
    {
      type: "ul",
      items: [
        "<b>Start small:</b> 2–3 dates and a cup of water, then wait 10–15 minutes before the main meal.",
        "<b>Then soup or salad</b>, followed by one balanced plate.",
        "<b>Eat slowly</b>, for at least 20 minutes, and stop when you feel about 70% full.",
        "<b>Go easy on salt and fat</b>, which make you thirstier during the night. Grilled, baked, boiled or steamed dishes are lighter than fried ones.",
      ],
    },
    { type: "h2", text: "Suhoor: the meal that carries you through the day" },
    {
      type: "p",
      text: "Eat suhoor as late as you comfortably can; the Dubai Health Authority suggests delaying it to about 15 minutes before Fajr. Build it on protein, fibre, healthy fats and slow carbohydrates, for example eggs, labneh or ful medames with wholegrain bread, cucumber and tomato. Avoid very salty foods, fried foods and concentrated sweets at suhoor, because they increase thirst and do not keep you full for long.",
    },
    { type: "h2", text: "Water: spread it across the night" },
    {
      type: "p",
      text: "The Dubai Health Authority advises about 30–35 ml of water per kg of body weight a day, roughly 2–3 litres for most adults, spread over the eating hours rather than drunk all at once:",
    },
    {
      type: "table",
      head: ["When", "How much water"],
      rows: [
        ["At iftar", "300–500 ml"],
        ["Between iftar and Taraweeh", "500–750 ml"],
        ["After Taraweeh", "300–500 ml"],
        ["At suhoor", "500–750 ml"],
      ],
    },
    {
      type: "p",
      text: "Soup, fruit and vegetables count towards your fluids. Coffee and tea do too, but large amounts of caffeine (more than about 400–500 mg a day) have a diuretic effect, so drink a cup of water for each cup of coffee or tea. The British Dietetic Association also suggests cutting down on caffeine in the week before Ramadan to avoid headaches in the first days.",
    },
    { type: "h2", text: "Calories, sweets and fried food" },
    {
      type: "p",
      text: "Research shows that Ramadan does not automatically mean weight loss. Reviews of dozens of studies found an average loss of about 1–1.3 kg during the month, much of which returned within a few weeks after Eid. Average energy intake fell by only about 140 kcal a day, so whether you lose, keep or gain weight depends mostly on what you eat at night.",
    },
    {
      type: "p",
      text: "Sweets such as kunafa, qatayef and luqaimat, and fried foods such as samosas, are the easiest place for calories to pile up. Enjoy them in small portions a few times a week rather than every night, and choose grilled or baked versions of savoury dishes where you can. Our <gulfguide>guide to calories in Gulf and Arabic dishes</gulfguide> shows typical values for common iftar dishes, and the <tdee>TDEE calculator</tdee> gives you a daily calorie target.",
    },
    { type: "h2", text: "Exercise timing" },
    {
      type: "p",
      text: "The Dubai Health Authority recommends exercising 1–2 hours after iftar, when you are fed and can drink water, and keeping any activity 30–60 minutes before iftar light. Stop if you feel dizzy or unwell.",
    },
    { type: "h2", text: "Tracking in Ramadan with MyNutriRise" },
    {
      type: "ul",
      items: [
        "<b>Ramadan mode</b> renames your meals to Suhoor and Iftar and reminds you to log them at times you choose. You enter your own Suhoor, Iftar and fast-start times; the app does not calculate prayer times.",
        "<b>Water reminders</b> in Ramadan mode are spread between your Iftar time and the start of your fast, never during daylight hours.",
        `<b>A Ramadan fasting schedule</b> is one of the app's ${f.FASTING_PLAN_COUNT} fasting plans. It uses a fixed 15-hour fast, so adjust your own times if your fast is longer or shorter where you live.`,
        "<b>Weekly reviews</b> do not judge your weight during Ramadan weeks, because fasting changes how much water your body holds.",
        "<b>Photo, barcode and search logging</b> work for iftar dishes; check the portion before you save, since mixed dishes are hard to estimate from a photo.",
      ],
    },
    {
      type: "p",
      text: "More on planning your month is on our <ramadan>Ramadan diet plan</ramadan> page.",
    },
    { type: "h2", text: "Who should talk to a doctor before fasting" },
    {
      type: "p",
      text: "Speak to your doctor well before Ramadan if you have diabetes (especially if you use insulin or medicines that can cause low blood sugar, or have had a recent severe hypo), kidney disease, heart disease or recent heart surgery, high blood pressure, are pregnant or breastfeeding, or are older and in poor health. The Dubai Health Authority advises people with diabetes to break the fast if their blood glucose falls below 70 mg/dL or rises above 300 mg/dL, and notes that checking blood glucose does not break the fast. This guide is general information, not medical advice.",
    },
    {
      type: "sources",
      sources: [
        {
          label: "Dubai Health Authority. Ramadan Health Guide 2026 (iftar, suhoor, fluids, caffeine, exercise and medical conditions).",
          url: "https://www.dha.gov.ae/uploads/032024/Ramadan%20guideline_EN2024323881.pdf",
        },
        {
          label: "British Dietetic Association. Nutrition and Ramadan (online resource, 2023).",
          url: "https://www.bda.uk.com/resource/nutrition-and-ramadan.html",
        },
        {
          label: "Sadeghirad B et al. Islamic fasting and weight loss: a systematic review and meta-analysis. Public Health Nutr, 2014.",
          url: "https://dx.doi.org/10.1017/s1368980012005046",
        },
        {
          label: "Fernando HA et al. Effect of Ramadan fasting on weight and body composition in healthy non-athlete adults: a systematic review and meta-analysis. Nutrients, 2019.",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6412279/",
        },
        {
          label: "Jahrami HA et al. European Journal of Nutrition, 2020 (meta-analysis of 85 studies on Ramadan fasting and body weight).",
          url: "https://link.springer.com/article/10.1007/s00394-020-02216-1",
        },
        {
          label: "Abdelrahim et al. Nutrition Reviews, 2024;82:1482 (meta-analysis of energy and nutrient intake during Ramadan).",
          url: "https://doi.org/10.1093/nutrit/nuad141",
        },
        {
          label: "NHS Greater Glasgow and Clyde. Diabetes and Ramadan guideline (2022).",
          url: "https://www.nhsggc.org.uk/media/271477/ramadan-amended-v3.pdf",
        },
      ],
    },
  ],
  cta: {
    heading: "Make Ramadan easier to track",
    body: "Turn on Ramadan mode in MyNutriRise to log Suhoor and Iftar, get reminders at your own times and keep water to the night.",
  },
});
