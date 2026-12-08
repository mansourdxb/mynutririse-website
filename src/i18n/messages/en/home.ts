import type { Facts } from "@/data/facts";

// Homepage copy. Every number comes from src/data/facts.ts.
// Halal wording is deliberately "screened for pork and alcohol": that is the
// scope of the catalogue check (see the HALAL_CHECK note in facts.ts).
export default (f: Facts) => ({
  jsonLd: {
    appDescription:
      "Track calories, scan meals with AI, follow halal and cultural meal plans, monitor fasting, and get intelligent nutrition coaching.",
  },
  hero: {
    eyebrow: "AI calorie counter · Free to start",
    title: "AI calorie counter for <hl>weight loss and muscle gain</hl>",
    lead: "Snap a photo of your meal and AI logs the calories and macros. Follow meal plans built on Arabic, Gulf and world cuisines, and track fasting, workouts and progress in one app.",
    facts: [
      `${f.LANGUAGE_COUNT} languages, including Arabic`,
      `${f.CATALOGUE_DISHES} dishes from ${f.CUISINES} cuisines`,
      "Dish catalogue screened for pork and alcohol",
    ],
    quizLink: "Not sure where to start? Get your custom plan in 1 minute →",
    screenshotAlt: "MyNutriRise Today screen showing calories left, macros and today's meals",
  },
  features: {
    eyebrow: "What it does",
    title: "Everything you need to eat well, in one app",
    items: {
      scan: {
        title: "Snap a photo",
        description:
          "AI names each food on your plate, estimates the portion and lists its calories and macros. Check it, adjust it, log it.",
        link: "How photo tracking works",
        alt: "Photo scan result: a chicken shawarma wrap with calories, protein, carbs and fat",
      },
      log: {
        title: "Calories and macros",
        description:
          "Log by photo, barcode, voice or search. Calories, protein, carbs and fat update with every meal.",
        link: "Free macro calculator",
        alt: "Log sheet with photo scan, food search, barcode and voice logging",
      },
      plans: {
        title: "Meal plans for your food",
        description: `Meal ideas from a catalogue of ${f.CATALOGUE_DISHES} dishes, ${f.DISHES} of them with full recipes, including Arabic, Gulf and halal-friendly options.`,
        link: "Meal planner",
        alt: "Diet plans screen: high satisfaction, low carb and high protein plans",
      },
      fasting: {
        title: "Fasting, including Ramadan",
        description: `${f.FASTING_PLAN_COUNT} fasting plans, from 16:8 to a Ramadan schedule, with a live timer.`,
        link: "Ramadan diet plan",
        alt: "Fasting timer ready to start a 16-hour fast",
      },
      coach: {
        title: "AI nutrition coach",
        description: "Ask what to eat next. Answers are based on the calories and macros you have left today.",
        link: "All features",
        alt: "AI coach suggesting a high-protein lunch based on the calories left today",
      },
    },
    more: "See all features",
  },
  steps: {
    eyebrow: "How it works",
    title: "Start in three steps",
    items: [
      {
        title: "Set your goal",
        description:
          "Download the app free and choose your goal: lose weight, build muscle or eat better. It works out a daily calorie target for you.",
      },
      {
        title: "Log your meals",
        description: "Take a photo, scan a barcode, speak or search. Logging a meal takes seconds.",
      },
      {
        title: "Follow your plan",
        description: "Pick a meal or fasting plan and follow your weight and streaks on the Progress screen.",
      },
    ],
  },
  culture: {
    eyebrow: "Built for food from around the world",
    title: "Global cuisines, personalized nutrition, in your language",
    body: `MyNutriRise brings together ${f.CATALOGUE_DISHES} foods and dishes from ${f.CUISINES} cuisines, from Middle Eastern and Mediterranean favorites to South Asian, European, Asian and international dishes. Track calories and macros for the food you actually eat, with an app available in ${f.LANGUAGE_COUNT} languages.`,
    points: [
      "Explore dishes and recipes across Gulf, Emirati, Levantine, Persian, Turkish, South Asian, European and other global cuisines.",
      "Track calories and macros with nutrition information for thousands of foods and dishes.",
      "Browse a food catalogue screened for pork and alcohol.",
      "Enjoy the complete app in English, Arabic, German, Spanish, French and Russian, including full Arabic right-to-left support.",
    ],
    links: {
      arabic: "Explore Arabic food tracking",
      halal: "Discover halal-friendly nutrition tracking",
      gulf: "Calories in Gulf and Arabic dishes",
    },
    screenshotAlt: "World cuisines screen with Arabic, Gulf, Lebanese and Indian dishes",
    rtlAlt: "The MyNutriRise Today screen in Arabic",
  },
  resources: {
    toolsEyebrow: "Free tools",
    toolsTitle: "Free nutrition calculators",
    allTools: "See all free tools",
    guidesEyebrow: "Guides",
    guidesTitle: "Latest guides",
    allGuides: "Read all guides",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions, answered",
    more: "More questions? <link>Visit the Help Center</link>",
    items: [
      {
        question: "Is MyNutriRise free?",
        answer: `Yes. MyNutriRise is free to download and use, including ${f.FREE_PHOTO_SCANS_PER_DAY} AI photo scans and ${f.FREE_COACH_MESSAGES_PER_DAY} coach messages a day. Premium is optional: it raises the limits to ${f.PREMIUM_PHOTO_SCANS_PER_DAY} scans and ${f.PREMIUM_COACH_MESSAGES_PER_DAY} coach messages a day and adds micronutrient tracking and PDF reports.`,
      },
      {
        question: "How accurate is the photo scan?",
        answer:
          "It is an estimate. Portion sizes are hard to judge from a photo, so the app shows every food and portion before you log it and lets you change anything. For packaged food, scanning the barcode is more exact.",
      },
      {
        question: "Does it know Arabic and Gulf food?",
        answer: `Yes. The catalogue has ${f.CATALOGUE_DISHES} dishes from ${f.CUISINES} cuisines, including Gulf and Emirati, Lebanese, Persian and Pakistani food, and the whole app is available in Arabic.`,
      },
      {
        question: "Is the food in the app halal?",
        answer:
          "Our dish and recipe catalogue is screened for pork and alcohol, and dishes that contain either are removed. This is not a halal certification, and it does not cover packaged products, foods you add yourself or AI photo estimates.",
      },
      {
        question: "Can I track fasting and workouts too?",
        answer: `Yes. There are ${f.FASTING_PLAN_COUNT} fasting plans, from 16:8 to a Ramadan schedule, plus workout routines, an exercise library and sync with Apple Health and Health Connect.`,
      },
      {
        question: "Which devices is it available on?",
        answer:
          "MyNutriRise is built for iPhone and Android phones. Download it from the app store links on this page and your data syncs to your account.",
      },
      {
        question: "Is MyNutriRise the same as Nutri Rise?",
        answer:
          "Yes. MyNutriRise is the app's full name, and many people search for it as Nutri Rise. It's the same free app on the App Store and Google Play, with the same features and the same account.",
      },
    ],
  },
  download: {
    title: "Start with your next meal",
    lead: "Free on iPhone and Android. Premium is optional.",
  },
  // Used by the features page CTA.
  cta: {
    title: "Start Your Wellness Journey Today",
    lead: "Your healthier life is one download away.",
  },
});
