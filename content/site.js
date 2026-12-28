/* =========================================================================
   SITE SETTINGS — your name, contact links, CV, experience, tools.
   Edit the values between quotes. Every text field has an English (en)
   and Arabic (ar) version. Leave a link as "" to hide it on the site.
   ========================================================================= */
window.PORTFOLIO = window.PORTFOLIO || {};

PORTFOLIO.site = {
  name: { en: "Asma Othman", ar: "أسماء عثمان" },
  role: { en: "Art Director · Senior Graphic Designer", ar: "آرت دايركتور · مصممة جرافيك أولى" },
  location: { en: "Saudi Arabia", ar: "المملكة العربية السعودية" },
  since: 2019, // first year of professional work (used in the hero slug line)

  // The website address after you publish it (used for social sharing previews).
  // Example for GitHub Pages: "https://your-username.github.io"
  url: "",

  // ---- Contact --------------------------------------------------------------
  email: "asmastudio33@gmail.com",
  links: {
    behance: "https://www.behance.net/AsmaaOthman",
    instagram: "https://www.instagram.com/asmaothman.creative/",
    linkedin: "https://www.linkedin.com/in/asmaaothman/",

    whatsapp: "https://wa.me/966539695923",
  },

  // ---- CV -------------------------------------------------------------------
  // Put your PDF in assets/cv/ and write its path here, e.g. "assets/cv/Asma-Othman-CV.pdf".
  // While this is "", the About page shows a "CV available on request" note instead of a broken link.
  cv: "assets/cv/Asmaa-Othman-CV.pdf",

  // ---- Home page copy -------------------------------------------------------
  headline: {
    en: "I develop ideas into clear visual directions, brand identities and campaigns—from concept through execution.",
    ar: "أطوّر الأفكار إلى اتجاهات بصرية واضحة وهويات وحملات، من الفكرة حتى التنفيذ.",
  },
  intro: {
    en: "From the idea and creative direction to execution and motion. Seven years designing for brands across Saudi Arabia, the Gulf, Egypt and Turkey.",
    ar: "من الفكرة والاتجاه الإبداعي إلى التنفيذ والموشن. سبع سنوات من التصميم لعلامات في السعودية والخليج ومصر وتركيا.",
  },

  // ---- The three big cases on the home page ---------------------------------
  // slug = the project, image = the picture to show, idea = one or two lines about the thinking.
  homeLeads: [
    { slug: "icon-real-estate", image: "assets/work/icon-real-estate/home-wide.webp", phone: "assets/work/icon-real-estate/home-phone.webp", idea: {
      en: "Night-blue skies, warm window light and gold type: every building is shown at the moment it looks most like a home worth owning.",
      ar: "سماء زرقاء ليلية، وإضاءة نوافذ دافئة، وخط ذهبي: كل مبنى يظهر في اللحظة التي يبدو فيها بيتًا يستحق الامتلاك." } },
    { slug: "q-ai-ad", image: "assets/work/q-ai-ad/cover.webp", idea: {
      en: "An empty fridge is a small domestic crisis, so I shot it like one: a horror film where Q is the rescuer.",
      ar: "الثلاجة الفاضية أزمة بيتية صغيرة، فصوّرتها كأزمة: فيلم رعب، وQ هو المنقذ." } },
    { slug: "safari", image: "assets/work/safari/drive-through.webp", idea: {
      en: "The journey: every cup is the end of a long road from the farm, and the dune-and-sun symbol tells that story.",
      ar: "الرحلة: كل كوب هو نهاية طريق طويل من المزرعة، ورمز الكثبان والشمس يحكي القصة نفسها." } },
  ],

  // ---- Rotating gallery on the home page (project slugs, in order) ----------
  // Each one uses the small picture assets/thumbs/<slug>.webp (660 x 880, the whole design in view).
  homeRing: ["dallah-sukkar", "icaur-v27", "infographics", "rashf", "chillpop", "al-fareed", "print-collection", "club-925", "wasabi", "ai-national-day", "zeina", "visory", "caredrive"],

  // Covers on the Work page: assets/cards/<slug>.webp and its size [width, height].
  // Each one keeps its own shape, so nothing is cropped.
  // The order here is the order on the Work page.
  cards: {
    "icon-real-estate": [1500, 664],
    "rashf": [900, 1200],
    "icaur-v27": [900, 1200],
    "q-ai-ad": [1500, 912],
    "infographics": [1500, 881],
    "caredrive": [1500, 844],
    "safari": [900, 1200],
    "dallah-sukkar": [900, 1200],
    "q-genie": [1280, 720],
    "al-fareed": [1500, 881],
    "zeina": [1500, 822],
    "chillpop": [900, 1200],
    "wasabi": [900, 1200],
    "visory": [1500, 839],
    "print-collection": [1500, 844],
    "motion-editing": [1500, 881],
    "ai-national-day": [900, 1200],
    "club-925": [900, 1200],
    "piattino": [1333, 738],
    "logo-collection": [1500, 1029]
  },

  // Short, light clips for the home page strip: full video -> file name in assets/previews/.
  // A video that is not listed here simply plays its full file.
  videoPreviews: {
    "assets/work/q-ai-ad/film-hq.mp4": "q-ai-ad-film-hq",
    "assets/work/q-genie/film.mp4": "q-genie-film",
    "assets/work/al-fareed/film.mp4": "al-fareed-film",
    "assets/work/ai-national-day/film.mp4": "ai-national-day-film",
    "assets/work/icon18-reels/montage.mp4": "icon18-reels-montage",
    "assets/work/icon18-reels/reel.mp4": "icon18-reels-reel",
    "assets/work/icon18-reels/seven-reasons.mp4": "icon18-reels-seven-reasons",
    "assets/work/icon-films/ad-30s.mp4": "icon-films-ad-30s",
    "assets/work/icon-films/icon19.mp4": "icon-films-icon19",
    "assets/work/icon-films/every-home.mp4": "icon-films-every-home",
    "assets/work/icon-films/national-day.mp4": "icon-films-national-day",
    "assets/work/icon-films/new-project.mp4": "icon-films-new-project"
  },

  // ---- About page -----------------------------------------------------------
  about: {
    en: [
      "I design brand identities, advertising and social campaigns, print, and motion for companies across Saudi Arabia and the Gulf. My work starts with the brief and the audience, and only then with the visuals.",
      "Over seven years I have moved from agency production to leading the visual direction of brands: building identity systems, setting campaign looks, and keeping every touchpoint consistent. I work comfortably in Arabic and English, and I use AI tools to explore ideas faster while keeping the final craft in my own hands. On Higgsfield AI I create full ad films: generating scenes, turning images into video, directing cinematic camera moves and motion, then finishing the edit myself.",
    ],
    ar: [
      "أصمّم الهويات البصرية والحملات الإعلانية وحملات السوشيال ميديا والمطبوعات والموشن لشركات في السعودية والخليج. شغلي يبدأ من البريف والجمهور، وبعدها يجي الشكل.",
      "خلال سبع سنوات انتقلت من التنفيذ داخل الوكالات إلى قيادة الاتجاه البصري للعلامات: بناء أنظمة الهوية، وتحديد شكل الحملات، والحفاظ على اتساق كل نقطة تواصل. أشتغل بالعربي والإنجليزي بنفس الراحة، وأستخدم أدوات الذكاء الاصطناعي لاستكشاف الأفكار أسرع، مع إبقاء الحرفة النهائية بين يديّ. وعلى منصة Higgsfield AI أصنع أفلامًا إعلانية كاملة: أولّد المشاهد، وأحوّل الصور إلى فيديو، وأوجّه حركة الكاميرا السينمائية وحركة العناصر، ثم أنهي المونتاج بنفسي.",
    ],
  },
  quote: {
    en: "Good design is not just seen. It is felt.",
    ar: "التصميم الجيد لا يُرى فقط، بل يُحَسّ.",
  },

  // Core services shown first on the home page.
  services: [
    { en: "Art Direction", ar: "الإدارة الفنية" },
    { en: "Brand Identity & Visual Systems", ar: "الهوية البصرية وأنظمتها" },
    { en: "Advertising & Marketing Campaigns", ar: "الحملات الإعلانية والتسويقية" },
    { en: "Cross-platform Design: social, print, digital & packaging", ar: "التصميم عبر المنصات: سوشيال، مطبوعات، رقمي وتغليف" },
  ],

  // Smaller "additional skills" box under the services.
  skills: [
    { en: "UI/UX Design", ar: "تصميم واجهات وتجربة المستخدم" },
    { en: "AI-Assisted Design", ar: "التصميم بمساعدة الذكاء الاصطناعي" },
    { en: "Motion & Video Editing", ar: "الموشن والمونتاج" },
  ],


  // Brand names shown in the moving strip on the home page (all from projects in this portfolio).
  brands: ["ICON Real Estate", "Safari", "Rashf", "CareDrive", "Zeina", "Visory", "ChillPop", "iCAUR", "Dallah Sukkar", "Wasabi", "925 Club", "Piattino Café", "Synexcell", "YZDAD", "Gate A", "Koki's Beauty", "Bassem El-Bahkery", "Dating Boat", "Awen", "Brown House", "Khawalid", "Venue Hotel"],


  // Most recent first. Dates and cities from your CV.
  experience: [
    { years: "2025 — 2026", company: "Icon Real Estate", place: { en: "Saudi Arabia", ar: "السعودية" }, role: { en: "Senior Graphic Designer · Junior Art Director", ar: "مصممة جرافيك أولى · جونيور آرت دايركتور" },
      summary: { en: "Responsible for how ICON looks everywhere it appears, designing the work myself: social media, launch campaigns, print, sales material and video.", ar: "مسؤولة عن شكل ايكون في كل مكان تظهر فيه، مع تصميم الشغل بنفسي: السوشيال ميديا وحملات الإطلاق والمطبوعات ومواد المبيعات والفيديو." },
      highlights: [
        { en: "Built the brand's social media from scratch", ar: "أسّست السوشيال ميديا للعلامة من الصفر" },
        { en: "One visual system for every launch, ICON 18 to ICON 21", ar: "نظام بصري واحد لكل إطلاق، من ايكون 18 إلى ايكون 21" },
        { en: "Posts, stories, reels, print and sales material", ar: "منشورات وستوريز وريلز ومطبوعات ومواد مبيعات" },
      ] },
    { years: "Jun 2023 — Jun 2025", company: "Happenize", place: { en: "Dubai, UAE", ar: "دبي، الإمارات" }, role: { en: "Senior Graphic Designer · UI/UX Designer", ar: "مصممة جرافيك أولى · مصممة UI/UX" } },
    { years: "Oct 2021 — Dec 2022", company: "Montasher Sa", place: { en: "Riyadh, Saudi Arabia", ar: "الرياض، السعودية" }, role: { en: "Branding Designer", ar: "مصممة هويات" } },
    { years: "Oct 2020 — Jan 2021", company: "Ektsap", place: { en: "Istanbul, Turkey", ar: "إسطنبول، تركيا" }, role: { en: "Graphic Designer", ar: "مصممة جرافيك" } },
    { years: "Jul 2020 — Nov 2020", company: "Emedia", place: { en: "Al Ain, UAE", ar: "العين، الإمارات" }, role: { en: "Graphic Designer", ar: "مصممة جرافيك" } },
    { years: "Apr 2020 — Sep 2021", company: "Joury Media", place: { en: "Mansoura, Egypt", ar: "المنصورة، مصر" }, role: { en: "Graphic Designer", ar: "مصممة جرافيك" } },
    { years: "Nov 2019 — Mar 2020", company: "Hunter", place: { en: "Mansoura, Egypt", ar: "المنصورة، مصر" }, role: { en: "Graphic Designer", ar: "مصممة جرافيك" } },
  ],

  education: {
    years: "2017 — 2022",
    title: { en: "Bachelor of Applied Arts", ar: "بكالوريوس الفنون التطبيقية" },
    detail: { en: "Graphic & Advertising Department", ar: "قسم الجرافيك والإعلان" },
  },

  languages: [
    { name: { en: "Arabic", ar: "العربية" }, level: { en: "Native", ar: "اللغة الأم" } },
    { name: { en: "English", ar: "الإنجليزية" }, level: { en: "Working language for design", ar: "لغة عمل في التصميم" } },
  ],

  tools: ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Adobe After Effects", "Adobe Premiere Pro", "Figma", "ChatGPT", "Adobe Firefly", "Midjourney", "Microsoft Copilot", "Canva AI", "Higgsfield AI"],

  portrait: "assets/work/about/portrait-2.webp",
  heroPhoto: "assets/work/about/portrait-2.webp", // large photo on the home page
};
