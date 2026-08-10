/**
 * ملف المحتوى — كل ما تريد تعديله موجود هنا فقط.
 * ✏️ = مكان يُنصح بتعديله.
 */

export const CONFIG = {
  // ── الأساسيات ─────────────────────────────────────────────
  name: "أحمد البارودي", // ✏️ الاسم كما يظهر في الصفحة
  firstName: "أحمد",
  birthDate: "1998-08-10", // ✏️ تاريخ الميلاد YYYY-MM-DD (يُحسب منه العدّاد والعمر)
  from: "أحمد يونس", // ✏️ اسمك (يظهر في التوقيع والتذييل)
  tagline: "صُحبتي الصالحة.. وأخي الذي أُحب.", // ✏️
  closing: "كلُّ عامٍ وأنتَ أقربُ إلى ما تُحبّ، وأبعدُ عن كلِّ ما يُتعبك.", // ✏️

  arabicNumerals: true, // أرقام عربية (٠١٢٣) بدل (0123)
  candles: 7, // عدد الشموع على الكعكة (٣ إلى ١٢ يبدو أجمل)

  // ── نشيد الخلفية ──────────────────────────────────────────
  // لا يُشغَّل ولا يُحمَّل إلا بعد ضغط الزر العائم في أسفل الصفحة.
  music: {
    // «يا رفيق الروح» — أنشودة عن الصديق بدون موسيقى
    youtube: "FMops5mDzhY",
    //
    // ✏️ بدائل مُتحقَّق من وجودها — استبدل المعرّف أعلاه بأيّها:
    //   nTuDGn3Zhn8  «أروع نشيد عن الصديق» — فيصل غلام (بدون موسيقى ولا إيقاع)
    //   ojpoXhXbFMI  «تبسم تراني بقربك أنا» — أنشودة عن الصداقة
    //   lD5MHEUq9Kw  «كلمات عن الصداقة والأخوة في الله»
    //   Z90jjZsHeRw  «أنشودة عن الصديق — حبٌّ وشوقٌ وحنين»
    //
    src: "", // أو ملف محلي: 'assets/audio/nasheed.mp3' (أدوم من يوتيوب)
    volume: 0.35,
  },

  // ── الرسالة ───────────────────────────────────────────────
  // ✏️ اكتب رسالتك… كل عنصر في المصفوفة = فقرة.
  letter: [
    "أخي أحمد،",
    "قبل كل شيء، أريد أن أشكرك. على كل حب بادلتني إياه، وعلى كل اهتمام واعتناء لم أطلبهما منك يومًا. كنت حنوناً كريم الأخلاق وتقف بقربي دون أن تنتظر أي شيء يجزيك على ذلك، ودون أن تجعلني خجولاً منك..",
    "أحبك في الله، وأقولها لك مراراً وتكراراً. وجودك في حياتي نعمة من الله، أحمده عليها كما أحمده على كل خير أعطانيه.",
    "أنت صحبتي الصالحة. أسأل الله أن يبقينا على حبه، وأن يجمعنا تحت ظل عرشه.",
    "كلُّ عامٍ وأنتَ بخير يا أطيبَ ما في هذه الدنيا.",
  ],
  letterSign: "أخوك أحمد", // ✏️

  // ── الذكريات (الصور) ──────────────────────────────────────
  // ٣٣ صورة مرتّبة زمنيًا (أيار ٢٠٢٤ ← حزيران ٢٠٢٦). التواريخ مأخوذة من الصور نفسها.
  // ✏️ title و note فارغان عمدًا: اكتب عنوانًا لأي صورة لها قصّة، واتركها فارغة
  //    فتظهر الصورة وحدها بلا تعليق (والتاريخ يظهر في العارض على أي حال).
  //    featured: true تجعل الصورة تأخذ مساحة ٢×٢. لحذف صورة: احذف سطرها.
  memories: [
    {
      src: "assets/img/photos/01.jpg",
      date: "2024-05-08",
      title: "",
      note: "",
      featured: true,
    },
    {
      src: "assets/img/photos/02.jpg",
      date: "2024-05-16",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/03.jpg",
      date: "2024-05-18",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/04.jpg",
      date: "2024-05-23",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/05.jpg",
      date: "2024-05-23",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/06.jpg",
      date: "2024-05-24",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/07.jpg",
      date: "2024-06-16",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/08.jpg",
      date: "2024-08-03",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/09.jpg",
      date: "2024-08-19",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/10.jpg",
      date: "2024-09-03",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/11.jpg",
      date: "2024-09-07",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/12.jpg",
      date: "2024-09-07",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/13.jpg",
      date: "2024-09-15",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/14.jpg",
      date: "2024-10-21",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/15.jpg",
      date: "2024-10-22",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/16.jpg",
      date: "2024-10-23",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/17.jpg",
      date: "2024-10-25",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/18.jpg",
      date: "2025-04-19",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/19.jpg",
      date: "2025-06-01",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/20.jpg",
      date: "2026-02-16",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/21.jpg",
      date: "2026-02-17",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/22.jpg",
      date: "2026-02-25",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/23.jpg",
      date: "2026-03-05",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/24.jpg",
      date: "2026-03-28",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/25.jpg",
      date: "2026-03-28",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/26.jpg",
      date: "2026-03-28",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/27.jpg",
      date: "2026-03-31",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/28.jpg",
      date: "2026-03-31",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/29.jpg",
      date: "2026-06-28",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/30.jpg",
      date: "2026-06-28",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/31.jpg",
      date: "2026-06-28",
      title: "",
      note: "",
    },
    {
      src: "assets/img/photos/32.jpg",
      date: "2026-06-28",
      title: "",
      note: "",
    },
    { src: "assets/img/photos/33.jpg", date: "", title: "", note: "" },
  ],

  // ── الدعوات ───────────────────────────────────────────────
  // ✏️ أضف أو عدّل ما تشاء.
  duas: [
    "الله يجبر قلبك وخاطرك",
    "الله يعطيك ليرضيك",
    "الله يجعلك من عباده الصالحين",
    "الله يبعتلك زوجة صالحة تسر قلبك وخاطرك.",
    "الله يخليلك أمك وأبوك ويكسبك رضاهم ويمتعك فيهم.",
    "الله يكتب أجرك ويجزيك عني كل كل الخير.",
  ],
};
