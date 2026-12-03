import type { Facts } from "@/data/facts";
import type { PostContent } from "../types";

// Evidence checked 2026-12-01. The 2026 NIH figures are from a conference
// abstract (NUTRITION 2026), not a peer-reviewed paper — the text says so.
// Do not add a claim that MyNutriRise is more accurate than other apps: no
// study has tested it.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): PostContent => ({
  title: "Are AI calorie counters accurate? What the research shows",
  metaTitle: "Are AI Calorie Counters Accurate? The Research",
  description:
    "What studies found when AI photo calorie apps and chatbots were tested against weighed meals, why they miss fat and big portions, and how to get closer numbers.",
  breadcrumb: "AI calorie counter accuracy",
  readTime: "8 min read",
  blocks: [
    {
      type: "p",
      text: "Snapping a photo of your plate is the fastest way to log a meal, and most calorie apps now offer it. The question is how close the number is. Researchers have started testing these tools against meals that were weighed to the gram. The short answer: on average they tend to come in low, the error on a single meal can be large, and a few simple habits bring the estimate much closer.",
    },
    { type: "h2", text: "What the newest study found" },
    {
      type: "p",
      text: "In July 2026, researchers from the US National Institutes of Health presented a study at NUTRITION 2026, the American Society for Nutrition's annual meeting. They photographed 102 meals from a clinical feeding study, where every ingredient had been weighed to 0.1 g in a metabolic kitchen, and asked four photo-based apps to estimate them.",
    },
    {
      type: "table",
      head: ["App", "Average underestimate per meal"],
      rows: [
        ["Appediet", "252 kcal"],
        ["MyFitnessPal", "327 kcal"],
        ["Lose It!", "333 kcal"],
        ["Cal AI", "345 kcal"],
      ],
    },
    {
      type: "p",
      text: "Overall the apps came in about a third low, and all four missed around 30 g of fat per meal. A follow-up on more than 200 further meals suggested they did worse on high-fat meals. Two cautions: this was a conference abstract that had not completed full peer review, and the meals came from one research kitchen, so home and restaurant food may behave differently. One of the researchers advised adjusting the portions and amounts rather than accepting the photo estimate as it is.",
    },
    { type: "h2", text: "Chatbots show the same pattern" },
    {
      type: "p",
      text: "Peer-reviewed studies of general AI models point the same way. When GPT-4o, Claude 3.5 Sonnet and Gemini 1.5 Pro were shown 52 photos of weighed meals, their average error for calories was about 36% for the first two and 64% for Gemini, and all three underestimated more as portions got bigger. In a study of ChatGPT-4 on 114 photos of Irish meals, the median calorie estimate was almost exactly right, but the typical error on a single meal was still about 27%, and large portions were weighed at around two thirds of their real weight.",
    },
    {
      type: "p",
      text: "Context helps a lot. When ChatGPT-5 estimated 195 dishes from the photo alone, its average error was 123 kcal (about 30%). Adding a short description of fats and sweeteners cut that to 92 kcal, and adding the ingredient list cut it to 53 kcal (about 14%).",
    },
    { type: "h2", text: "Manual logging is not perfect either" },
    {
      type: "p",
      text: "Before deciding that photo logging is unreliable, compare it with the alternative. A review of 59 studies that measured real energy use with doubly labelled water found that people under-report what they eat in food diaries by roughly 11–41%. A meta-analysis of 11 diet-tracking apps found an average shortfall of about 200 kcal a day, which shrank to about 60 kcal when the app and the reference used the same food database. In other words, every method misses something; the useful question is how to miss less.",
    },
    { type: "h2", text: "Why photo estimates go wrong" },
    {
      type: "ul",
      items: [
        "<b>Portion size from one photo.</b> A single picture has no depth, so the AI has to guess how high the rice is piled or how deep the bowl is. Bowls and large portions are where estimates fall furthest short.",
        "<b>Hidden fat and sugar.</b> Oil in the rice, ghee on the bread, butter in the sauce and sugar syrup on dessert are mostly invisible. Fat was the nutrient every app underestimated in the 2026 study.",
        "<b>Mixed and regional dishes.</b> A model can mistake one dish for another (one study saw falafel read as meatballs). None of the studies above tested Gulf or Arabic dishes, so accuracy on machboos, mandi or kunafa is simply unknown.",
        "<b>Different food databases.</b> The same chicken can have different values in different databases, which shifts the total even when the food is identified correctly.",
        "<b>Angle, lighting and things hiding other things.</b> Food at the front of a plate can hide what is behind it.",
      ],
    },
    { type: "h2", text: "How to get a closer number" },
    {
      type: "ol",
      items: [
        "<b>Check the portion before you save.</b> If the plate was bigger or smaller than the estimate, change it. This is the single biggest improvement in the research.",
        "<b>Add what the camera cannot see:</b> cooking oil, ghee, butter, sugar, sauces and drinks.",
        "<b>Scan the barcode for packaged food</b> instead of photographing it.",
        "<b>Weigh foods you eat often</b> for a week or two. Once you know what 150 g of rice looks like on your plate, your corrections get better.",
        "<b>Shoot from slightly above with the whole plate in view</b>, in good light, and take a second photo if something is hidden.",
        "<b>Watch the trend, not one meal.</b> If your weight is not moving the way your log says it should, your estimates are probably low, and adjusting your target by 100–200 kcal is a sensible next step.",
      ],
    },
    { type: "h2", text: "How MyNutriRise handles photo estimates" },
    {
      type: "p",
      text: "MyNutriRise has not been tested in an independent accuracy study, so we make no claim that it is more accurate than the apps above. What it does is show every food it found, with its portion and calories, before anything is saved, and let you change the amount or remove an item. You can also log by barcode, voice or search, and our <gulfguide>guide to calories in Gulf and Arabic dishes</gulfguide> explains why those dishes vary so much between kitchens. For the basics of photo logging, see our <aiguide>AI photo calorie tracking guide</aiguide>.",
    },
    { type: "h2", text: "The bottom line" },
    {
      type: "p",
      text: "AI photo logging is a fast starting point, not a lab measurement. On average it tends to underestimate, mostly through portion size and hidden fat. Treat the estimate as a draft: check the portion, add the oil and the sauce, use the barcode where you can, and let your weight trend tell you whether your log is close.",
    },
    {
      type: "sources",
      sources: [
        {
          label: "ScienceDaily: news release on the NIH study presented at NUTRITION 2026 (conference abstract, not yet peer reviewed), 26 July 2026.",
          url: "https://www.sciencedaily.com/releases/2026/07/260726015237.htm",
        },
        {
          label: "Healio: report on the same NIH study with per-app results, 4 August 2026.",
          url: "https://www.healio.com/news/primary-care/20260804/ai-photobased-calorietracking-tools-underestimate-them-by-33",
        },
        {
          label: "Fridolfsson J et al. Current Developments in Nutrition, 2025;9(10):107556.",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12513282/",
        },
        {
          label: "O'Hara C et al. Nutrients, 2025;17(4):607.",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11858203/",
        },
        {
          label: "Rodríguez-Jiménez et al. Nutrients, 2025;17(22):3613.",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12655113/",
        },
        {
          label: "Burrows TL et al. Validity of dietary assessment methods when compared to the method of doubly labeled water: a systematic review in adults. Frontiers in Endocrinology, 2019;10:850.",
          url: "https://www.frontiersin.org/articles/10.3389/fendo.2019.00850/full",
        },
        {
          label: "Zhang L et al. Advances in Nutrition, 2021;12:2321 (meta-analysis of diet-record app validation studies).",
          url: "https://doi.org/10.1093/advances/nmab058",
        },
        {
          label: "Shonkoff E et al. AI-based digital image dietary assessment methods compared to humans and ground truth: a systematic review. Ann Med, 2023.",
          url: "https://doi.org/10.1080/07853890.2023.2273497",
        },
      ],
    },
  ],
  cta: {
    heading: "Log faster, then check the portion",
    body: "MyNutriRise shows every food and portion from your photo before you save it, so you can correct it in a tap.",
  },
});
