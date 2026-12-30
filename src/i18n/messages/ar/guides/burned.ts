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
const row = (label: string, key: ActivityKey) => [label, String(activityMet(key)), `${kcal(key, 60, 30)}`, `${kcal(key, 75, 30)}`, `${kcal(key, 90, 30)}`];

// Ready answers for distance, step and time searches. Walking at 5 km/h (the
// calculator's moderate pace) and an average step of 75 cm; running at 10 km/h.
const WALK_KMH = 5;
const STEP_M = 0.75;
const walkKm = (km: number, kg: number) => kcal("walkModerate", kg, (km / WALK_KMH) * 60);
const byWeight = (f: (kg: number) => number) => [60, 75, 90].map((kg) => `${f(kg)}`);
const kmRow = (km: number) => [`${km} كم`, ...byWeight((kg) => walkKm(km, kg))];
const stepRow = (steps: number) => [`${steps.toLocaleString("en-US")} خطوة (≈${(steps * STEP_M) / 1000} كم)`, ...byWeight((kg) => walkKm((steps * STEP_M) / 1000, kg))];
const timeRow = (label: string, key: ActivityKey, min: number) => [label, ...byWeight((kg) => kcal(key, kg, min))];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default (f: Facts): ReturnType<typeof en> => ({
  blocks: [
    { type: "h2", text: "ماذا تخبرك هذه الحاسبة" },
    {
      type: "p",
      text: "اختر النشاط، وأدخل وزنك والمدة التي مارسته فيها، وستقدّر الحاسبة <b>السعرات المحروقة</b>. وتعرض رقمين: الإجمالي خلال تلك المدة، والسعرات الإضافية التي أضافها التمرين فوق ما كان جسمك سيحرقه أصلاً وهو في حالة راحة. والرقم الثاني هو الذي تستخدمه عندما تضيف التمرين إلى رصيدك اليومي من السعرات.",
    },
    { type: "h2", text: "طريقة حساب السعرات المحروقة" },
    {
      type: "p",
      text: "لكل نشاط <b>قيمة MET</b> (المكافئ الأيضي للنشاط): أي كم مرة يتطلب من الطاقة مقارنةً بالجلوس بهدوء. الجلوس في راحة يساوي 1 MET، والمشي السريع نحو 5، والجري بسرعة 10 كم/ساعة نحو 9. والقيم هنا مأخوذة من «الموسوعة الشاملة للأنشطة البدنية للبالغين 2024» (2024 Adult Compendium of Physical Activities)، وهي المرجع الذي يعتمده الباحثون لتحديد استهلاك الطاقة في الأنشطة.",
    },
    {
      type: "formula",
      items: [
        "السعرات المحروقة = MET × وزن الجسم (كغ) × الوقت (ساعات)",
        "الإضافي من التمرين = (MET − 1) × وزن الجسم (كغ) × الوقت (ساعات)",
      ],
    },
    { type: "h2", text: "مثال تطبيقي: كم سعرة يحرق المشي السريع نصف ساعة؟" },
    {
      type: "p",
      text: `شخص وزنه 70 كغ يمشي بسرعة (5.6–6.3 كم/ساعة، ${activityMet("walkBrisk")} MET) لمدة 30 دقيقة: ${activityMet("walkBrisk")} × 70 × 0.5 = <b>${kcal("walkBrisk", 70, 30)} سعرة</b>. ونحو 35 سعرة منها كانت ستُحرق وهو جالس على الأريكة، لذا أضاف المشي قرابة <b>${net("walkBrisk", 70, 30)} سعرة</b>.`,
    },
    { type: "h2", text: "السعرات المحروقة في 30 دقيقة حسب وزن الجسم" },
    {
      type: "table",
      head: ["النشاط", "MET", "60 كغ", "75 كغ", "90 كغ"],
      rows: [
        row("المشي المعتدل (4.5–5.5 كم/ساعة)", "walkModerate"),
        row("المشي السريع (5.6–6.3 كم/ساعة)", "walkBrisk"),
        row("صعود الدرج", "stairs"),
        row("الجري، نحو 10 كم/ساعة", "run10"),
        row("الجري، 12 كم/ساعة", "run12"),
        row("ركوب الدراجة بوتيرة معتدلة (19–22 كم/ساعة)", "bikeModerate"),
        row("تمارين الأثقال، 8–15 تكراراً", "weightsModerate"),
        row("تمارين HIIT، بجهد عالٍ", "hiit"),
        row("السباحة الحرة، بوتيرة بطيئة", "swimSlow"),
        row("كرة القدم، لعب ودّي", "football"),
        row("اليوغا، عام", "yoga"),
      ],
    },
    {
      type: "p",
      text: "الجسم الأثقل يحتاج إلى طاقة أكبر ليتحرك، لذا يحرق الشخص الأثقل سعرات أكثر في النشاط نفسه. والوقت مهم بقدر الشدة: ساعة من المشي السريع تحرق تقريباً ما تحرقه 30 دقيقة من الجري بسرعة 10 كم/ساعة.",
    },
    { type: "h2", text: "المشي أم الجري: السعرات المحروقة لكل كيلومتر" },
    {
      type: "p",
      text: `في الدقيقة الواحدة يحرق الجري أكثر بكثير. أما لكل كيلومتر فالفرق أصغر: عند وزن 70 كغ، يحرق كيلومتر واحد من المشي السريع (نحو 10 دقائق) قرابة ${kcal("walkBrisk", 70, 10)} سعرة، بينما يحرق كيلومتر من الجري بسرعة 10 كم/ساعة (6 دقائق) قرابة ${kcal("run10", 70, 6)} سعرة. فإن كان لديك وقت أكثر من الطاقة، فالمشي لمسافة أطول يعطيك نتيجة مشابهة.`,
    },
    { type: "h2", text: "كم يحرق المشي من السعرات؟ حسب الكيلومترات والخطوات" },
    {
      type: "table",
      head: ["المسافة", "60 كغ", "75 كغ", "90 كغ"],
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
      text: "المشي بوتيرة عادية نحو 5 كم/ساعة، وطول الخطوة نحو 75 سم (خطوة الشخص الأطول أكبر، فيحتاج خطوات أقل للكيلومتر نفسه). الأرقام تشمل ما يحرقه الجسم في الراحة.",
    },
    { type: "h2", text: "كم يحرق المشي والجري في 15 و30 و60 دقيقة؟" },
    {
      type: "table",
      head: ["النشاط والمدة", "60 كغ", "75 كغ", "90 كغ"],
      rows: [
        timeRow("المشي، 15 دقيقة", "walkModerate", 15),
        timeRow("المشي، 30 دقيقة", "walkModerate", 30),
        timeRow("المشي، ساعة", "walkModerate", 60),
        timeRow("الجري 10 كم/ساعة، 15 دقيقة", "run10", 15),
        timeRow("الجري 10 كم/ساعة، 30 دقيقة", "run10", 30),
        timeRow("الجري 10 كم/ساعة، ساعة", "run10", 60),
      ],
    },
    { type: "h2", text: "هل تأكل السعرات التي أحرقتها في التمرين؟" },
    {
      type: "p",
      text: "إذا كان هدفك من السعرات يفترض أصلاً مستوى نشاط معيناً، مثل قيمة <tdee>TDEE</tdee> محسوبة لتمرين متوسط، فتمارينك محتسبة مسبقاً، وإضافتها مرة أخرى تعني احتسابها مرتين. أما إذا كان هدفك يفترض أنك قليل الحركة، فمن المعقول أن تضيف جزءاً من السعرات الإضافية. ويضيف كثيرون نصفها فقط، لأن كل تقدير للسعرات المحروقة، سواء من حاسبة أو من ساعة ذكية، قد يكون غير دقيق.",
    },
    { type: "h2", text: "ما مدى دقة هذه الحاسبة؟" },
    {
      type: "ul",
      items: [
        "قيم MET متوسطات قيست لدى مجموعات من البالغين. وقد يكون حرقك الفعلي أعلى أو أقل بحسب لياقتك وأسلوب أدائك وطبيعة الأرض وتركيب جسمك.",
        "تفترض المعادلة معدل راحة قدره 1 سعرة لكل كغ في الساعة. ومن كان معدل الراحة لديه أقل من ذلك، وهم غالباً كبار السن أو قصار القامة، فسيحرق أقل قليلاً مما يظهر.",
        "الشدة هي أكبر مجهول: فحصة جيم «عامة» قد تعني أشياء مختلفة تماماً. اختر الخيار الأقرب إلى مدى الجهد الذي بذلته فعلاً.",
        "الساعات الرياضية تقدّر أيضاً، غالباً من معدل ضربات القلب، وكثيراً ما تختلف الأجهزة فيما بينها. اعتبر أي رقم منفرد دليلاً تقريبياً لا قياساً دقيقاً.",
      ],
    },
    {
      type: "p",
      text: "لترى كيف يتناسب التمرين مع هدفك، اعرف سعرات الثبات اليومية لديك بـ<tdee>حاسبة TDEE</tdee>، ثم حدّد هدفك بـ<deficit>حاسبة العجز في السعرات</deficit>.",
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
      question: "كم سعرة يحرق المشي نصف ساعة؟",
      answer: `يعتمد ذلك على وزنك ووتيرتك. بالمشي السريع (5.6–6.3 كم/ساعة) يحرق شخص وزنه 60 كغ نحو ${kcal("walkBrisk", 60, 30)} سعرة، وشخص وزنه 90 كغ نحو ${kcal("walkBrisk", 90, 30)} سعرة في 30 دقيقة، شاملةً سعرات الراحة.`,
    },
    {
      question: "كم سعرة حرارية تحرق في الجري؟",
      answer: `الجري بسرعة نحو 10 كم/ساعة يساوي ${activityMet("run10")} MET: أي قرابة ${kcal("run10", 70, 30)} سعرة في 30 دقيقة لشخص وزنه 70 كغ. والجري الأسرع يحرق أكثر في الدقيقة.`,
    },
    {
      question: "ما هو MET؟",
      answer:
        "MET (المكافئ الأيضي للنشاط) يقارن استهلاك النشاط للطاقة بالجلوس بهدوء، الذي يساوي 1 MET. فالنشاط الذي قيمته 5 MET يستهلك نحو خمسة أضعاف طاقة الراحة.",
    },
    {
      question: "لماذا تعرض ساعتي رقماً مختلفاً؟",
      answer:
        "تقدّر الساعات السعرات من معدل ضربات القلب والحركة وبياناتك الشخصية، بينما تستخدم هذه الحاسبة متوسطات قيم MET. وكلاهما تقدير، وكثيراً ما يختلفان بفارق ملحوظ. والالتزام بطريقة واحدة باستمرار أنفع من مطاردة رقم دقيق.",
    },
    {
      question: "هل تحرق تمارين الأثقال في الجيم سعرات كثيرة؟",
      answer: `أقل من معظم تمارين الكارديو في الدقيقة: الحصة المعتادة من 8–15 تكراراً تساوي ${activityMet("weightsModerate")} MET، أي نحو ${kcal("weightsModerate", 75, 60)} سعرة في الساعة عند وزن 75 كغ. وقيمتها الأساسية في بناء العضلات والحفاظ عليها، خاصةً وأنت في عجز في السعرات.`,
    },
  ],
});
