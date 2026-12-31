/* =========================================================================
   PROJECTS — every project on the site lives in this one list.

   • The order here is the order on the Work page.
   • featured: true  → also shown on the home page (keep it to about 6).
   • category must be one of the keys in PORTFOLIO.categories below.
   • year: leave "" if you don't want a year shown.
   • Images go in assets/work/<slug>/ — see README.md, "Replacing images".
   • The images now on the site were cut from your portfolio PDF, so they are
     lower resolution than your originals. Swap in full-size exports when you can.
   • Case-study text was drafted from the descriptions in your portfolio PDF.
     Read every project and correct anything that isn't exactly right.

   To add a project: copy the TEMPLATE at the bottom of this file, paste it
   into the list, change the slug (no spaces) and fill in the fields.
   ========================================================================= */
window.PORTFOLIO = window.PORTFOLIO || {};

PORTFOLIO.categories = {
  "brand-identity": { en: "Brand Identity", ar: "هوية بصرية" },
  "real-estate": { en: "Real Estate Marketing", ar: "تسويق عقاري" },
  "advertising": { en: "Advertising Campaigns", ar: "حملات إعلانية" },
  "social-media": { en: "Social Media Design", ar: "تصميم سوشيال ميديا" },
  "motion": { en: "Motion & Video Editing", ar: "موشن ومونتاج" },
  "editorial-print": { en: "Editorial & Print", ar: "تصميم تحريري ومطبوعات" },
  "ai-video": { en: "AI Video Creation", ar: "صناعة الفيديو الإعلاني بالـ AI" },
};

PORTFOLIO.projects = [
  /* ------------------------------------------------------------- KYU · HORROR STORY */
  {
    slug: "q-ai-ad",
    sector: { en: "Ad campaign · Saudi shopping app", ar: "حملة إعلانية · تطبيق تسوق سعودي" },
    oneLine: { en: "An ad campaign that casts Q as the rescuer in life’s awkward moments, starting with the empty fridge.", ar: "حملة إعلانية تقدّم كيو كالمنقذ في المواقف الصعبة، وأولها الثلاجة الفارغة." },
    selfInitiated: true,
    featured: true,
    category: "ai-video",
    year: "2026",
    title: { en: "Q · Horror Story Campaign", ar: "كيو · حملة لا تخلّي السالفة رعب" },
    client: { en: "Q, Saudi shopping app", ar: "كيو، تطبيق تسوق سعودي" },
    summary: {
      en: "A different kind of campaign for Q, the Saudi shopping app known for the lowest prices, legendary in-store offers and fast delivery to your door, with Qur, its smart assistant, helping you shop. Instead of shouting another offer, the campaign grabs attention with a moment everyone recognises and positions Q as the rescuer when things go wrong at home. The hero film plays an empty fridge as a horror story: the wife opens it, a monster shadow rises behind the husband who is busy gaming, and Q saves the evening with one order, a notification, the courier at the door and a wink. The same idea runs across the campaign: the main film, cutdowns for YouTube and social, and a key visual adapted for billboards, mall screens and bus shelters. I wrote the concept and script, directed every AI-generated shot, built the sound and the edit, and designed the campaign typography.",
      ar: "حملة مختلفة لكيو، تطبيق التسوق السعودي المعروف بأقل الأسعار وعروض المحل الأسطورية والتوصيل السريع حتى باب البيت، ومساعده الذكي «كيور» الذي يساعدك في التسوق. بدل الصراخ بعرض جديد، تشدّ الحملة الانتباه بموقف كل بيت يعرفه، وتقدّم كيو كالمنقذ عندما تتعقد الأمور في البيت. الفيلم الرئيسي يحكي الثلاجة الفارغة كقصة رعب: الزوجة تفتحها، وظل وحش يظهر خلف الزوج المشغول باللعب، وكيو ينقذ السهرة بطلب واحد، وإشعار، والمندوب على الباب، وغمزة. الفكرة نفسها تمتد عبر الحملة كلها: الفيلم الرئيسي، ونسخ قصيرة ليوتيوب والسوشيال، وبوستر رئيسي متكيّف للبيلبوردات وشاشات المولات ومحطات الباص. كتبت الفكرة والسكريبت، ووجّهت كل لقطة مولّدة بالذكاء الاصطناعي، وبنيت الصوت والمونتاج، وصممت تايبوغرافي الحملة.",
    },
    cover: "assets/work/q-ai-ad/cover.webp",
    coverAlt: { en: "Key visual: a husband gaming on the sofa and his wife standing with arms crossed, a monster shadow on the wall behind them, with the line “Don’t let it turn into a horror story · Leave it to Q”", ar: "البوستر الرئيسي: الزوج يلعب على الكنبة والزوجة واقفة مكتّفة يديها، وظل وحش على الجدار خلفهما، مع جملة «لا تخلّي السالفة رعب · خلّها على كيو»" },
    services: [{ en: "Concept & script", ar: "الفكرة والسكريبت" }, { en: "Art direction", ar: "الإدارة الفنية" }, { en: "AI video direction (Higgsfield AI)", ar: "إخراج الفيديو بالذكاء الاصطناعي (Higgsfield AI)" }, { en: "Edit & sound design", ar: "المونتاج وتصميم الصوت" }, { en: "Campaign typography & out-of-home", ar: "تايبوغرافي الحملة والإعلانات الخارجية" }],
    palette: ["#0E2236", "#2EC4C0", "#F4F1EA", "#1B1B1F"],
    sections: {
      brief: {
        en: "Build a campaign for Q, the Saudi shopping app for groceries and daily needs, that stops people scrolling and driving past, and makes Q the brand they think of when something goes wrong at home. Q already sells itself on the lowest prices, legendary in-store offers, buy-one-get-one-free deals and fast delivery to your door, so the campaign had to own something an offer cannot: the moment itself. A second goal: prove a full campaign can be concepted, directed and finished with AI, without a crew, a set or actors.",
        ar: "حملة لكيو، تطبيق التسوق السعودي للمقاضي والاحتياجات اليومية، توقّف الناس وهم يتصفحون الجوال أو يقودون في الطريق، وتجعل كيو أول اسم يخطر ببالهم عندما يحدث خلل في البيت. كيو يبيع نفسه أصلًا بأقل الأسعار وعروض المحل الأسطورية وعروض ١+١ مجانًا والتوصيل السريع حتى باب البيت، فكان على الحملة أن تمتلك ما لا يقدر عليه العرض: الموقف نفسه. وهدف آخر: إثبات أن حملة كاملة يمكن تنفيذها فكرة وإخراجًا بالذكاء الاصطناعي دون فريق تصوير أو موقع تصوير أو ممثلين.",
      },
      concept: {
        en: "“Don’t let it turn into a horror story, leave it to Q.” An empty fridge is a small domestic crisis, so I shot it like one: the wife opens the fridge, the music drops, and a monster shadow rises on the wall behind the husband, who is still gaming with his headphones on. The genre does the selling. When he finally sees it, he orders on Q, the doorbell rings, and the horror turns back into a normal, happy evening. Q is the rescuer, and the platform is built to carry more of these awkward moments in later executions.",
        ar: "«لا تخلّي السالفة رعب، خلّها على كيو». الثلاجة الفارغة أزمة بيتية صغيرة، فصوّرتها كأزمة: الزوجة تفتح الثلاجة، تتوقف الموسيقى، ويظهر ظل وحش على الجدار خلف الزوج الذي ما زال يلعب والسماعة على أذنه. نوع الفيلم نفسه هو الذي يبيع. وعندما ينتبه، يطلب من كيو، الجرس يرن، والرعب يرجع سهرة عادية سعيدة. كيو هو المنقذ، والفكرة مصممة لتستوعب مواقف صعبة أخرى في إعلانات قادمة.",
      },
      strategy: {
        en: "Shopping apps all shout the same thing: offers, low prices, fast delivery. Q is already strong on all three, with the lowest prices, legendary in-store offers and buy-one-get-one-free deals, so competing on the offer would just add noise. The campaign breaks the pattern with an unexpected genre that grabs attention, and a single role for the brand: the rescuer in a tough moment. Owning a situation instead of a feature makes Q easier to remember, and it sits naturally next to Qur, the smart assistant that already helps people shop and reminds them before their groceries run out. The structure is built for YouTube: a hook in the first three seconds (an empty fridge and a shocked face), tension in the middle, and the product arriving as the hero that solves it. The app is shown working (browse, order, “your order has arrived”) so the benefit is seen, not claimed, and the brand and line sit alone on the end card. The same scene, with the wife now in frame and the monster’s shadow over both of them, became the key visual and was adapted for highway billboards, mall facade screens, digital totems and bus shelters, so the outdoor and the film tell one story.",
        ar: "تطبيقات التسوق كلها تصرخ بالكلام نفسه: عروض وأقل أسعار وتوصيل سريع. وكيو قوي أصلًا في الثلاثة، بأقل الأسعار وعروض المحل الأسطورية وعروض ١+١ مجانًا، فالمنافسة على العرض كانت ستصبح مجرد ضجيج. الحملة تكسر النمط بنوع غير متوقع يشد الانتباه، ودور واحد للعلامة: المنقذ في الموقف الصعب. امتلاك موقف بدل ميزة يجعل كيو أسهل في التذكّر، ويناسب «كيور»، المساعد الذكي الذي يساعد الناس أصلًا على التسوق ويذكّرهم بالمقاضي قبل أن تنتهي. البناء مصمم ليوتيوب: هوك في أول 3 ثواني (ثلاجة فارغة ووجه مصدوم)، توتر في المنتصف، والمنتج يدخل كبطل يحلّ المشكلة. التطبيق ظاهر وهو يعمل (تصفّح، طلب، «وصلنا طلبك!») حتى تُرى الفائدة لا تُقال، والعلامة والجملة وحدهما في الكادر الختامي. ونفس المشهد، والزوجة في الكادر وظل الوحش فوقهما معًا، أصبح البوستر الرئيسي وتكيّف لبيلبوردات الطرق وشاشات واجهات المولات والتوتمات الرقمية ومحطات الباص، حتى يحكي الإعلان الخارجي والفيلم القصة نفسها.",
      },
      visual: {
        en: "Two worlds, two lights: horror in cold blue and hard shadow, the solution in warm daylight. The monster is only ever a shadow, so it stays funny rather than frightening. The app UI and end card share the brand’s teal and deep navy, and the end-card lettering is a hand-styled Arabic headline with the brand name picked out in teal.",
        ar: "عالمان بإضاءتين: الرعب بالأزرق البارد والظل القاسي، والحل بضوء النهار الدافئ. الوحش ظل فقط طوال الوقت، حتى يبقى مضحكًا لا مخيفًا. واجهة التطبيق والكادر الختامي بنفس الفيروزي والكحلي الغامق للعلامة، وعنوان الختام بخط عربي مرسوم يدويًا مع اسم العلامة بالفيروزي.",
      },
      development: {
        en: "Script and shot list, then reference frames to lock the characters, the kitchen and the living room. Each shot was generated on Higgsfield AI from those references, so faces and wardrobe stay consistent, then animated with image-to-video. I designed the app screens shown on the phone, built the sound in separate stems (dialogue, music, effects and ambience) for a clean final mix, and went through about eleven rounds of edit, grade and sound revisions to the final 36-second 16:9 master.",
        ar: "سكريبت وقائمة لقطات، ثم صور مرجعية لتثبيت الشخصيات والمطبخ والصالة. كل لقطة وُلّدت على Higgsfield AI من هذه المراجع حتى تبقى الوجوه والملابس ثابتة، ثم حُرّكت بتحويل الصورة إلى فيديو. صممت شاشات التطبيق الظاهرة على الجوال، وبنيت الصوت في مسارات منفصلة (حوار، موسيقى، مؤثرات، أجواء) لميكس نهائي نظيف، ومررت بحوالي 11 جولة تعديل في المونتاج والألوان والصوت حتى الماستر النهائي 36 ثانية بمقاس 16:9.",
      },
      role: {
        en: "Concept, script and storyboard; art direction; AI image and video direction; app screen design; edit and sound design; campaign typography and out-of-home adaptations.",
        ar: "الفكرة والسكريبت والستوري بورد، والإدارة الفنية، وإخراج الصور والفيديو بالذكاء الاصطناعي، وتصميم شاشات التطبيق، والمونتاج وتصميم الصوت، وتايبوغرافي الحملة ونسخ الإعلانات الخارجية.",
      },
    },
    deliverables: [
      { en: "36-second main ad (16:9, YouTube)", ar: "إعلان رئيسي 36 ثانية (16:9، يوتيوب)" },
      { en: "15-second cutdown and 6-second bumper", ar: "نسخة 15 ثانية وبامبر 6 ثواني" },
      { en: "9:16 and 4:5 versions for Reels and feed", ar: "نسخ 9:16 و4:5 للريلز والفيد" },
      { en: "Key visual and out-of-home adaptations (billboard, mall screens, bus shelter)", ar: "البوستر الرئيسي ونسخ الإعلانات الخارجية (بيلبورد، شاشات مول، محطة باص)" },
      { en: "App screen design and end card", ar: "تصميم شاشة التطبيق والكادر الختامي" },
    ],
    gallery: [
      { type: "video", hero: true, src: "assets/work/q-ai-ad/film-hq.mp4", poster: "assets/work/q-ai-ad/cover.webp", caption: { en: "The final ad (36 s, 16:9)", ar: "الإعلان النهائي (36 ثانية، 16:9)" } },
      { src: "assets/work/q-ai-ad/cover.webp", wide: true, caption: { en: "Key visual: the campaign billboard and the ad’s cover", ar: "البوستر الرئيسي: بيلبورد الحملة وغلاف الإعلان" } },
      { src: "assets/work/q-ai-ad/ooh-mall.webp", wide: true, caption: { en: "Out-of-home: mall facade screen and digital totems", ar: "إعلانات خارجية: شاشة واجهة مول وتوتمات رقمية" } },
      { src: "assets/work/q-ai-ad/ooh-billboard.webp", caption: { en: "Highway billboard", ar: "بيلبورد على الطريق السريع" } },
      { src: "assets/work/q-ai-ad/ooh-busstop.webp", caption: { en: "Bus shelter, vertical layout", ar: "محطة باص، تصميم عمودي" } },
      { src: "assets/work/q-ai-ad/fridge.webp", caption: { en: "01 The hook: an empty fridge", ar: "01 الهوك: ثلاجة فارغة" } },
      { src: "assets/work/q-ai-ad/monster.webp", caption: { en: "02 The shadow grows behind him", ar: "02 الظل يكبر خلفه" } },
      { src: "assets/work/q-ai-ad/scream.webp", caption: { en: "03 Peak horror", ar: "03 ذروة الرعب" } },
      { src: "assets/work/q-ai-ad/husband.webp", caption: { en: "04 He finally notices", ar: "04 أخيرًا ينتبه" } },
      { src: "assets/work/q-ai-ad/app.webp", caption: { en: "05 The way out: one order on Q", ar: "05 المخرج: طلب واحد من كيو" } },
      { src: "assets/work/q-ai-ad/notify.webp", caption: { en: "06 “Your order has arrived!”", ar: "06 «وصلنا طلبك!»" } },
      { src: "assets/work/q-ai-ad/delivery.webp", caption: { en: "07 The courier at the door", ar: "07 المندوب على الباب" } },
      { src: "assets/work/q-ai-ad/wink.webp", caption: { en: "08 Back to normal, with a wink", ar: "08 عادت الأمور طبيعية، مع غمزة" } },
      { src: "assets/work/q-ai-ad/endcard.webp", wide: true, caption: { en: "End card: “Don’t let it turn into a horror story · Leave it to Q”", ar: "الكادر الختامي: «لا تخلّي السالفة رعب · خلّها على كيو»" } },
      { src: "assets/work/q-ai-ad/ref-frame.webp", wide: true, caption: { en: "Process: a reference frame used to lock characters and lighting", ar: "مراحل العمل: صورة مرجعية لتثبيت الشخصيات والإضاءة" } },
    ],
  },

  /* ------------------------------------------------------- KYU · KYUR THE GENIE */
  {
    slug: "q-genie",
    sector: { en: "AI ad · Qur smart assistant launch", ar: "إعلان بالذكاء الاصطناعي · إطلاق مساعد كيور الذكي" },
    oneLine: { en: "A 48-second AI ad that launches Qur, the smart assistant in the Q app: say what you need, and your order is ready.", ar: "إعلان 48 ثانية بالذكاء الاصطناعي يقدّم «كيور»، المساعد الذكي في تطبيق كيو: قل ما تحتاجه، ويُجهَّز طلبك." },
    selfInitiated: true,
    featured: false,
    category: "ai-video",
    year: "2026",
    title: { en: "Q · Qur the Genie", ar: "كيو · كيور الجني" },
    client: { en: "Q, Saudi shopping app", ar: "كيو، تطبيق تسوق سعودي" },
    summary: {
      en: "An ad that introduces Qur, the smart assistant inside Q, the Saudi shopping app. A woman in the desert finds a lamp, and the genie that rises from it turns her wish into a feast of groceries. Back home, the same thing happens for real: she tells Qur what she needs, and her order is ready. Qur already suggests products and reminds you about your groceries before they run out, so the genie is not just a metaphor: Qur is the real one. Every shot was generated and directed with AI.",
      ar: "إعلان يقدّم «كيور»، المساعد الذكي داخل كيو، تطبيق التسوق السعودي. امرأة في الصحراء تجد مصباحًا، والجني الذي يخرج منه يحوّل أمنيتها إلى كل أنواع المقاضي. وفي البيت يحدث الشيء نفسه فعليًا: تقول لكيور ما تحتاجه، ويُجهَّز طلبها. كيور يقترح أصلًا منتجات ويذكّرك بالمقاضي قبل أن تنتهي، فالجني ليس مجرد تشبيه: كيور هو الحقيقي. كل لقطة وُلّدت وأُخرجت بالذكاء الاصطناعي.",
    },
    cover: "assets/work/q-genie/genie.webp",
    coverAlt: { en: "A genie rising from a lamp in the desert in front of a woman", ar: "جني يخرج من المصباح في الصحراء أمام سيدة" },
    services: [{ en: "Concept & script", ar: "الفكرة والسكريبت" }, { en: "AI video direction (Higgsfield AI)", ar: "إخراج الفيديو بالذكاء الاصطناعي (Higgsfield AI)" }, { en: "Edit & sound design", ar: "المونتاج وتصميم الصوت" }],
    palette: ["#E9A25B", "#2EC4C0", "#1B1B1F", "#F4F1EA"],
    sections: {
      concept: {
        en: "“Your wish is my command.” Qur, Q’s smart assistant, could have been explained with a feature list, but the film borrows the oldest wish-granting story everyone already knows. The genie makes Qur’s promise instantly clear: you ask, it delivers. Then the film shows the real version, Qur inside the Q app turning a request into a ready order and a full fridge, the same assistant that suggests products and reminds you before your groceries run out.",
        ar: "«شبيك لبيك». كيور، المساعد الذكي في كيو، كان يمكن شرحه بقائمة مميزات، لكن الفيلم استعار أقدم حكاية أمنيات نعرفها جميعًا. الجني يوضّح وعد كيور في ثانية: تطلب، فيُنفَّذ. ثم يعرض الفيلم النسخة الحقيقية، كيور داخل تطبيق كيو يحوّل الطلب إلى طلب جاهز وثلاجة ممتلئة، وهو المساعد نفسه الذي يقترح منتجات ويذكّرك بالمقاضي قبل أن تنتهي.",
      },
      visual: {
        en: "Golden-hour desert and a turquoise genie that echoes Q’s teal, then a clean, bright kitchen for the real-world payoff, ending on the Q logo.",
        ar: "صحراء بضوء الغروب وجني فيروزي قريب من لون كيو، ثم مطبخ نظيف ومضيء للحظة الحقيقة، والنهاية على لوجو كيو.",
      },
      role: {
        en: "Concept, AI image and video direction on Higgsfield AI, edit and sound.",
        ar: "الفكرة، وإخراج الصور والفيديو بالذكاء الاصطناعي على Higgsfield AI، والمونتاج والصوت.",
      },
    },
    deliverables: [
      { en: "48-second Qur launch ad (16:9)", ar: "إعلان 48 ثانية لإطلاق كيور (16:9)" },
    ],
    gallery: [
      { type: "video", hero: true, src: "assets/work/q-genie/film.mp4", poster: "assets/work/q-genie/poster.webp", caption: { en: "The final ad (48 s, 16:9)", ar: "الإعلان النهائي (48 ثانية، 16:9)" } },
      { src: "assets/work/q-genie/lamp.webp", caption: { en: "01 The lamp", ar: "01 المصباح" } },
      { src: "assets/work/q-genie/genie.webp", caption: { en: "02 Your wish is my command", ar: "02 شبيك لبيك" } },
      { src: "assets/work/q-genie/order.webp", caption: { en: "03 The real genie: asking Qur", ar: "03 الجني الحقيقي: تطلب من كيور" } },
      { src: "assets/work/q-genie/fridge.webp", caption: { en: "04 A full fridge", ar: "04 ثلاجة ممتلئة" } },
    ],
  },

  /* ------------------------------------------------------ AL FAREED PERFUME */
  {
    slug: "al-fareed",
    sector: { en: "AI ad · Perfume", ar: "إعلان بالذكاء الاصطناعي · عطور" },
    oneLine: { en: "A 19-second AI product film for Al Fareed perfume: gold, heritage and Arabian nights.", ar: "فيلم منتج 19 ثانية بالذكاء الاصطناعي لعطر الفريد: ذهب وتراث وليالي عربية." },
    selfInitiated: true,
    featured: false,
    category: "ai-video",
    year: "2026",
    title: { en: "Al Fareed · Perfume Film", ar: "الفريد · فيلم العطر" },
    client: { en: "Al Fareed perfume", ar: "عطر الفريد" },
    summary: {
      en: "A vertical product film for Al Fareed, an oud perfume in a gold eight-sided bottle. The bottle moves through a carved wooden doorway, black-and-gold fabric, a palm-lined desert, a majlis and a moonlit square, so the scent is sold as a mood of luxury and heritage. Every shot was generated and directed with AI.",
      ar: "فيلم منتج عمودي لعطر الفريد، بزجاجته الذهبية ذات الثمانية أضلاع. الزجاجة تتنقل بين باب خشب منقوش، وقماش أسود وذهبي، وصحراء بالنخيل، ومجلس، وساحة تحت ضوء القمر، حتى يُباع العطر كإحساس بالفخامة والأصالة. كل لقطة وُلّدت وأُخرجت بالذكاء الاصطناعي.",
    },
    cover: "assets/work/al-fareed/cover.webp",
    coverAlt: { en: "The gold Al Fareed perfume bottle on stone with palm trees at sunset", ar: "زجاجة عطر الفريد الذهبي على حجر والنخيل وقت الغروب" },
    services: [{ en: "AI product film (Higgsfield AI)", ar: "فيلم منتج بالذكاء الاصطناعي (Higgsfield AI)" }, { en: "Art direction", ar: "الإدارة الفنية" }, { en: "Video editing", ar: "المونتاج" }],
    palette: ["#C9A24A", "#1A1410", "#6B4A2B", "#F3E6C8"],
    sections: {
      visual: {
        en: "Warm gold light on dark wood, Arabic patterns and night skies, so the bottle is always the brightest thing in frame.",
        ar: "ضوء ذهبي دافئ على خشب غامق ونقوش عربية وسماء ليلية، حتى تبقى الزجاجة أكثر ما يضيء في الكادر.",
      },
      role: {
        en: "Art direction, AI image and video direction on Higgsfield AI, and the final edit.",
        ar: "الإدارة الفنية، وإخراج الصور والفيديو بالذكاء الاصطناعي على Higgsfield AI، والمونتاج النهائي.",
      },
    },
    deliverables: [
      { en: "19-second product film (9:16)", ar: "فيلم منتج 19 ثانية (9:16)" },
    ],
    gallery: [
      { type: "video", src: "assets/work/al-fareed/film.mp4", poster: "assets/work/al-fareed/cover.webp", caption: { en: "The final film (19 s, 9:16)", ar: "الفيلم النهائي (19 ثانية، 9:16)" } },
      { src: "assets/work/al-fareed/fabric.webp", caption: { en: "Behind the carved door", ar: "خلف الباب المنقوش" } },
      { src: "assets/work/al-fareed/hand.webp", caption: { en: "Close-up: the octagonal bottle", ar: "كلوز أب: الزجاجة ذات الثمانية أضلاع" } },
      { src: "assets/work/al-fareed/night.webp", caption: { en: "In the majlis", ar: "في المجلس" } },
    ],
  },

  /* ---------------------------------------------------- ICON REAL ESTATE */
  {
    slug: "icon-real-estate",
    sector: { en: "Real estate · Jeddah", ar: "عقارات · جدة" },
    oneLine: { en: "Built the brand's social media from scratch and set one look for every launch, from ICON 18 to ICON 21.", ar: "أسّست السوشيال ميديا للعلامة من الصفر ووحّدت شكل كل إطلاق، من ايكون 18 إلى ايكون 21." },
    featured: true,
    category: "real-estate",
    year: "2026",
    title: { en: "ICON Real Estate", ar: "ايكون العقارية" },
    client: { en: "Icon Real Estate, Jeddah", ar: "ايكون العقارية، جدة" },
    summary: {
      en: "Art direction for a Saudi real estate developer. I built ICON's social media from the ground up and set one visual idea for every project: show each building at dusk, when it looks most like a home worth owning, in night blue, warm light and gold type. That one system now runs across posts, stories, reels, print and sales material, from ICON 18 to ICON 21.",
      ar: "إدارة فنية لمطوّر عقاري سعودي. أسّست حسابات ايكون على السوشيال ميديا من الصفر، ووضعت فكرة بصرية واحدة لكل المشاريع: كل مبنى يظهر وقت الغروب، في اللحظة التي يظهر فيها بيتًا يستحق أن يُسكن ويُمتلك، بالأزرق الليلي والإضاءة الدافئة والخط الذهبي. هذا النظام يعمل اليوم على المنشورات والستوريز والريلز والمطبوعات ومواد المبيعات، من ايكون 18 إلى ايكون 21.",
    },
    cover: "assets/work/icon-real-estate/home-wide.webp",
    coverAlt: { en: "Four ICON Real Estate launch designs for ICON 18, 20 and 21", ar: "أربعة تصاميم إطلاق لمشاريع ايكون 18 و20 و21" },
    services: [{ en: "Art direction", ar: "الإدارة الفنية" }, { en: "Social media set-up", ar: "تأسيس السوشيال ميديا" }, { en: "Launch campaigns", ar: "حملات الإطلاق" }, { en: "Brand consistency across media", ar: "توحيد شكل العلامة في كل مكان" }],
    palette: [],
    sections: {
      brief: {
        en: "Launch and sustain interest in new residential projects, and give the brand one recognisable look across every post, story and reel.",
        ar: "إطلاق مشاريع سكنية جديدة والحفاظ على اهتمام الناس بها، وأن يكون للعلامة شكل واحد يُعرف من أول نظرة في كل منشور وستوري وريل.",
      },
      concept: {
        en: "Night-blue skies, warm window light and gold type: the projects are always shown at the moment they look most like a home worth owning.",
        ar: "سماء زرقاء ليلية، ونور نوافذ دافئ، وخط ذهبي: المشاريع تظهر دائمًا في اللحظة التي تبدو فيها بيتًا يستحق أن يكون بيتك.",
      },
      strategy: {
        en: "Content is split into four roles (promotion, education, engagement and brand awareness) so the feed sells projects without feeling like a stream of ads.",
        ar: "قسّمت المحتوى إلى أربعة أدوار (ترويج، وتوعية، وتفاعل، ووعي بالعلامة) حتى يبيع الحساب المشاريع دون أن يبدو سلسلة إعلانات.",
      },
      visual: {
        en: "A fixed grid for the logo, headline and feature icons; Arabic display type set large in gold and white; architecture photographed or generated at dusk.",
        ar: "شبكة ثابتة لمكان الشعار والعنوان وأيقونات المميزات، وخط عربي كبير بالذهبي والأبيض، وصور معمارية وقت الغروب.",
      },
      development: {
        en: "Templates were built for project features, investment messages and Q&A posts, then extended into reels and motion for each launch.",
        ar: "بنيت قوالب لمميزات المشاريع ورسائل الاستثمار ومنشورات الأسئلة، ثم طوّرتها إلى ريلز وموشن مع كل إطلاق.",
      },
      audience: {
        en: "Two audiences in Jeddah: families looking for a home in a sought-after district, and investors looking for long-term value. Every post speaks to one of them.",
        ar: "جمهوران في جدة: عائلات تبحث عن بيت في حي مطلوب، ومستثمرون يبحثون عن قيمة على المدى الطويل. وكل منشور يخاطب أحدهما.",
      },
      role: {
        en: "Senior Graphic Designer and Junior Art Director for Icon Real Estate. I built the brand's social media presence from the ground up, and took ownership of how ICON looks everywhere it appears: social channels, launch campaigns, print, sales presentations and video. Every project, from ICON 18 to ICON 21, goes through one visual system, so the brand is recognised before the logo is read.",
        ar: "سينيور جرافيك ديزاينر وجونيور آرت دايريكتور لايكون العقارية. أسّست حضور العلامة على السوشيال ميديا من الصفر، وتولّيت مسؤولية شكل ايكون في كل مكان تظهر فيه: منصات السوشيال، وحملات الإطلاق، والمطبوعات، وعروض المبيعات، والفيديو. كل مشروع من ايكون 18 إلى ايكون 21 يمر بنظام بصري واحد، فتُعرف العلامة قبل أن يُقرأ الشعار.",
      },
    },
    deliverables: [
      { en: "Social media set-up & visual system", ar: "تأسيس السوشيال ميديا ونظامها البصري" },
      { en: "Launch campaigns for ICON 18, 19 & 21", ar: "حملات إطلاق ايكون 18 و19 و21" },
      { en: "Posts, stories & banners", ar: "منشورات وستوريز وبانرات" },
      { en: "Reels & films (see Motion & Editing)", ar: "ريلز وأفلام (في قسم الموشن والمونتاج)" },
    ],
    gallery: [
      { src: "assets/work/icon-real-estate/story-key.webp", story: true, caption: { en: "ICON 19: ready units, very limited", ar: "ايكون 19: وحدات جاهزة وعدد محدود جدًا" } },
      { src: "assets/work/icon-real-estate/story-news.webp", story: true, caption: { en: "Breaking news: a limited number of units", ar: "خبر عاجل: عدد الوحدات محدود" } },
      { src: "assets/work/icon-real-estate/story-street.webp", story: true, caption: { en: "Our projects on 12-metre streets", ar: "مشاريعنا على شوارع بعرض 12 مترًا" } },
      { src: "assets/work/icon-real-estate/story-priorities.webp", story: true, caption: { en: "Interactive story: rank your priorities", ar: "ستوري تفاعلي: رتّب أولوياتك" } },
      { src: "assets/work/icon-real-estate/story-icon19.webp", story: true, caption: { en: "ICON 19: features and location", ar: "ايكون 19: المميزات والموقع" } },
      { src: "assets/work/icon-real-estate/story-icon18.webp", story: true, caption: { en: "ICON 18: project specifications", ar: "ايكون 18: مواصفات المشروع" } },
      { src: "assets/work/icon-real-estate/story-2026.webp", story: true, caption: { en: "ICON projects in 2026", ar: "مشاريع ايكون في 2026" } },
      { src: "assets/work/icon-real-estate/al-safa-ready.webp", wide: true, caption: { en: "Our projects in Al Safa, ready now", ar: "مشاريعنا في حي الصفا، جاهزة الآن" } },
      { src: "assets/work/icon-real-estate/build-more.webp", caption: { en: "Story: we build more than buildings", ar: "ستوري: نبني أكثر من مجرد مباني" } },
      { src: "assets/work/icon-real-estate/quality-foundation.webp", caption: { en: "Story: quality starts from the foundation", ar: "ستوري: الجودة تبدأ من الأساس" } },
      { src: "assets/work/icon-real-estate/stories-1c.webp", wide: true, caption: { en: "Stories: project launches for ICON 21, ICON 18 and ICON 20", ar: "ستوريز: إطلاق مشاريع ايكون 21 وايكون 18 وايكون 20" } },
      { src: "assets/work/icon-real-estate/stories-2c.webp", wide: true, caption: { en: "Stories: project features, locations and unit types", ar: "ستوريز: مميزات المشاريع ومواقعها ونماذج الوحدات" } },
      { src: "assets/work/icon-real-estate/stories-3b.webp", wide: true, caption: { en: "Stories: engagement, real estate advice and investment messages", ar: "ستوريز: محتوى تفاعلي ونصائح عقارية ورسائل استثمارية" } },
      { src: "assets/work/icon-real-estate/stories-4c.webp", wide: true, caption: { en: "Stories: upcoming projects, construction stages, booking and site visits", ar: "ستوريز: المشاريع القادمة ومراحل البناء والحجز وزيارة المشاريع" } },
      { src: "assets/work/icon-real-estate/stories-5b.webp", wide: true, caption: { en: "Stories: brand story and lifestyle", ar: "ستوريز: قصة العلامة وأسلوب الحياة" } },
    ],
  },

  /* ------------------------------------------------------ CAE CONFERENCE 2025 */
  {
    slug: "cae-conference",
    sector: { en: "Conference · Dubai", ar: "مؤتمرات · دبي" },
    oneLine: { en: "One face, half human and half data, carried from the first post to the stage. The third conference I designed for the same association.", ar: "وجه واحد نصفه إنسان ونصفه بيانات، من أول منشور حتى المسرح. ثالث مؤتمر أصممه للجمعية نفسها." },
    selfInitiated: false,
    featured: true,
    category: "brand-identity",
    year: "2025",
    title: { en: "CAE Conference 2025", ar: "مؤتمر CAE 2025" },
    client: { en: "UAE Internal Auditors Association", ar: "جمعية المدققين الداخليين في الإمارات" },
    summary: {
      en: "Complete visual identity for the CAE Conference 2025, held in Dubai by the UAE Internal Auditors Association under the theme “Driving Audit Success with AI”. I designed all of it: the key visual, the social media campaign, the speaker announcements, the banners, the booth and the printed agenda. It is the third conference I have designed for the association, after its two previous editions.",
      ar: "هوية بصرية كاملة لمؤتمر CAE 2025 الذي أقامته جمعية المدققين الداخليين في الإمارات بدبي تحت شعار «Driving Audit Success with AI». صممته كله: التصميم الرئيسي، وحملة السوشيال ميديا، وإعلانات المتحدثين، والبنرات، والبوث، وكتيّب الأجندة. وهو ثالث مؤتمر أصممه للجمعية، بعد المؤتمرين السابقين له.",
    },
    cover: "assets/work/cae-conference/cover.webp",
    coverAlt: { en: "CAE Conference 2025 key visual: a woman's profile turning into streams of data, over the Dubai skyline", ar: "التصميم الرئيسي لمؤتمر CAE 2025: وجه امرأة يتحول إلى بيانات أمام أفق دبي" },
    services: [{ en: "Event identity", ar: "هوية المؤتمر" }, { en: "Social media campaign", ar: "حملة السوشيال ميديا" }, { en: "Banners, booth & print", ar: "البنرات والبوث والمطبوعات" }],
    palette: ["#0B173C", "#065BA0", "#09B8D7", "#09D9E0", "#BDFF00"],
    sections: {
      brief: {
        en: "Give a professional audit conference about artificial intelligence one look that works on a phone screen, on a banner and across a stage.",
        ar: "أن يكون لمؤتمر تدقيق مهني عن الذكاء الاصطناعي شكل واحد يعمل على شاشة الجوال والبنر والمسرح.",
      },
      concept: {
        en: "Half human, half data. A calm face dissolves into streams of information, so the auditor stays at the centre and AI is the tool beside them.",
        ar: "نصفه إنسان ونصفه بيانات. وجه هادئ يتحول إلى تيار من المعلومات، فيبقى المدقق في المركز والذكاء الاصطناعي أداة بجانبه.",
      },
      visual: {
        en: "Deep blue and cyan over the Dubai skyline, one large arrow shape that leads the eye to the message, and a neon lime kept for the line that matters most.",
        ar: "أزرق غامق وسماوي فوق أفق دبي، وشكل سهم كبير يقود العين إلى الرسالة، وأخضر نيون محجوز لأهم سطر في التصميم.",
      },
      development: {
        en: "The same background, logo position and highlight bar repeat on every piece while the main character changes with the message. For the speakers, one hexagon frame holds a single guest or a full panel.",
        ar: "الخلفية ومكان الشعار وشريط الإبراز ثابتة في كل قطعة، والشخصية الرئيسية تتغير مع الرسالة. وللمتحدثين إطار سداسي واحد يناسب ضيفًا واحدًا أو جلسة كاملة.",
      },
      role: {
        en: "I designed this conference from start to finish, as well as the association's two previous conferences.",
        ar: "صممت هذا المؤتمر من الألف إلى الياء، وصممت كذلك المؤتمرين السابقين للجمعية نفسها.",
      },
    },
    deliverables: [{ en: "Key visual", ar: "التصميم الرئيسي" }, { en: "Social media posts", ar: "منشورات السوشيال ميديا" }, { en: "Speaker announcements", ar: "إعلانات المتحدثين" }, { en: "Event banners and booth", ar: "بنرات المؤتمر والبوث" }, { en: "Agenda booklet", ar: "كتيّب الأجندة" }],
    gallery: [
      { src: "assets/work/cae-conference/identity.webp", wide: true, caption: { en: "Identity: logo, key visual, colours and type", ar: "عناصر الهوية: الشعار والتصميم الرئيسي والألوان والخط" } },
      { src: "assets/work/cae-conference/post-key-visual.webp", caption: { en: "Registration post", ar: "منشور التسجيل" } },
      { src: "assets/work/cae-conference/post-2.webp", caption: { en: "Campaign post", ar: "منشور من الحملة" } },
      { src: "assets/work/cae-conference/social-wall.webp", wide: true, caption: { en: "Social media campaign", ar: "حملة السوشيال ميديا" } },
      { src: "assets/work/cae-conference/speakers.webp", wide: true, caption: { en: "Speaker announcements", ar: "إعلانات المتحدثين" } },
      { src: "assets/work/cae-conference/stage.webp", wide: true, caption: { en: "Stage screen (mockup)", ar: "شاشة المسرح (موك أب)" } },
      { src: "assets/work/cae-conference/booth.webp", caption: { en: "Exhibition booth (mockup)", ar: "بوث المعرض (موك أب)" } },
      { src: "assets/work/cae-conference/stand.webp", caption: { en: "Backdrop (mockup)", ar: "خلفية التصوير (موك أب)" } },
      { src: "assets/work/cae-conference/agenda.webp", wide: true, caption: { en: "Agenda booklet (mockup)", ar: "كتيّب الأجندة (موك أب)" } },
    ],
  },

  /* ------------------------------------------------------------ SAFARI */
  {
    slug: "safari",
    sector: { en: "Specialty coffee · Saudi Arabia", ar: "قهوة مختصة · السعودية" },
    oneLine: { en: "A coffee brand built on one idea, the journey, carried from the logo to cups, bags and a drive-through.", ar: "علامة قهوة مبنية على فكرة واحدة، الرحلة، من الشعار حتى الأكواب والأكياس وخدمة الطلب من السيارة." },
    selfInitiated: true,
    featured: true,
    category: "brand-identity",
    year: "2026",
    title: { en: "Safari", ar: "سفاري" },
    client: { en: "Safari Specialty Coffee", ar: "سفاري للقهوة المختصة" },
    summary: {
      en: "A Saudi specialty coffee brand built on one idea: the journey. Every cup is the end of a long road, so a dune-and-sun symbol and the tagline “a taste worth the journey” tell the same story. I kept one simple symbol for small items and a dune pattern for large surfaces, then carried the system through a brand book, cups, coffee bags, shopping bags, signage and a drive-through scene.",
      ar: "علامة قهوة مختصة سعودية مبنية على فكرة واحدة: الرحلة. كل كوب هو آخر طريق طويل، فرمز الكثبان والشمس وعبارة «مذاق يستحق الرحلة» يحكيان الحكاية نفسها. اخترت رمزًا بسيطًا للأشياء الصغيرة ونقشة كثبان للمساحات الكبيرة، ثم طبّقت النظام على كتيب الهوية والأكواب وأكياس البن والحقائب واللوحات ومشهد الطلب من السيارة.",
    },
    cover: "assets/work/safari/cover.webp",
    coverAlt: { en: "A hand holding a navy Safari coffee cup with stickers", ar: "يد تمسك كوب قهوة سفاري الكحلي وعليه ملصقات" },
    services: [{ en: "Logo design", ar: "تصميم الشعار" }, { en: "Brand identity", ar: "الهوية البصرية" }, { en: "Packaging", ar: "التغليف" }],
    palette: ["#122B45", "#D56230", "#F7E7CF", "#B58963"],
    sections: {
      brief: {
        en: "Build an identity for a specialty coffee brand with an Arabic name, that feels local and premium from the cup to the shopping bag.",
        ar: "هوية لعلامة قهوة مختصة باسم عربي، إحساسها محلي وفاخر من الكوب حتى الحقيبة.",
      },
      concept: {
        en: "The journey: every cup is the end of a long road from the farm. The tagline “a taste worth the journey” and the dune-and-sun symbol tell the same story.",
        ar: "الرحلة: كل كوب هو آخر طريق طويل من المزرعة. عبارة «مذاق يستحق الرحلة» ورمز الكثبان والشمس يحكيان الحكاية نفسها.",
      },
      strategy: {
        en: "One simple symbol that can live alone on small items, and a pattern of dunes that turns large surfaces into brand moments.",
        ar: "رمز واحد بسيط يقف وحده على الأشياء الصغيرة، ونقشة كثبان تجعل المساحات الكبيرة تتحدث باسم العلامة.",
      },
      visual: {
        en: "Deep navy night, burnt-orange sun and sand cream, with a calligraphic Arabic logotype and textured dune patterns.",
        ar: "كحلي ليلي غامق، وبرتقالي محروق مثل شمس الغروب، وكريمي رملي، مع شعار عربي مرسوم ونقشات كثبان بملمس رملي.",
      },
      development: {
        en: "The identity was presented as a brand book, then applied to cups, coffee bags, shopping bags, stickers, signage and a drive-through scene.",
        ar: "قدّمت الهوية في كتيب للعلامة، ثم طبّقتها على الأكواب وأكياس البن والحقائب والملصقات واللوحات ومشهد الطلب من السيارة.",
      },
    },
    deliverables: [
      { en: "Brand book", ar: "كتيّب الهوية" },
      { en: "Logo system & icon", ar: "نظام الشعار والأيقونة" },
      { en: "Colour palette & patterns", ar: "لوحة الألوان والنقشات" },
      { en: "Cups, coffee bags & shopping bags", ar: "الأكواب وأكياس البن والحقائب" },
    ],
    gallery: [
      { src: "assets/work/safari/book-1.webp", caption: { en: "Brand book: cover", ar: "كتيّب الهوية: الغلاف" } },
      { src: "assets/work/safari/book-4.webp", caption: { en: "Brand book: the story", ar: "كتيّب الهوية: القصة" } },
      { src: "assets/work/safari/book-2.webp", caption: { en: "Moodboard", ar: "لوحة الإلهام" } },
      { src: "assets/work/safari/book-3.webp", caption: { en: "Cup in hand", ar: "الكوب في اليد" } },
      { src: "assets/work/safari/book-5.webp", caption: { en: "Coffee bags", ar: "أكياس البن" } },
      { src: "assets/work/safari/book-6.webp", caption: { en: "Tagline: a taste worth the journey", ar: "العبارة: مذاق يستحق الرحلة" } },
      { src: "assets/work/safari/drive-through.webp", wide: true, caption: { en: "Drive-through handoff", ar: "الطلب من السيارة" } },
      { src: "assets/work/safari/pour.webp", caption: { en: "Arabic coffee pour", ar: "صب القهوة" } },
      { src: "assets/work/safari/bags.webp", wide: true, caption: { en: "Specialty coffee bags on roasted beans", ar: "أكياس القهوة المختصة على حبوب محمّصة" } },
      { src: "assets/work/safari/desert-brew.webp", caption: { en: "Desert brew", ar: "قهوة الصحراء" } },
      { src: "assets/work/safari/sticker.webp", caption: { en: "Icon sticker", ar: "ملصق الأيقونة" } },
      { src: "assets/work/safari/book-7.webp", caption: { en: "Thank you: the storefront", ar: "شكرًا: واجهة المقهى" } },
    ],
  },

  /* ---------------------------------------------------------------- RASHF */
  {
    slug: "rashf",
    sector: { en: "Café", ar: "مقهى" },
    oneLine: { en: "A modern coffee experience with an Arabic spirit, from the logotype to cups, packaging and the storefront.", ar: "تجربة قهوة حديثة بروح عربية، من الشعار إلى الأكواب والتغليف وواجهة المحل." },
    selfInitiated: true,
    featured: true,
    category: "brand-identity",
    year: "2025",
    title: { en: "Rashf", ar: "رشف" },
    client: { en: "Rashf Café", ar: "رشف كافيه" },
    summary: {
      en: "A contemporary Arabic café identity built on one idea: a modern coffee experience with an authentic Arabic spirit. Coffee brown with a lively orange keeps it warm and energetic, and an Arabic logotype gives the mark its character while the Latin type stays simple. The system runs from the logo to cups in three sizes, coffee and paper bags, stickers, a donut box, the storefront and social media.",
      ar: "هوية لمقهى عربي معاصر مبنية على فكرة واحدة: تجربة قهوة حديثة بروح عربية أصيلة. البني المستوحى من القهوة مع البرتقالي الحيوي يمنحانها دفءًا وطاقة، والشعار العربي هو الذي يمنح العلامة شخصيتها والخط اللاتيني بقي بسيطًا. ويمتد النظام من الشعار حتى الأكواب بثلاث مقاسات وأكياس البن والأكياس الورقية والملصقات وعلبة الدونات وواجهة المحل والسوشيال ميديا.",
    },
    cover: "assets/work/rashf/cover.webp",
    coverAlt: { en: "Rashf wordmark in white over a dark espresso machine", ar: "شعار رشف باللون الأبيض فوق ماكينة إسبريسو داكنة" },
    services: [{ en: "Logo design", ar: "تصميم الشعار" }, { en: "Brand identity", ar: "الهوية البصرية" }, { en: "Packaging", ar: "التغليف" }, { en: "Social media", ar: "السوشيال ميديا" }],
    palette: ["#43230B", "#EA7011", "#E5C49F", "#AC7236"],
    sections: {
      brief: {
        en: "Create an identity for a contemporary Arabic café that balances heritage and simplicity, and carries one experience from the logo to every touchpoint.",
        ar: "هوية لمقهى عربي معاصر تجمع بين الأصالة والبساطة، وتوصل الإحساس نفسه من الشعار حتى كل ما يمسكه العميل.",
      },
      concept: {
        en: "Core idea: a modern coffee experience with an authentic Arabic spirit.",
        ar: "الفكرة الأساسية: تقديم تجربة قهوة عصرية بروح عربية أصيلة.",
      },
      strategy: {
        en: "The project builds a complete experience that starts with the logo and extends to cups, bags and the storefront, to strengthen the brand's presence and build a strong visual connection with customers.",
        ar: "الفكرة أن تكون التجربة واحدة من أول رؤية للشعار حتى الكوب والكيس وواجهة المحل، فتبقى العلامة حاضرة ويربط العميل الشكل بالمكان مباشرة.",
      },
      visual: {
        en: "Colours drawn from coffee (dark brown) with a lively orange that expresses energy and warmth. The Arabic logotype gives the mark its character, while the Latin type adds simplicity and clarity.",
        ar: "ألوان مستوحاة من القهوة (البني الغامق) مع لمسة برتقالي حيوية تعبّر عن الطاقة والدفء. الخط العربي في الشعار هو الذي يمنح الطابع المميز، والخط الإنجليزي يجعل الشكل بسيطًا وواضحًا.",
      },
      development: {
        en: "The system was rolled out to cups in three sizes, coffee bags, paper bags, stickers, a donut box and the storefront, then into a series of social media posts.",
        ar: "طبّقت النظام على الأكواب بثلاثة مقاسات، وأكياس البن، والأكياس الورقية، والملصقات، وعلبة الدونات، والواجهة، ثم على سلسلة منشورات للسوشيال ميديا.",
      },
    },
    deliverables: [
      { en: "Bilingual logo", ar: "شعار ثنائي اللغة" },
      { en: "Colour palette", ar: "لوحة الألوان" },
      { en: "Cups, coffee bags & paper bags", ar: "الأكواب وأكياس البن والأكياس الورقية" },
      { en: "Stickers & donut box", ar: "الملصقات وعلبة الدونات" },
      { en: "Storefront", ar: "الواجهة الخارجية" },
      { en: "Social media posts", ar: "منشورات السوشيال ميديا" },
    ],
    gallery: [
      { src: "assets/work/rashf/cover.webp", wide: true, caption: { en: "Rashf wordmark over the espresso bar", ar: "شعار رشف فوق بار الإسبريسو" } },
      { src: "assets/work/rashf/b02.webp", caption: { en: "Takeaway bag, cup and carrier", ar: "كيس القهوة والكوب وحامل الأكواب" } },
      { src: "assets/work/rashf/b04.webp", caption: { en: "Paper bag and stick sachet", ar: "الكيس الورقي وأكياس السكر" } },
      { src: "assets/work/rashf/b12.webp", wide: true, caption: { en: "Coffee bags with the colour palette", ar: "أكياس البن مع لوحة الألوان" } },
      { src: "assets/work/rashf/b06.webp", caption: { en: "Cups in three sizes", ar: "الأكواب بثلاثة مقاسات" } },
      { src: "assets/work/rashf/b07.webp", caption: { en: "Bags in both colourways", ar: "الأكياس بالتركيبتين اللونيتين" } },
      { src: "assets/work/rashf/b09.webp", caption: { en: "Stickers and badges", ar: "الملصقات والشارات" } },
      { src: "assets/work/rashf/b10.webp", caption: { en: "Donut box", ar: "علبة الدونات" } },
      { src: "assets/work/rashf/b11.webp", wide: true, caption: { en: "In the café", ar: "داخل المقهى" } },
      { src: "assets/work/rashf/storefront.webp", caption: { en: "Storefront", ar: "الواجهة الخارجية" } },
      { src: "assets/work/rashf/s1.webp", caption: { en: "Social post: buy one, get one", ar: "منشور سوشيال: اشترِ واحدًا واحصل على الثاني" } },
      { src: "assets/work/rashf/s2.webp", caption: { en: "Social post: your day starts with a sip", ar: "منشور سوشيال: من أول رشفة" } },
      { src: "assets/work/rashf/s3.webp", caption: { en: "Social post: offer", ar: "منشور سوشيال: عرض" } },
      { src: "assets/work/rashf/s4.webp", caption: { en: "Social post: delivery", ar: "منشور سوشيال: التوصيل" } },
      { src: "assets/work/rashf/s5.webp", caption: { en: "Social post: before and after coffee", ar: "منشور سوشيال: قبل القهوة وبعد رشف" } },
      { src: "assets/work/rashf/s6.webp", caption: { en: "Social post: what is your mood today?", ar: "منشور سوشيال: إيش مزاجك اليوم؟" } },
    ],
  },

  /* ------------------------------------------------------------- CHILLPOP */
  {
    slug: "chillpop",
    sector: { en: "Ice cream", ar: "آيس كريم" },
    oneLine: { en: "A glossy, melting wordmark and candy palette that make the brand feel fun from the first glance.", ar: "شعار لامع ذائب بالألوان وألوان حلوى تجعل العلامة مرحة من أول نظرة." },
    selfInitiated: true,
    featured: true,
    category: "brand-identity",
    year: "2025",
    title: { en: "ChillPop", ar: "تشيل بوب" },
    client: { en: "ChillPop Ice Cream", ar: "تشيل بوب آيس كريم" },
    summary: {
      en: "An ice cream brand built on “refresh with every bite”: a glossy, bubbly wordmark that looks like it is melting with colour. Candy pink and grape purple with drops of flavour make it feel fun and generous at first glance, in Arabic and English. I applied it to cups, a family tub, takeaway cups, stickers, an apron and the storefront, and presented it as a 9-slide Instagram showcase.",
      ar: "علامة آيس كريم مبنية على «انتعش مع كل لقمة»: شعار لامع ومنتفخ يبدو كأنه يذوب بالألوان. الوردي والبنفسجي مع قطرات النكهات يجعلانها مرحة ومبهجة من أول نظرة، بالعربي والإنجليزي. طبّقتها على الأكواب والعلبة العائلية وأكواب السفري والملصقات والمريلة وواجهة المحل، وقدمتها في عرض انستجرام من 9 شرائح.",
    },
    cover: "assets/work/chillpop/cover.webp",
    coverAlt: { en: "ChillPop logo in pink and purple with the line “Refresh with every bite”", ar: "شعار تشيل بوب بالوردي والبنفسجي مع عبارة «انتعش بكل لقمة»" },
    services: [{ en: "Logo design", ar: "تصميم الشعار" }, { en: "Brand identity", ar: "الهوية البصرية" }, { en: "Packaging", ar: "التغليف" }, { en: "Social media showcase", ar: "عرض السوشيال ميديا" }],
    palette: ["#FC508C", "#8F48B8", "#FE8D52", "#FDF0E2"],
    sections: {
      brief: {
        en: "Create an ice cream brand that feels fun and generous from the first glance, and works in Arabic and English across cups, tubs, merchandise and the shop itself.",
        ar: "علامة آيس كريم إحساسها مرح ومبهج من أول نظرة، وتعمل بالعربي والإنجليزي على الأكواب والعلب والمنتجات والمحل نفسه.",
      },
      concept: {
        en: "“Refresh with every bite.” A bubbly, glossy wordmark that looks like it is melting with colour, surrounded by drops and splashes of flavour.",
        ar: "«انتعش بكل لقمة». شعار منتفخ ولامع كأنه ذائب بالألوان، وحوله قطرات ورشات من النكهات.",
      },
      visual: {
        en: "Candy pink and grape purple on a soft cream base, with mint, orange and yellow drops; organic splash shapes that wrap around every surface.",
        ar: "وردي حلوى وبنفسجي عنبي على خلفية كريمي ناعمة، مع قطرات نعناعي وبرتقالي وأصفر، وأشكال رشات عضوية تلتف حول كل سطح.",
      },
      development: {
        en: "The logo was drawn in Illustrator, then applied to cups, a family tub, takeaway cups, stickers, an apron and the storefront, and presented as a 9-slide Instagram showcase built in Photoshop.",
        ar: "رسمت الشعار على إليستريتور، ثم طبّقته على الأكواب والعلبة العائلية وأكواب الطلبات الخارجية والملصقات والمريلة وواجهة المحل، وقدّمته في 9 شرائح على انستجرام مصممة على فوتوشوب.",
      },
    },
    deliverables: [
      { en: "Logo & tagline", ar: "الشعار والعبارة" },
      { en: "Colour palette & splash patterns", ar: "لوحة الألوان ونقوش الرشّات" },
      { en: "Cups, tub & takeaway packaging", ar: "الأكواب والعلبة وتغليف الطلبات الخارجية" },
      { en: "Stickers, apron & storefront", ar: "الملصقات والمريلة وواجهة المحل" },
      { en: "9-slide Instagram showcase", ar: "عرض انستجرام من 9 شرائح" },
    ],
    gallery: [
      { src: "assets/work/chillpop/story.webp", caption: { en: "The brand story", ar: "قصة العلامة" } },
      { src: "assets/work/chillpop/overview.webp", caption: { en: "Identity overview", ar: "نظرة عامة على الهوية" } },
      { src: "assets/work/chillpop/cup.webp", caption: { en: "Ice cream cup", ar: "كوب الآيس كريم" } },
      { src: "assets/work/chillpop/tub.webp", caption: { en: "Family tub", ar: "العلبة العائلية" } },
      { src: "assets/work/chillpop/stickers.webp", caption: { en: "Sticker set", ar: "مجموعة الملصقات" } },
      { src: "assets/work/chillpop/apron.webp", caption: { en: "Staff apron", ar: "مريلة الفريق" } },
      { src: "assets/work/chillpop/cups.webp", caption: { en: "Takeaway cup, cone sleeve and napkin", ar: "كوب الطلبات الخارجية وغلاف الكون والمناديل" } },
      { src: "assets/work/chillpop/thanks.webp", caption: { en: "Storefront", ar: "واجهة المحل" } },
    ],
  },

  /* ---------------------------------------------------------------- ZEINA */
  {
    slug: "zeina",
    sector: { en: "Jewellery", ar: "مجوهرات" },
    oneLine: { en: "Identity and packaging where every piece feels like a gift, down to the ring box and the foil.", ar: "هوية وتغليف يجعلان كل قطعة تبدو كأنها هدية، حتى علبة الخاتم والفويل." },
    selfInitiated: true,
    featured: true,
    category: "brand-identity",
    year: "2023",
    title: { en: "Zeina", ar: "زينة" },
    client: { en: "Zeina & More Jewellery", ar: "زينة للمجوهرات" },
    summary: {
      en: "A jewellery identity built on one idea: every piece should feel like a gift. A soft, flower-like symbol drawn from interlocking curves, like links in a chain, sits with a light wordmark in coral, blush and pearl tones. In jewellery the packaging is part of the product, so the mark was refined for tags and ring boxes and applied across boxes, cards and swing tags, with gold foil for the premium line.",
      ar: "هوية مجوهرات مبنية على فكرة واحدة: كل قطعة تبدو كأنها هدية. رمز ناعم يشبه الزهرة مرسوم من منحنيات متداخلة مثل حلقات السلسلة، مع شعار خفيف بدرجات المرجاني والوردي واللؤلؤي. في المجوهرات التغليف جزء من المنتج، فتم ضبط الرمز للبطاقات الصغيرة وعلب الخواتم، وطُبّق على العلب والبطاقات وبطاقات التعليق، مع الفويل الذهبي للخط الفاخر.",
    },
    cover: "assets/work/zeina/packaging.webp",
    coverAlt: { en: "Zeina jewellery boxes, cards and tags on red", ar: "علب مجوهرات زينة وبطاقاتها على خلفية حمراء" },
    services: [{ en: "Logo design", ar: "تصميم الشعار" }, { en: "Brand identity", ar: "الهوية البصرية" }, { en: "Packaging", ar: "التغليف" }],
    palette: ["#DF5F50", "#D87965", "#EBDDD5", "#AD897D"],
    sections: {
      brief: {
        en: "Create a brand that feels delicate and timeless, and that makes every piece feel like a gift from the moment it is unboxed.",
        ar: "علامة إحساسها رقيق ولا يَقدم، وتجعل كل قطعة تبدو هدية من لحظة فتح العلبة.",
      },
      concept: {
        en: "A soft, flower-like symbol drawn from interlocking curves, like links in a chain, paired with a light, open wordmark.",
        ar: "رمز ناعم يشبه الزهرة، من منحنيات متشابكة مثل حلقات السلسلة، مع شعار كتابي خفيف ومفتوح.",
      },
      strategy: {
        en: "In jewellery the packaging is part of the product. The identity is built to look its best on velvet, card and foil.",
        ar: "في المجوهرات التغليف جزء من المنتج، فبُنيت الهوية لتبدو بأفضل شكل ممكن على المخمل والكرتون والفويل.",
      },
      visual: {
        en: "Coral, blush and pearl tones with a warm taupe; generous spacing; gold foil on cream for the premium line.",
        ar: "درجات المرجاني والوردي واللؤلؤي مع بيج دافئ، ومساحات فارغة مريحة، وفويل ذهبي على كريمي للخط الفاخر.",
      },
      development: {
        en: "The mark was refined for small sizes such as tags and ring boxes, then applied across boxes, cards and swing tags.",
        ar: "ضُبط الرمز ليظهر بوضوح في المقاسات الصغيرة مثل البطاقات وعلب الخواتم، ثم طُبّق على العلب والبطاقات وبطاقات التعليق.",
      },
    },
    deliverables: [
      { en: "Logo & symbol", ar: "الشعار والرمز" },
      { en: "Colour palette", ar: "لوحة الألوان" },
      { en: "Jewellery boxes, cards & tags", ar: "علب المجوهرات والبطاقات" },
    ],
    gallery: [
      { src: "assets/work/zeina/logos.webp", caption: { en: "Logo on coral and pearl", ar: "الشعار على المرجاني واللؤلؤي" } },
      { src: "assets/work/zeina/packaging.webp", caption: { en: "Packaging applications", ar: "تطبيقات التغليف" } },
      { src: "assets/work/zeina/board.webp", wide: true, caption: { en: "Identity overview board", ar: "لوحة عرض الهوية كاملة" } },
    ],
  },

  /* --------------------------------------------------------- CAREDRIVE */
  {
    slug: "caredrive",
    sector: { en: "Child transport", ar: "نقل الأطفال" },
    oneLine: { en: "A C and D that form one protective mark around a child, built to read at app-icon size.", ar: "حرفا C وD يشكّلان رمزًا واحدًا يحمي الطفل، ويظهر بوضوح حتى وهو صغير بحجم أيقونة التطبيق." },
    featured: true,
    category: "brand-identity",
    year: "2026",
    title: { en: "CareDrive", ar: "كير درايف" },
    client: { en: "CareDrive", ar: "كير درايف" },
    summary: {
      en: "A logo for a child transportation platform, built on the idea that parents look for reassurance, not transport. The C and D form one mark: the outer shapes make a protective enclosure around a central circle, the child. Simple circles and balanced curves keep it clear at every size, tested on an app icon, business cards, letterhead, ID badges and vehicle branding.",
      ar: "شعار لمنصة نقل أطفال، مبني على فكرة أن الأهل يبحثون عن الطمأنينة لا عن وسيلة نقل. الحرفان C وD يشكّلان رمزًا واحدًا: الأشكال الخارجية تصنع حضنًا حول دائرة في المنتصف هي الطفل. الدوائر البسيطة والمنحنيات المتوازنة تجعله واضحًا في كل المقاسات، وجُرّب على أيقونة التطبيق وبطاقات العمل والأوراق الرسمية وبطاقات التعريف وتغليف السيارات.",
    },
    cover: "assets/work/caredrive/p10.webp",
    coverAlt: { en: "CareDrive identity on a poster, phone, cup, badge and car", ar: "هوية كير درايف على بوستر وجوال وكوب وبطاقة وسيارة" },
    services: [{ en: "Logo design", ar: "تصميم الشعار" }, { en: "Brand presentation", ar: "عرض الهوية" }],
    palette: ["#2D8CFF", "#4CCB6B", "#E08F2C", "#00BFCB"],
    sections: {
      brief: {
        en: "Parents are not looking for transportation, they are looking for reassurance. The identity had to communicate care, protection and trust before movement.",
        ar: "الأهل لا يبحثون عن مواصلات، بل يبحثون عن الاطمئنان. فكان على الهوية أن توصل الرعاية والحماية والثقة قبل الحركة.",
      },
      concept: {
        en: "The symbol combines the initials C and D into one mark: the outer shapes form a protective enclosure and the central circle represents the child.",
        ar: "الرمز يجمع الحرفين C وD في علامة واحدة: الأشكال الخارجية تصنع حضنًا يحمي، والدائرة في المنتصف هي الطفل.",
      },
      visual: {
        en: "Drive Blue, Care Green, Child Orange and Protect Teal; Poppins for headlines and Inter for text.",
        ar: "أزرق القيادة، وأخضر الرعاية، وبرتقالي الطفل، وفيروزي الحماية؛ مع خط Poppins للعناوين وInter للنصوص.",
      },
      development: {
        en: "Built from simple circles and balanced curves, with a defined clear space, then tested on business cards, an app icon, letterhead, ID badges and vehicle branding.",
        ar: "بُني الشعار من دوائر بسيطة ومنحنيات متوازنة مع مساحة أمان محددة، ثم جُرّب على البطاقات وأيقونة التطبيق والأوراق الرسمية وبطاقات الموظفين وتغليف السيارات.",
      },
    },
    deliverables: [
      { en: "Logo & construction", ar: "الشعار وبناؤه" },
      { en: "Colour palette & typography", ar: "الألوان والخطوط" },
      { en: "Applications", ar: "التطبيقات" },
      { en: "Logo presentation deck", ar: "عرض تقديمي للشعار" },
    ],
    gallery: [
      { src: "assets/work/caredrive/p02.webp", wide: true, caption: { en: "About the brand", ar: "عن العلامة" } },
      { src: "assets/work/caredrive/p03.webp", wide: true, caption: { en: "The challenge", ar: "التحدي" } },
      { src: "assets/work/caredrive/p04.webp", wide: true, caption: { en: "Logo concept", ar: "فكرة الشعار" } },
      { src: "assets/work/caredrive/p05.webp", wide: true, caption: { en: "Construction", ar: "بناء الشعار" } },
      { src: "assets/work/caredrive/p06.webp", wide: true, caption: { en: "Colour palette", ar: "لوحة الألوان" } },
      { src: "assets/work/caredrive/p07.webp", wide: true, caption: { en: "Typography", ar: "الخطوط" } },
      { src: "assets/work/caredrive/p08.webp", wide: true, caption: { en: "Applications", ar: "التطبيقات" } },
      { src: "assets/work/caredrive/p09.webp", wide: true, caption: { en: "Brand feel", ar: "روح العلامة" } },
      { src: "assets/work/caredrive/p10.webp", wide: true, caption: { en: "Brand in use", ar: "العلامة في الاستخدام" } },
    ],
  },

  /* ------------------------------------------------------------ VISORY */
  {
    slug: "visory",
    sector: { en: "Visual production", ar: "إنتاج بصري" },
    oneLine: { en: "A V merged with a play button, plus a guideline that keeps the brand consistent everywhere.", ar: "حرف V مدمج مع زر التشغيل، ودليل يحافظ على شكل العلامة ثابتًا في كل مكان." },
    featured: false,
    category: "brand-identity",
    year: "2026",
    title: { en: "Visory", ar: "فيزوري" },
    client: { en: "Visory", ar: "فيزوري" },
    summary: {
      en: "A brand guideline for Visory, a visual production brand: “Where Vision Becomes Story”. The mark merges a V with a play button, so the name and the act of telling stories through video become one shape. A bold orange palette keeps it energetic, and the guideline sets construction, colour, type and applications on equipment, backdrops and merchandise.",
      ar: "دليل هوية لـ Visory، علامة إنتاج بصري: «حيث تتحول الرؤية إلى قصة». يدمج الرمز حرف V مع زر التشغيل، فيصبح الاسم وفعل الحكي بالفيديو شكلًا واحدًا. البرتقالي الجريء يمنحها طاقة، والدليل يحدد بناء الشعار والألوان والخطوط والتطبيقات على المعدات والخلفيات والهدايا الدعائية.",
    },
    cover: "assets/work/visory/p11.webp",
    coverAlt: { en: "A camera carrying the Visory logo", ar: "كاميرا عليها شعار فيزوري" },
    services: [{ en: "Logo design", ar: "تصميم الشعار" }, { en: "Brand guidelines", ar: "دليل الهوية" }],
    palette: ["#FF6B35", "#E53946", "#6B7280", "#000000"],
    sections: {
      brief: {
        en: "Give a visual production brand a clear, energetic identity and a guideline that keeps it consistent across website, social media and print.",
        ar: "علامة إنتاج بصري تكون لها هوية واضحة ومليئة بالطاقة، ودليل يحافظ على شكلها ثابت في الموقع والسوشيال ميديا والمطبوعات.",
      },
      concept: {
        en: "The mark combines a V with a play button, so the name and the act of telling stories through video are one shape.",
        ar: "الشعار يجمع حرف V مع زر التشغيل، فيصبح الاسم وفكرة الحكي بالفيديو شكلًا واحدًا.",
      },
      visual: {
        en: "Primary orange for the logo and key elements, dark orange for highlights, gray for secondary text, on white and black. Montserrat for Latin and Noto Kufi Arabic for Arabic.",
        ar: "برتقالي أساسي للشعار والعناصر الرئيسية، وبرتقالي غامق لإبراز العناصر، ورمادي للنصوص الثانوية، على الأبيض والأسود. خط Montserrat للاتيني وNoto Kufi Arabic للعربي.",
      },
      development: {
        en: "The guideline covers logo and symbol construction, usage, colour, typography and brand applications on equipment, backdrops and merchandise.",
        ar: "الدليل يغطي بناء الشعار والرمز، وطرق الاستخدام، والألوان، والخطوط، وتطبيقات الهوية على المعدات والخلفيات والمنتجات.",
      },
    },
    deliverables: [
      { en: "Logo & symbol", ar: "الشعار والرمز" },
      { en: "Brand guideline", ar: "دليل الهوية" },
      { en: "Brand applications", ar: "تطبيقات الهوية" },
    ],
    gallery: [
      { src: "assets/work/visory/p02.webp", wide: true, caption: { en: "Logo construction", ar: "بناء الشعار" } },
      { src: "assets/work/visory/p03.webp", wide: true, caption: { en: "Symbol construction", ar: "بناء الرمز" } },
      { src: "assets/work/visory/p04.webp", wide: true, caption: { en: "Logo usage", ar: "استخدام الشعار" } },
      { src: "assets/work/visory/p05.webp", wide: true, caption: { en: "Colour palette", ar: "لوحة الألوان" } },
      { src: "assets/work/visory/p06.webp", wide: true, caption: { en: "Typography", ar: "الخطوط" } },
      { src: "assets/work/visory/p07.webp", wide: true, caption: { en: "Arabic typography", ar: "الخط العربي" } },
      { src: "assets/work/visory/p08.webp", wide: true, caption: { en: "Brand applications", ar: "تطبيقات الهوية" } },
      { src: "assets/work/visory/p09.webp", wide: true, caption: { en: "Studio backdrop", ar: "خلفية الاستوديو" } },
      { src: "assets/work/visory/p10.webp", wide: true, caption: { en: "Backpack", ar: "الحقيبة" } },
      { src: "assets/work/visory/p11.webp", wide: true, caption: { en: "Camera", ar: "الكاميرا" } },
    ],
  },

  /* --------------------------------------------------------------- WASABI */
  {
    slug: "wasabi",
    sector: { en: "Restaurant", ar: "مطعم" },
    oneLine: { en: "Chopsticks lifting a red sun, with the menu leading a bilingual identity system.", ar: "عيدان تحمل شمسًا حمراء، والمنيو نجم هوية بلغتين." },
    selfInitiated: true,
    featured: false,
    category: "editorial-print",
    year: "",
    title: { en: "Wasabi", ar: "وسابي" },
    client: { en: "Wasabi Sushi Restaurant", ar: "مطعم وسابي للسوشي" },
    summary: {
      en: "A sushi restaurant identity built on one symbol: chopsticks lifting a red sun, saying Japan, food and freshness at once. A restaurant brand is read in the hand, so the menu leads the system, with clear sections in deep green and wasabi green. It extends to business cards, chopstick sleeves, cups, bags and takeaway boxes.",
      ar: "هوية مطعم سوشي مبنية على رمز واحد: عيدان تحمل شمسًا حمراء، تقول: اليابان والطعام والانتعاش في اللحظة نفسها. هوية المطعم تُقرأ باليد، فالمنيو هو الذي يقود النظام بأقسام واضحة بالأخضر الغامق وأخضر الوسابي. ثم تمتد إلى بطاقات العمل وأغلفة العيدان والأكواب والحقائب وعلب الطلبات الخارجية.",
    },
    cover: "assets/work/wasabi/w3.webp",
    coverAlt: { en: "Wasabi restaurant storefront at night", ar: "واجهة مطعم وسابي ليلًا" },
    services: [{ en: "Logo design", ar: "تصميم الشعار" }, { en: "Brand identity", ar: "الهوية البصرية" }, { en: "Menu design", ar: "تصميم المنيو" }],
    palette: ["#161C18", "#809632", "#CC1F25", "#E6DED1"],
    sections: {
      brief: {
        en: "Give a sushi restaurant a bold identity that works in Arabic and English, from the menu to takeaway packaging.",
        ar: "مطعم سوشي تكون له هوية جريئة تعمل بالعربي والإنجليزي، من المنيو حتى تغليف الطلبات الخارجية.",
      },
      concept: {
        en: "Chopsticks lifting a red sun: one symbol that says Japan, food and freshness at once.",
        ar: "عيدان أكل رافعة شمسًا حمراء: رمز واحد يقول: اليابان والطعام والانتعاش في الوقت نفسه.",
      },
      strategy: {
        en: "A restaurant identity is read in the hand. The menu is treated as the main brand object, with clear sections and generous spacing.",
        ar: "هوية المطعم تُقرأ في اليد، فعومل المنيو كأهم عنصر في العلامة، بأقسام واضحة ومساحات مريحة.",
      },
      visual: {
        en: "Deep green, wasabi green and a single red dot; a brush-style Latin wordmark with DIN Next Arabic for the Arabic name.",
        ar: "أخضر غامق وأخضر الوسابي ونقطة حمراء واحدة، وشعار لاتيني بأسلوب الفرشاة مع DIN Next Arabic للاسم العربي.",
      },
      development: {
        en: "Applied to the menu, business cards, chopstick sleeves, cups, bags and takeaway boxes, with a wave pattern for backgrounds.",
        ar: "طُبّقت على المنيو والبطاقات وأغلفة العيدان والأكواب والأكياس وعلب الطلبات، مع نقشة أمواج للخلفيات.",
      },
    },
    deliverables: [
      { en: "Logo & bilingual lock-up", ar: "الشعار والتوقيع ثنائي اللغة" },
      { en: "Menu design", ar: "تصميم المنيو" },
      { en: "Stationery & packaging", ar: "المطبوعات والتغليف" },
    ],
    gallery: [
      { src: "assets/work/wasabi/logos.webp", caption: { en: "Logo variations", ar: "تنويعات الشعار" } },
      { src: "assets/work/wasabi/applications.webp", caption: { en: "Menu, packaging and stationery", ar: "المنيو والتغليف والمطبوعات" } },
      { src: "assets/work/wasabi/w1.webp", caption: { en: "Identity applications", ar: "تطبيقات الهوية" } },
      { src: "assets/work/wasabi/w3.webp", caption: { en: "Restaurant storefront", ar: "واجهة المطعم" } },
      { src: "assets/work/wasabi/w2.webp", caption: { en: "Instagram on mobile", ar: "حساب انستجرام على الجوال" } },
      { src: "assets/work/wasabi/w4.webp", caption: { en: "Takeaway packaging and stationery", ar: "تغليف الطلبات والمطبوعات" } },
      { src: "assets/work/wasabi/w5.webp", caption: { en: "Table setting", ar: "تجهيز الطاولة" } },
      { src: "assets/work/wasabi/board.webp", wide: true, caption: { en: "Identity overview board", ar: "لوحة عرض الهوية كاملة" } },
    ],
  },

  /* ------------------------------------------------------------- PIATTINO */
  {
    slug: "piattino",
    sector: { en: "Café", ar: "مقهى" },
    oneLine: { en: "A smiling-waiter mascot that gives a small café a personality customers remember.", ar: "شخصية نادل مبتسم تمنح المقهى الصغير طابعًا يتذكره الزبائن." },
    selfInitiated: true,
    featured: false,
    category: "brand-identity",
    year: "2024",
    title: { en: "Piattino Café", ar: "بياتينو كافيه" },
    client: { en: "Piattino Café", ar: "بياتينو كافيه" },
    summary: {
      en: "A café identity led by a character. Piattino is Italian for the small plate a coffee cup sits on, so the mascot, a smiling waiter, offers that cup to you. A character gives a small café a personality that is easy to remember, and it carries across cups, bags and carriers with an orange brush ring, teal and mint, and a hand-lettered wordmark.",
      ar: "هوية مقهى تقودها شخصية. كلمة Piattino بالإيطالي معناها الصحن الصغير الذي يوضع عليه فنجان القهوة، فالشخصية، نادل مبتسم، تقدّم لك هذا الفنجان بنفسها. الشخصية تمنح المقهى الصغير طابعًا سهل الحفظ، وتمتد إلى الأكواب والأكياس والحوامل مع حلقة برتقالي بضربة فرشاة، وتركوازي ونعناعي، وشعار مكتوب باليد.",
    },
    cover: "assets/work/piattino/cover.webp",
    coverAlt: { en: "Piattino Café illustrated logo in a warm café interior", ar: "شعار بياتينو كافيه المرسوم داخل مقهى دافئ" },
    services: [{ en: "Logo design", ar: "تصميم الشعار" }, { en: "Brand identity", ar: "الهوية البصرية" }, { en: "Packaging", ar: "التغليف" }],
    palette: ["#E2701A", "#162021", "#ADC2A3", "#592913"],
    sections: {
      brief: {
        en: "Create a warm, approachable café brand that customers recognise instantly on cups and bags.",
        ar: "علامة مقهى دافئة وقريبة من الناس، يعرفها العميل مباشرة على الأكواب والأكياس.",
      },
      concept: {
        en: "Piattino is Italian for the small plate a coffee cup sits on. The mascot, a smiling waiter, offers that cup to you.",
        ar: "بياتينو كلمة إيطالية معناها الصحن الصغير الذي يوضع عليه فنجان القهوة. والشخصية، نادل مبتسم، تقدّم لك هذا الفنجان.",
      },
      strategy: {
        en: "A character gives a small café a personality that is easy to remember and easy to extend across packaging and social.",
        ar: "الشخصية تمنح المقهى الصغير طابعًا سهل الحفظ وسهل التوسع على التغليف والسوشيال.",
      },
      visual: {
        en: "Orange brush ring, teal and mint, chocolate brown, and a hand-lettered script wordmark; a playful swirl pattern for packaging.",
        ar: "حلقة فرشاة برتقالي، وتركوازي ونعناعي، وبني شوكولاتة، وشعار بخط اليد، مع نقشة دوامات مرحة للتغليف.",
      },
      development: {
        en: "The logo was tested on dark, cream and mint grounds, then applied to cups, bags and carriers.",
        ar: "جُرّب الشعار على خلفيات غامقة وكريمي ونعناعي، ثم طُبّق على الأكواب والأكياس وحاملات الأكواب.",
      },
    },
    deliverables: [{ en: "Character logo & variations", ar: "الشعار بالشخصية وتنويعاته" }, { en: "Packaging pattern", ar: "نقشة التغليف" }, { en: "Cups, bags & carriers", ar: "الأكواب والأكياس والحاملات" }],
    gallery: [
      { src: "assets/work/piattino/logos.webp", caption: { en: "Logo variations", ar: "تنويعات الشعار" } },
      { src: "assets/work/piattino/packaging.webp", caption: { en: "Packaging applications", ar: "تطبيقات التغليف" } },
      { src: "assets/work/piattino/board.webp", wide: true, caption: { en: "Identity overview board", ar: "لوحة عرض الهوية كاملة" } },
    ],
  },

  /* ---------------------------------------------------------- 925 CLUB */
  {
    slug: "club-925",
    sector: { en: "Sport & lifestyle", ar: "رياضة وأسلوب حياة" },
    oneLine: { en: "Interlocked 9, 2 and 5 in one mark, built to stay recognisable on fabric.", ar: "الأرقام 9 و2 و5 متداخلة في رمز واحد يظهر بوضوح على القماش." },
    selfInitiated: true,
    featured: false,
    category: "brand-identity",
    year: "2023",
    title: { en: "925 Club", ar: "925 كلوب" },
    client: { en: "925 Club", ar: "925 كلوب" },
    summary: {
      en: "A sporty identity for 925 Club under the line “Together, we thrive from 9 to 5”. The numbers 9, 2 and 5 interlock into one mark with a hand-written “Club” for a human touch, in royal blue and lime green that stay recognisable on fabric. It is applied to t-shirts, jackets, bags, bottles, cups, caps and gym imagery.",
      ar: "هوية رياضية لـ 925 كلوب تحت عبارة «معًا نزدهر من 9 إلى 5». الأرقام 9 و2 و5 متداخلة في رمز واحد مع كلمة «Club» مكتوبة باليد للمسة إنسانية، بالأزرق الملكي والأخضر الليموني ويظهران بوضوح على القماش. وطُبّقت على التيشيرتات والجاكيتات والحقائب والزجاجات والأكواب والكابات وصور الجيم.",
    },
    cover: "assets/work/club-925/cover.webp",
    coverAlt: { en: "925 Club logo and applications on sportswear", ar: "شعار 925 كلوب وتطبيقاته على الملابس الرياضية" },
    services: [{ en: "Logo design", ar: "تصميم الشعار" }, { en: "Brand identity", ar: "الهوية البصرية" }, { en: "Merchandise", ar: "المنتجات الترويجية" }],
    palette: ["#0C56B3", "#B0CC3E", "#183E7A", "#FFFFFF"],
    sections: {
      concept: {
        en: "The numbers 9, 2 and 5 are interlocked into one mark, with a hand-written “Club” for a friendly, human touch.",
        ar: "الأرقام 9 و2 و5 متداخلة في علامة واحدة، مع كلمة «Club» بخط اليد لإحساس ودود وإنساني.",
      },
      visual: {
        en: "Royal blue and lime green with a blue-to-green gradient: energetic, sporty and easy to recognise on fabric.",
        ar: "أزرق ملكي وأخضر ليموني مع تدرج من الأزرق للأخضر: مليء بالطاقة والروح الرياضية ويُعرف بسرعة على القماش.",
      },
      development: {
        en: "Applied to t-shirts, jackets, drawstring and duffel bags, bottles, cups, caps and gym imagery.",
        ar: "طُبّقت على التيشيرتات والجاكيتات والحقائب والزجاجات والأكواب والكابات وصور الجيم.",
      },
    },
    deliverables: [
      { en: "Logo", ar: "الشعار" },
      { en: "Apparel & merchandise", ar: "الملابس والمنتجات" },
      { en: "Social visuals", ar: "تصاميم السوشيال" },
    ],
    gallery: [
      { src: "assets/work/club-925/p2.webp", caption: { en: "Logo", ar: "الشعار" } },
      { src: "assets/work/club-925/p3.webp", caption: { en: "Cups and cap", ar: "الأكواب والكاب" } },
      { src: "assets/work/club-925/p4.webp", caption: { en: "Cups and t-shirt", ar: "الأكواب والتيشيرت" } },
      { src: "assets/work/club-925/p5.webp", caption: { en: "In the gym", ar: "في الجيم" } },
    ],
  },

  /* ------------------------------------------------------------ iCAUR V27 */
  {
    slug: "icaur-v27",
    sector: { en: "Automotive", ar: "سيارات" },
    oneLine: { en: "Six posts that read as one journey, from the open desert to Riyadh at night.", ar: "ستة منشورات تُقرأ كرحلة واحدة، من الصحراء المفتوحة حتى الرياض ليلًا." },
    selfInitiated: true,
    featured: true,
    category: "social-media",
    year: "2026",
    title: { en: "iCAUR V27", ar: "إيكار V27" },
    client: { en: "iCAUR V27", ar: "إيكار V27" },
    summary: {
      en: "A social campaign for the iCAUR V27 SUV built as one journey: open desert, mountain road, canyon at sunset, a desert highway and Riyadh at night. Each post is a scene with a short Arabic line, while the key specs and the “book a test drive” button sit in the same place every time, so six posts read as one campaign.",
      ar: "حملة سوشيال لسيارة إيكار V27 مبنية كرحلة واحدة: صحراء مفتوحة، وطريق جبلي، ووادٍ وقت الغروب، وطريق صحراوي، والرياض ليلًا. كل منشور مشهد بعبارة عربية قصيرة، والمواصفات الأساسية وزر «احجز تجربة قيادتك» ثابتان في مكانهما كل مرة، فتُقرأ المنشورات الستة كحملة واحدة.",
    },
    cover: "assets/work/icaur-v27/cover.webp",
    coverAlt: { en: "iCAUR V27 in the desert at sunset with the line “the adventure starts here”", ar: "إيكار V27 في الصحراء وقت الغروب مع عبارة «المغامرة تبدأ هنا»" },
    services: [{ en: "Social media design", ar: "تصميم السوشيال" }, { en: "Campaign art direction", ar: "التوجيه الفني للحملة" }, { en: "AI-assisted imagery", ar: "صور بمساعدة الذكاء الاصطناعي" }],
    palette: [],
    sections: {
      brief: {
        en: "Present the V27 as a capable, premium SUV for both the city and the desert, in a set of posts that feel like one campaign.",
        ar: "تظهر V27 كسيارة SUV قوية وفاخرة للمدينة والصحراء، في مجموعة منشورات تبدو كحملة واحدة.",
      },
      concept: {
        en: "Each post is a scene: open desert, mountain road, canyon at sunset, a desert highway and Riyadh at night. Together they tell one journey with short Arabic lines like “the adventure starts here”.",
        ar: "كل منشور مشهد: صحراء مفتوحة، وطريق جبلي، ووادٍ وقت الغروب، وطريق صحراوي، والرياض ليلًا. وكلها معًا تحكي رحلة واحدة بعبارات عربية قصيرة مثل «المغامرة تبدأ هنا».",
      },
      strategy: {
        en: "The key specs (AWD, 449 hp, 995 km range) and the “book a test drive” button sit in the same place on every post, so the series reads as a system and each fact is easy to find.",
        ar: "المواصفات الأساسية (دفع رباعي، 449 حصان، مدى 995 كم) وزر «احجز تجربة قيادتك» في نفس المكان في كل منشور، فتبدو السلسلة نظامًا واحدًا وكل معلومة مكانها معروف.",
      },
      visual: {
        en: "Deep blue gradients, warm sand tones matching the car colour, and a cinematic colour grade across every scene.",
        ar: "تدرجات أزرق غامق، ودرجات رملية دافئة تنسجم مع لون السيارة، وتلوين سينمائي واحد في كل المشاهد.",
      },
      development: {
        en: "Designed in Photoshop with AI-assisted imagery, keeping the car itself accurate in every scene.",
        ar: "صُممت على فوتوشوب بصور بمساعدة الذكاء الاصطناعي، وبقي شكل السيارة دقيقًا في كل مشهد.",
      },
    },
    deliverables: [{ en: "Social post series (4:5)", ar: "سلسلة منشورات (4:5)" }],
    gallery: [
      { src: "assets/work/icaur-v27/overview.webp", wide: true, caption: { en: "The full series", ar: "السلسلة كاملة" } },
      { src: "assets/work/icaur-v27/adventure.webp", caption: { en: "The adventure starts here", ar: "المغامرة تبدأ هنا" } },
      { src: "assets/work/icaur-v27/no-limits.webp", caption: { en: "Go without limits", ar: "انطلق بلا حدود" } },
      { src: "assets/work/icaur-v27/presence.webp", caption: { en: "A presence you will not forget", ar: "حضور لا يُنسى" } },
      { src: "assets/work/icaur-v27/range.webp", caption: { en: "Further than you expect: 995 km", ar: "أبعد مما تتوقع: 995 كم" } },
      { src: "assets/work/icaur-v27/power.webp", caption: { en: "Power that arrives before you", ar: "قوة تسبق حضورك" } },
      { src: "assets/work/icaur-v27/price.webp", caption: { en: "Launch price post", ar: "منشور سعر الإطلاق" } },
    ],
  },

  /* -------------------------------------------------------- DALLAH SUKKAR */
  {
    slug: "dallah-sukkar",
    sector: { en: "Desserts · Saudi Arabia", ar: "حلويات · السعودية" },
    oneLine: { en: "Hospitality-led posts that sell both the dessert and the moment around it.", ar: "منشورات قائمة على الضيافة تبيع الحلى واللحظة حوله." },
    selfInitiated: true,
    featured: false,
    category: "social-media",
    year: "",
    title: { en: "Dallah Sukkar", ar: "دلة سكر" },
    client: { en: "Dallah Sukkar", ar: "دلة سكر" },
    summary: {
      en: "A social media campaign for a Saudi dessert brand, built on hospitality. Short, conversational Arabic lines sit against honey, dates, Arabic coffee and the dallah, and product hero shots alternate with people sharing the desserts, so the feed sells both the product and the moment. Warm beige light and a consistent call-to-action pill tie nine posts together.",
      ar: "حملة سوشيال ميديا لعلامة حلويات سعودية مبنية على الضيافة. عبارات عربية قصيرة بلغة الكلام اليومي مع العسل والتمر والقهوة العربية والدلة، وصور المنتج تتناوب مع أشخاص يتشاركون الحلى، فيبيع الحساب المنتج واللحظة معًا. وإضاءة بيج دافئة وزر طلب ثابت يربطان المنشورات التسعة.",
    },
    cover: "assets/work/dallah-sukkar/cover-2.webp",
    coverAlt: { en: "Hands serving a plate of dates and cream with Arabic coffee cups", ar: "يدان تقدّمان طبق حلى بالتمر والقشطة مع فناجين القهوة" },
    services: [{ en: "Social media design", ar: "تصميم السوشيال" }, { en: "Campaign visuals", ar: "تصاميم الحملة" }, { en: "Visual storytelling", ar: "السرد البصري" }],
    palette: [],
    sections: {
      brief: {
        en: "Make the brand's desserts look as good on a phone screen as they taste, and connect the brand with Saudi hospitality.",
        ar: "الحلى يظهر على شاشة الجوال جميلًا مثل طعمه، والعلامة ترتبط بالضيافة السعودية.",
      },
      concept: {
        en: "Short, conversational Arabic lines (“a sweet served with taste”, “one bite changes your mood”) set against honey, dates, Arabic coffee and the dallah.",
        ar: "عبارات عربية قصيرة بلغة الكلام اليومي مثل «حلى يُقدَّم بذوق» و«في لقمة تغيّر مودك»، مع العسل والتمر والقهوة العربية والدلة.",
      },
      strategy: {
        en: "Mix product hero shots with people enjoying the dessert and sharing it at gatherings, so the feed sells both the product and the moment around it.",
        ar: "مزج صور المنتج بصور أشخاص يستمتعون بالحلى ويتشاركونه في الجمعات، حتى يبيع الحساب المنتج واللحظة حوله.",
      },
      visual: {
        en: "Warm beige light, glossy syrup, calligraphic headline type and a small, consistent call-to-action pill on every post.",
        ar: "إضاءة بيج دافئة، وشيرة لامعة، وعناوين بخط مستوحى من الخط العربي، وزر طلب صغير ثابت في كل منشور.",
      },
    },
    deliverables: [{ en: "9 social media posts (4:5)", ar: "9 منشورات سوشيال ميديا (4:5)" }, { en: "Headline copy layout", ar: "إخراج العناوين" }],
    gallery: [
      { src: "assets/work/dallah-sukkar/post-1.webp", caption: { en: "A sweet served with taste", ar: "حلى يُقدَّم بذوق" } },
      { src: "assets/work/dallah-sukkar/post-2.webp", caption: { en: "One bite changes your mood", ar: "في لقمة تغيّر مودك" } },
      { src: "assets/work/dallah-sukkar/post-3.webp", caption: { en: "From the first look you know it's right", ar: "من أوّل نظرة تعرف إنها بتضبط" } },
      { src: "assets/work/dallah-sukkar/post-4.webp", caption: { en: "Gone fast, because it's that good", ar: "ينتهي بسرعة من لذّته" } },
      { src: "assets/work/dallah-sukkar/post-5.webp", caption: { en: "Balanced sugar, guaranteed taste", ar: "سُكر موزون وطعم مضمون" } },
      { src: "assets/work/dallah-sukkar/post-6.webp", caption: { en: "Our story starts with a bite and ends with a reorder", ar: "حكايتنا تبدأ بلقمة وتنتهي بإعادة الطلب" } },
      { src: "assets/work/dallah-sukkar/post-7.webp", caption: { en: "Sweets served the way you like", ar: "حلى تنقدّم على مزاج" } },
      { src: "assets/work/dallah-sukkar/post-8.webp", caption: { en: "Sweets made for gatherings", ar: "حلى يليق باللمة" } },
      { src: "assets/work/dallah-sukkar/post-9.webp", caption: { en: "The break tells it all", ar: "الكسرة تحكي كل شيء" } },
    ],
  },

  /* --------------------------------------------------- AI · NATIONAL DAY */
  {
    slug: "ai-national-day",
    sector: { en: "AI film · Saudi National Day", ar: "فيلم بالذكاء الاصطناعي · اليوم الوطني" },
    oneLine: { en: "A 46-second film, from concept and a 14-scene storyboard to AI-generated shots and the final edit.", ar: "فيلم 46 ثانية: من الفكرة وستوري بورد 14 مشهدًا حتى لقطات مولّدة بالذكاء الاصطناعي والمونتاج النهائي." },
    selfInitiated: false,
    featured: true,
    category: "ai-video",
    year: "2026",
    title: { en: "AI Creator · Saudi National Day Film", ar: "AI Creator · فيلم اليوم الوطني" },
    client: { en: "Icon Real Estate", ar: "ايكون العقارية" },
    summary: {
      en: "A 46-second Saudi National Day film for Icon Real Estate, from roots to skyline: the values Saudis grow up with pass from an elder to a boy, who ends by looking over a modern city. The brand stays light so people share it as a greeting. I wrote the concept and a 14-scene storyboard, then generated and directed every shot with AI on Higgsfield and edited the final film.",
      ar: "فيلم لليوم الوطني السعودي 46 ثانية لايكون العقارية، من الجذور للأفق: القيم التي يكبر عليها السعوديون تنتقل من رجل كبير إلى طفل، وفي المشهد الأخير يطل الطفل على مدينة حديثة. العلامة موجودة بخفة حتى يشارك الناس الفيلم كتهنئة. كتبت الفكرة وستوري بورد 14 مشهدًا، ثم ولّدت ووجّهت كل لقطة بالذكاء الاصطناعي على Higgsfield، وأنهيت المونتاج.",
    },
    cover: "assets/work/ai-national-day/scene-12.webp",
    coverAlt: { en: "A boy in a green Sadu cloak with the Saudi emblem, facing the sunset", ar: "طفل بعباءة سدو خضراء عليها شعار المملكة يواجه الغروب" },
    services: [{ en: "AI video creation (Higgsfield AI)", ar: "صناعة الفيديو بالذكاء الاصطناعي (Higgsfield AI)" }, { en: "Concept & storyboard", ar: "الفكرة والستوري بورد" }, { en: "Video editing", ar: "المونتاج" }],
    palette: ["#0F5B3A", "#E9C58A", "#B5652F", "#F3EADF"],
    sections: {
      brief: {
        en: "Create a National Day film for Icon Real Estate that feels like a celebration of Saudi heritage rather than an advert, and produce it without a film crew, locations or actors.",
        ar: "فيلم لليوم الوطني لايكون العقارية يشعر المشاهد أنه احتفال بالتراث السعودي لا إعلان، ويُنفَّذ دون فريق تصوير أو مواقع أو ممثلين.",
      },
      concept: {
        en: "From roots to skyline. Under the National Day theme “Izzna Bi Tabe’na”, the film follows the values Saudis grow up with (coffee and hospitality, Sadu weaving, the Arabian horse) as they pass from an elder to a boy, then ends with the same boy looking over a modern city: the land ICON builds on today.",
        ar: "من الجذور للأفق. تحت شعار اليوم الوطني «عزنا بطبعنا»، يتبع الفيلم القيم التي يكبر عليها السعوديون (القهوة والضيافة، ونسج السدو، والخيل العربية) وهي تنتقل من الكبير إلى الطفل، وينتهي بالطفل نفسه وهو يطل على مدينة حديثة: الأرض التي تبني عليها ايكون اليوم.",
      },
      strategy: {
        en: "A developer’s message on National Day is about home and belonging. The brand stays light (a small logo and a final card) so people share the film as a greeting, and ICON is remembered as part of the occasion.",
        ar: "رسالة المطوّر العقاري في اليوم الوطني هي البيت والانتماء، فبقيت العلامة خفيفة (شعار صغير وكادر ختامي) حتى يشارك الناس الفيلم كتهنئة، وتُذكَر ايكون كجزء من المناسبة.",
      },
      visual: {
        en: "Golden-hour light, mud-brick architecture and palm trees; green-and-white Sadu patterns that echo the flag; the same wardrobe and characters held consistent from scene to scene.",
        ar: "ضوء آخر النهار الذهبي، وعمارة طينية ونخيل، ونقوش سدو بالأخضر والأبيض تذكّرك بالعلم، والملابس والشخصيات نفسها ثابتة من مشهد إلى مشهد.",
      },
      development: {
        en: "Script and shot list, then a 14-scene storyboard. Production ran on Higgsfield AI: each scene was generated as a still with fixed style and character references, then brought to life with image-to-video, cinematic camera presets (push-ins, pans, tracking shots) and motion control to keep the people and the horse moving naturally. The clips were then edited in Premiere Pro with pacing, music and brand overlays for 9:16.",
        ar: "سكريبت وقائمة لقطات، ثم ستوري بورد من 14 مشهدًا. نُفّذ الإنتاج على منصة Higgsfield AI: وُلّد كل مشهد كصورة بمرجع ثابت للأسلوب والشخصيات، ثم حُرّك بتحويل الصورة إلى فيديو، مع حركات كاميرا سينمائية جاهزة (اقتراب، وتحريك أفقي، وتتبّع) وأداة التحكم في الحركة حتى تبدو حركة الأشخاص والخيل طبيعية. وبعدها المونتاج على بريمير بالإيقاع والموسيقى وعناصر العلامة بمقاس 9:16.",
      },
      role: {
        en: "I wrote the concept, built the storyboard, generated and directed every shot on Higgsfield AI, and edited the final film.",
        ar: "كتبت الفكرة، وبنيت الستوري بورد، وولّدت وأخرجت كل لقطة على منصة Higgsfield AI، ونفّذت المونتاج النهائي للفيلم.",
      },
    },
    deliverables: [
      { en: "46-second National Day film (9:16)", ar: "فيلم اليوم الوطني 46 ثانية (9:16)" },
      { en: "14-scene storyboard", ar: "ستوري بورد من 14 مشهدًا" },
      { en: "Branded end card", ar: "كادر ختامي بهوية العلامة" },
    ],
    gallery: [
      { type: "video", src: "assets/work/ai-national-day/film.mp4", poster: "assets/work/ai-national-day/film-poster.webp", caption: { en: "The final film (46 s, 9:16)", ar: "الفيلم النهائي (46 ثانية، 9:16)" } },
      { src: "assets/work/ai-national-day/storyboard-1.webp", wide: true, caption: { en: "Storyboard 1/2 (heritage): 01 Flag over the old mud-brick town at sunrise · 02 Getting ready: adjusting the shemagh · 03 Roasting coffee beans · 04 Pouring Saudi coffee from the dallah · 05 Weaving Sadu in green and white · 06 Walking the old lanes in a Sadu cloak · 07 Greeting the Arabian horse", ar: "الستوري بورد 1/2 (التراث): 01 العلم فوق البلدة الطينية مع الشروق · 02 الاستعداد: تعديل الشماغ · 03 تحميص حبوب القهوة · 04 صبّ القهوة السعودية من الدلة · 05 نسج السدو بالأخضر والأبيض · 06 المشي في الأزقة القديمة بعباءة السدو · 07 تحية الخيل العربية" } },
      { src: "assets/work/ai-national-day/storyboard-2.webp", wide: true, caption: { en: "Storyboard 2/2 (the next generation): 08 Close-up: trust between rider and horse · 09 The horse runs free across the desert · 10 The cloak passes to the next generation · 11 A boy walks through the heritage town · 12 The national emblem on his back · 13 Today: the same boy overlooks a modern skyline · 14 End card: “Dam Izzak Ya Watan · Izzna Bi Tabe’na” with the ICON logo", ar: "الستوري بورد 2/2 (الجيل الجديد): 08 لقطة قريبة: الثقة بين الفارس والخيل · 09 الخيل تنطلق في الصحراء · 10 العباءة تنتقل للجيل الجديد · 11 طفل يمشي في البلدة التراثية · 12 شعار المملكة على ظهره · 13 اليوم: نفس الطفل يطل على مدينة حديثة · 14 الختام: «دام عزك يا وطن · عزنا بطبعنا» مع شعار ايكون" } },
    ],
  },

  /* ------------------------------------------------------ MOTION & EDITING */
  {
    slug: "motion-editing",
    sector: { en: "Motion · Real estate", ar: "موشن · عقارات" },
    oneLine: { en: "Reels, montages and ads that keep ICON's channels moving between launches.", ar: "ريلز ومونتاج وإعلانات تجعل قنوات ايكون نشيطة بين الإطلاقات." },
    featured: false,
    category: "motion",
    year: "2026",
    title: { en: "Motion & Editing", ar: "موشن ومونتاج" },
    client: { en: "Icon Real Estate", ar: "ايكون العقارية" },
    summary: {
      en: "All my motion and video work in one place: reels, montages and ads for Icon Real Estate. Real footage of the buildings is cut with animated plans, sizes and features in the brand's navy and gold, so buyers see the projects, the unit types and the brand between launches, from ICON 18 to ICON 19 and new projects.",
      ar: "كل أعمال الموشن والفيديو في مكان واحد: ريلز ومونتاج وإعلانات لـ ايكون العقارية. لقطات حقيقية للمباني مع مخططات ومساحات ومميزات متحركة بألوان العلامة الكحلي والذهبي، حتى يرى المشترون المشاريع ونماذج الوحدات والعلامة بين الإطلاقات، من ايكون 18 إلى ايكون 19 والمشاريع الجديدة.",
    },
    cover: "assets/work/icon-films/cover.webp",
    coverAlt: { en: "Frames from three ICON reels", ar: "لقطات من ثلاثة ريلز لايكون" },
    services: [{ en: "Video editing", ar: "مونتاج" }, { en: "Motion graphics", ar: "موشن جرافيك" }],
    palette: [],
    sections: {
      brief: { en: "Short vertical videos that show buyers the projects, the unit types and the brand, and keep ICON's channels moving between launches.", ar: "فيديوهات طولية قصيرة تعرض المشاريع ونماذج الوحدات والعلامة للمشترين، وتجعل منصات ايكون نشيطة بين الإطلاقات." },
      concept: { en: "From render to reality: real footage of the buildings cut together with animated plans, sizes and features in the brand's navy and gold, plus short ads and occasion reels.", ar: "من التصميم إلى الواقع: لقطات حقيقية للمباني مع مخططات ومقاسات ومميزات متحركة بألوان العلامة الكحلي والذهبي، إضافة إلى إعلانات قصيرة وريلز للمناسبات." },
      development: { en: "Edited in Premiere Pro and animated in After Effects, delivered in 9:16 for reels and stories.", ar: "المونتاج على بريمير والتحريك على أفتر إفكتس، بمقاس 9:16 للريلز والستوري." },
    },
    deliverables: [{ en: "Project montages & reels", ar: "مونتاج وريلز المشاريع" }, { en: "Ads", ar: "إعلانات" }, { en: "Occasion reels", ar: "ريلز المناسبات" }],
    gallery: [
      { type: "video", src: "assets/work/icon18-reels/montage.mp4", poster: "assets/work/icon18-reels/montage-poster.webp", caption: { en: "ICON 18 montage: from render to reality", ar: "مونتاج ايكون 18: من التصميم للواقع" } },
      { type: "video", src: "assets/work/icon18-reels/reel.mp4", poster: "assets/work/icon18-reels/reel-poster.webp", caption: { en: "ICON 18 project reel", ar: "ريل مشروع ايكون 18" } },
      { type: "video", src: "assets/work/icon18-reels/seven-reasons.mp4", poster: "assets/work/icon18-reels/seven-reasons-poster.webp", caption: { en: "7 reasons to choose ICON 18", ar: "7 أسباب تجعلك تختار ايكون 18" } },
      { type: "video", src: "assets/work/icon-films/ad-30s.mp4", poster: "assets/work/icon-films/ad-30s-poster.webp", caption: { en: "30-second ad", ar: "إعلان 30 ثانية" } },
      { type: "video", src: "assets/work/icon-films/icon19.mp4", poster: "assets/work/icon-films/icon19-poster.webp", caption: { en: "ICON 19 unit types", ar: "نماذج وحدات ايكون 19" } },
      { type: "video", src: "assets/work/icon-films/every-home.mp4", poster: "assets/work/icon-films/every-home-poster.webp", caption: { en: "Not every home is a choice", ar: "مو كل بيت اختيار" } },
      { type: "video", src: "assets/work/icon-films/national-day.mp4", poster: "assets/work/icon-films/national-day-poster.webp", caption: { en: "Saudi National Day", ar: "اليوم الوطني السعودي" } },
      { type: "video", src: "assets/work/icon-films/new-project.mp4", poster: "assets/work/icon-films/new-project-poster.webp", caption: { en: "New project teaser", ar: "مشروع جديد في انتظارك" } },
    ],
  },

  /* ----------------------------------------------------- PRINT COLLECTION */
  {
    slug: "print-collection",
    sector: { en: "Print design", ar: "تصميم مطبوعات" },
    oneLine: { en: "Company profiles, brochures, catalogs and event agendas, designed to be read in the hand.", ar: "ملفات تعريفية وبروشورات وكتالوجات وأجندات فعاليات، مصممة لتُقرأ باليد." },
    selfInitiated: false,
    featured: false,
    category: "editorial-print",
    year: "",
    title: { en: "Print Collection", ar: "مطبوعات مختارة" },
    client: { en: "Various clients", ar: "عملاء متنوعون" },
    infoTitle: { en: "Projects", ar: "مشاريع متنوعة" },
    summary: {
      en: "A varied selection of print work for different clients: the ICON Real Estate company profile and the ICON 19, 20 and 21 project brochures, the CAE Conference 2025 agenda, the Africa Collection fabric catalog, a landscape architecture portfolio and five Najdi-patterned tin concepts for WED Sweets. Each piece puts one message first and keeps the details easy to find, because print is read slowly and kept.",
      ar: "مجموعة متنوعة من أعمالي المطبوعة لعملاء مختلفين: الملف التعريفي لشركة ايكون العقارية وبروشورات مشاريع ايكون 19 و20 و21، وأجندة مؤتمر CAE 2025، وكتالوج أقمشة Africa Collection، وبورتفوليو معماري لتنسيق المواقع، وخمسة مقترحات لعلب «مذاق الدرعية» المعدنية بنقوش نجدية لود سويتس. كل قطعة توصل رسالة واحدة أولًا وتجعل التفاصيل سهلة العثور عليها، لأن المطبوع يُقرأ على مهل ويُحتفظ به.",
    },
    cover: "assets/work/print-collection/icon-brochures.webp",
    coverAlt: { en: "ICON 19, 20 and 21 printed brochures", ar: "بروشورات ايكون 19 و20 و21 المطبوعة" },
    services: [{ en: "Company profiles", ar: "ملفات تعريفية" }, { en: "Brochures", ar: "بروشورات" }, { en: "Catalogs & booklets", ar: "كتالوجات وكتيبات" }, { en: "Packaging", ar: "تغليف" }],
    sections: {
      brief: {
        en: "Print for different clients, each with its own job: a company profile and project brochures for ICON Real Estate, an agenda booklet for the CAE Conference 2025, a fabric catalog for Africa Collection, a landscape architecture portfolio, and tin packaging concepts for WED Sweets. Whatever the piece, it has to work in the hand, where people read slowly and keep what is useful.",
        ar: "مطبوعات لعملاء مختلفين ولكل قطعة وظيفتها: ملف تعريفي وبروشورات مشاريع لايكون العقارية، وكتيّب أجندة لمؤتمر CAE 2025، وكتالوج أقمشة لـ Africa Collection، وبورتفوليو معماري لتنسيق المواقع، ومقترحات علب معدنية لود سويتس. وفي كل الحالات يجب أن تعمل القطعة وهي في اليد، لأن المطبوع يُقرأ على مهل ويُحتفظ به.",
      },
      concept: {
        en: "One message leads, and the details stay easy to find. A profile opens with who the company is before it lists services, a brochure sells the project on the outside and keeps the floor plans inside, and a catalog starts with its introduction and colour palette before the fabrics. The reader always knows where they are and what comes next.",
        ar: "رسالة واحدة تقود، والتفاصيل سهلة العثور عليها. الملف التعريفي يعرّف بالشركة قبل سرد خدماتها، والبروشور يبيع المشروع من الخارج ويضع المخططات في الداخل، والكتالوج يبدأ بالمقدمة ولوحة الألوان قبل الأقمشة. القارئ يعرف طوال الوقت أين هو وما الذي يأتي بعده.",
      },
      strategy: {
        en: "The structure follows how each piece is used. ICON 19, 20 and 21 read as one family of tri-fold brochures, the conference agenda is built around its front and back covers, and the landscape portfolio moves from cover to contents to project opener. For WED Sweets, five tin directions were designed side by side, so the client could compare one idea against another before choosing.",
        ar: "البنية تتبع طريقة استخدام كل قطعة. بروشورات ايكون 19 و20 و21 تُقرأ كعائلة واحدة من البروشورات ثلاثية الطي، وأجندة المؤتمر مبنية حول غلافها الأمامي والخلفي، والبورتفوليو المعماري ينتقل من الغلاف إلى المحتوى إلى افتتاحية المشروع. ولود سويتس صُممت خمسة اتجاهات للعلبة جنبًا إلى جنب، حتى يقارن العميل فكرة بفكرة قبل أن يختار.",
      },
      visual: {
        en: "Each client keeps its own world. The WED Sweets tins draw on Najdi ornament and Diriyah's mud-brick houses, from a circular sun motif to a lid treated as a carved Najdi door. The ICON pieces sit together as a set, and the Africa Collection catalog gives its colour palette a page of its own, so the fabrics that follow are read against it.",
        ar: "كل عميل محتفظ بعالمه. علب ود سويتس مستوحاة من النقوش النجدية وبيوت الطين في الدرعية، من زخرفة شمس دائرية إلى غطاء يُعامل كأنه باب نجدي منقوش. وقطع ايكون تجلس معًا كمجموعة واحدة، وكتالوج Africa Collection يخصّص للوحة ألوانه صفحة وحدها، فتُقرأ الأقمشة التي بعدها على أساسها.",
      },
      development: {
        en: "Every piece was built as spreads and surfaces, not single pages: open profile spreads, brochure outsides against their insides, agenda covers front and back, and contents pages that set up what follows. The five tin concepts were finished to the same level, so the comparison between them stayed about the idea, not the polish.",
        ar: "بُنيت كل قطعة كصفحات متقابلة وأسطح، لا صفحة وحدها: صفحات الملف التعريفي المفتوحة، ووجه البروشور مقابل ظهره من الداخل، وغلاف الأجندة من الأمام والخلف، وصفحات محتوى تمهّد لما بعدها. ومقترحات العلب الخمسة أُنجزت بالمستوى نفسه، حتى تبقى المقارنة بينها على الفكرة لا على درجة التشطيب.",
      },
    },
    deliverables: [
      { en: "Company profile", ar: "ملف تعريفي" },
      { en: "Tri-fold project brochures", ar: "بروشورات مشاريع ثلاثية الطي" },
      { en: "Event agenda booklet", ar: "كتيّب أجندة فعالية" },
      { en: "Product catalog", ar: "كتالوج منتجات" },
      { en: "Portfolio book", ar: "كتاب بورتفوليو" },
      { en: "Metal tin packaging concepts", ar: "مقترحات تصميم علب معدنية" },
    ],
    gallery: [
      { src: "assets/work/print-collection/wed-tin-burj.webp", wide: true, caption: { en: "WED Sweets «Taste of Diriyah» tin concept: Diriyah Tower, the mud-brick city around its tower", ar: "علبة «مذاق الدرعية» لود سويتس، مقترح «برج الدرعية»: مدينة الطين حول برجها" } },
      { src: "assets/work/print-collection/wed-tin-shams.webp", caption: { en: "Diriyah Sun: a circular Najdi ornament", ar: "«شمس الدرعية»: زخرفة نجدية دائرية" } },
      { src: "assets/work/print-collection/wed-tin-hara.webp", caption: { en: "Diriyah Quarter: a scene of Diriyah's mud-brick houses", ar: "«حارة الدرعية»: مشهد من بيوت الطين في الدرعية" } },
      { src: "assets/work/print-collection/wed-tin-nuqoosh.webp", caption: { en: "City of Patterns: a Najdi facade built from ornament tiles", ar: "«مدينة النقوش»: واجهة نجدية مبنية من النقوش" } },
      { src: "assets/work/print-collection/wed-tin-bab-najd.webp", caption: { en: "Najd Door: the lid as a carved Najdi door", ar: "«باب نجد»: الغطاء باب نجدي منقوش" } },
      { src: "assets/work/print-collection/icon-profile-2.webp", wide: true, caption: { en: "ICON Real Estate company profile: cover, services, vision and mission", ar: "الملف التعريفي لايكون العقارية: الغلاف، خدماتنا، رؤيتنا ورسالتنا" } },
      { src: "assets/work/print-collection/icon-profile-1.webp", caption: { en: "ICON company profile, open spread", ar: "الملف التعريفي لايكون، صفحتين مفتوحتين" } },
      { src: "assets/work/print-collection/icon-brochures.webp", caption: { en: "ICON 19, 20 and 21 project brochures", ar: "بروشورات مشاريع ايكون 19 و20 و21" } },
      { src: "assets/work/print-collection/icon-brochure-19.webp", caption: { en: "ICON 19 tri-fold brochure: outside and floor plans inside", ar: "بروشور ايكون 19: الوجه الخارجي والمخططات من الداخل" } },
      { src: "assets/work/print-collection/icon-brochures-20-21.webp", caption: { en: "ICON 20 and ICON 21 brochures, outside and inside", ar: "بروشورات ايكون 20 وايكون 21، من الخارج والداخل" } },
      { src: "assets/work/print-collection/cae-agenda.webp", wide: true, caption: { en: "CAE Conference 2025 agenda booklet, front and back covers", ar: "كتيّب أجندة مؤتمر CAE 2025، الغلاف الأمامي والخلفي" } },
      { src: "assets/work/print-collection/africa-1.webp", caption: { en: "Africa Collection fabric catalog: cover, introduction and colour palette", ar: "كتالوج أقمشة Africa Collection: الغلاف والمقدمة ولوحة الألوان" } },
      { src: "assets/work/print-collection/africa-2.webp", caption: { en: "Africa Collection catalog cover", ar: "غلاف كتالوج Africa Collection" } },
      { src: "assets/work/print-collection/landscape-portfolio-1.webp", caption: { en: "Landscape architecture portfolio for Ahmed Othman: cover, contents and project opener", ar: "بورتفوليو معماري لتنسيق المواقع لأحمد عثمان: الغلاف والمحتوى وافتتاحية المشروع" } },
      { src: "assets/work/print-collection/landscape-portfolio-2.webp", caption: { en: "Landscape portfolio, contents spread", ar: "البورتفوليو المعماري، صفحة المحتوى" } },
    ],
  },

  /* --------------------------------------------------------- INFOGRAPHICS */
  {
    slug: "infographics",
    sector: { en: "Information design", ar: "تصميم معلوماتي" },
    oneLine: { en: "Dense information turned into posters people actually read.", ar: "معلومات كثيفة أصبحت ملصقات يقرأها الناس فعلًا." },
    selfInitiated: true,
    featured: false,
    category: "editorial-print",
    year: "",
    title: { en: "Infographics", ar: "إنفوجرافيك" },
    client: { en: "Information design", ar: "تصميم معلومات" },
    summary: {
      en: "Two sets of infographics: one on culture, food, travel and energy, the other on digital transformation, the entertainment sector and NEOM. Each poster leads with one big idea, then breaks the information into short, scannable blocks, because a clear hierarchy matters more than decoration.",
      ar: "مجموعتان من الإنفوجرافيك: الأولى عن الثقافة والطعام والسفر والطاقة، والثانية عن التحول الرقمي وقطاع الترفيه ونيوم. كل ملصق يبدأ بفكرة كبيرة واحدة، ثم يقسّم المعلومات إلى أجزاء قصيرة سهلة القراءة، لأن ترتيب المعلومة أهم من الزخرفة.",
    },
    cover: "assets/work/infographics/cover-2.webp",
    coverAlt: { en: "Three infographic posters: the Victorian woman, Italy and the Cairo tram", ar: "ثلاثة ملصقات إنفوجرافيك: المرأة في العصر الفكتوري وإيطاليا وترام القاهرة" },
    services: [{ en: "Information design", ar: "تصميم المعلومات" }, { en: "Data visualisation", ar: "عرض البيانات" }, { en: "Icon design", ar: "تصميم الأيقونات" }],
    palette: [],
    sections: {
      brief: { en: "Explain a topic, its facts and its figures in a format people will actually read and share.", ar: "يُشرح الموضوع بمعلوماته وأرقامه بشكل يقرأه الناس ويشاركونه فعلًا." },
      concept: { en: "Each poster leads with one big idea, then breaks the information into short, scannable blocks around an image that sets the scene.", ar: "كل ملصق يبدأ بفكرة كبيرة واحدة، ثم يقسّم المعلومات إلى أجزاء قصيرة سهلة الالتقاط بالعين حول صورة تضعك في الأجواء." },
      strategy: { en: "Clear hierarchy first: headline, key numbers, impact. Decoration comes last and never competes with the data.", ar: "الترتيب الواضح أولًا: العنوان، ثم الأرقام المهمة، ثم الأثر. والزخرفة تأتي أخيرًا ولا تزاحم البيانات." },
      visual: { en: "Each topic gets its own palette, taken from its subject. The government set shares dark navy backgrounds, green and violet accents, large numbers and simple line icons.", ar: "كل موضوع يستمد ألوانه من طبيعته. والمجموعة الحكومية تجمعها خلفيات كحلي غامقة، ولمسات أخضر وبنفسجي، وأرقام كبيرة، وأيقونات خطية بسيطة." },
      development: { en: "Content was structured into sections before layout. In the government set, each figure was then checked against its source text.", ar: "قُسّم المحتوى إلى أقسام قبل الإخراج، وفي المجموعة الحكومية رُوجع كل رقم على مصدره." },
    },
    deliverables: [{ en: "11 long-form infographics", ar: "11 إنفوجرافيك طويل" }, { en: "Custom icon set", ar: "مجموعة أيقونات خاصة" }],
    gallery: [
      { src: "assets/work/infographics/swiss-trains.webp", caption: { en: "Swiss rail network", ar: "شبكة القطارات السويسرية" } },
      { src: "assets/work/infographics/future-energy.webp", caption: { en: "The future of energy", ar: "مستقبل الطاقة" } },
      { src: "assets/work/infographics/coffee.webp", caption: { en: "The coffee bean: from farm to cup", ar: "حبّة القهوة: من المزرعة إلى فنجانك" } },
      { src: "assets/work/infographics/cotton.webp", caption: { en: "Egyptian cotton", ar: "القطن المصري" } },
      { src: "assets/work/infographics/cairo-tram.webp", caption: { en: "Cairo through time", ar: "القاهرة عبر الزمن" } },
      { src: "assets/work/infographics/italy.webp", caption: { en: "Italy and its culinary arts", ar: "إيطاليا وفنون الطعام" } },
      { src: "assets/work/infographics/koshary.webp", caption: { en: "Koshary, an authentic Egyptian dish", ar: "الكشري، أكلة مصرية أصيلة" } },
      { src: "assets/work/infographics/victorian-woman.webp", caption: { en: "Women in the Victorian era", ar: "المرأة في العصر الفكتوري" } },
      { src: "assets/work/infographics/digital.webp", caption: { en: "Digital transformation", ar: "التحول الرقمي" } },
      { src: "assets/work/infographics/entertainment.webp", caption: { en: "Entertainment sector", ar: "قطاع الترفيه" } },
      { src: "assets/work/infographics/neom.webp", caption: { en: "NEOM", ar: "نيوم" } },
    ],
  },

  /* ------------------------------------------------------ LOGO COLLECTION */
  {
    slug: "logo-collection",
    sector: { en: "Logo design", ar: "تصميم شعارات" },
    oneLine: { en: "Some of my best logos: one idea per mark, across hospitality, beauty, mobility and more.", ar: "بعض من أفضل شعاراتي: فكرة واحدة لكل شعار، في الضيافة والتجميل والتنقل وغيرها." },
    selfInitiated: true,
    featured: false,
    category: "brand-identity",
    year: "",
    title: { en: "Some of My Best Logos", ar: "من أفضل شعاراتي" },
    client: { en: "Logo explorations", ar: "استكشافات شعارات" },
    summary: {
      en: "A selection of some of my best logos for different industries: hospitality, beauty, mobility, marketing and more. Each mark is built on one idea, a symbol or letterform that captures the brand's purpose and still works at small sizes, and is shown in one colour on black so the drawing speaks for itself.",
      ar: "بعض من أفضل الشعارات التي صممتها لقطاعات مختلفة: الضيافة، والتجميل، والتنقل، والتسويق، وغيرها. كل شعار مبني على فكرة واحدة، رمز أو حرف يلخّص هدف العلامة ويعمل في المقاسات الصغيرة، ومعروض بلون واحد على أسود حتى تتحدث رسمته عن نفسها.",
    },
    cover: "assets/work/logo-collection/cover.webp",
    coverAlt: { en: "Grid of logos in cream on black", ar: "شبكة شعارات بالكريمي على الأسود" },
    services: [{ en: "Logo design", ar: "تصميم الشعارات" }],
    palette: [],
    sections: {
      brief: { en: "Each mark is a self-set challenge for a different kind of brand, from a hotel to a dog shelter.", ar: "كل شعار تحدٍّ وضعته لنفسي لنوع مختلف من العلامات، من فندق حتى ملجأ للكلاب." },
      concept: { en: "One idea per mark: a symbol or letterform that captures the brand's purpose and still works at small sizes.", ar: "فكرة واحدة لكل شعار: رمز أو حرف يلخّص هدف العلامة ويعمل في المقاسات الصغيرة." },
      strategy: {
        en: "Because the industries keep changing, the discipline stays the same: find the one idea that belongs to that brand, and let nothing else into the mark. Hospitality, beauty, mobility and marketing each get a different answer, but every mark has to survive at small sizes, where decoration falls away and only the idea is left.",
        ar: "القطاعات تتغير، فالقاعدة ثابتة: أجد الفكرة الواحدة التي تخص هذه العلامة، ولا أُدخل شيئًا آخر في الشعار. الضيافة والتجميل والتنقل والتسويق لكل منها إجابة مختلفة، لكن كل شعار يجب أن يعيش في المقاسات الصغيرة، عندما تسقط الزخرفة ولا يبقى إلا الفكرة.",
      },
      visual: { en: "Shown here in one colour on black, so the drawing of each mark speaks for itself.", ar: "معروضة هنا بلون واحد على أسود، حتى تتحدث رسمة كل شعار عن نفسها." },
      development: {
        en: "Each mark was reduced to its essential symbol or letterform, then the set was gathered into one grid in cream on black. Seeing them together, at the same size and in one colour, is the honest test: a mark that still reads clearly next to the others is doing its job.",
        ar: "لُخّص كل شعار في رمزه أو حرفه الأساسي، ثم جُمعت المجموعة في شبكة واحدة بالكريمي على الأسود. وأن تُرى معًا، بالمقاس نفسه وبلون واحد، هو الاختبار الصادق: الشعار الذي ما زال يُقرأ بوضوح بجانب غيره يكون قد أدّى وظيفته.",
      },
    },
    deliverables: [{ en: "Complete source files: Illustrator and PDF, plus PNG and JPG images, and every file the client needs", ar: "ملفات المصدر كاملة: Illustrator وPDF، وصور PNG وJPG، وكل الملفات التي يحتاجها العميل" }],
    gallery: [
      { src: "assets/work/logo-collection/cover.webp", wide: true, caption: { en: "Grid of logos in cream on black", ar: "شبكة شعارات بالكريمي على الأسود" } },
    ],
  },

];

/* =========================================================================
   TEMPLATE — copy everything between the dashed lines into the list above.
   -------------------------------------------------------------------------
  {
    slug: "project-name",            // used in the link: #/work/project-name
    featured: false,
    category: "brand-identity",      // a key from PORTFOLIO.categories
    year: "2026",
    title: { en: "Project Name", ar: "اسم المشروع" },
    client: { en: "Client name", ar: "اسم العميل" },
    summary: { en: "One or two sentences.", ar: "جملة أو جملتان." },
    cover: "assets/work/project-name/cover.webp",
    coverAlt: { en: "What the image shows", ar: "وصف الصورة" },
    services: [{ en: "Logo design", ar: "تصميم الشعار" }],
    palette: ["#000000", "#FFFFFF"],  // optional brand colours
    sections: {
      brief: { en: "", ar: "" },       // empty sections are hidden
      concept: { en: "", ar: "" },
      strategy: { en: "", ar: "" },
      visual: { en: "", ar: "" },
      development: { en: "", ar: "" },
    },
    deliverables: [{ en: "Deliverable", ar: "مخرج" }],
    gallery: [
      { src: "assets/work/project-name/01.webp", caption: { en: "", ar: "" } },
      { src: "assets/work/project-name/02.webp", wide: true, caption: { en: "", ar: "" } },
      { type: "video", src: "assets/work/project-name/film.mp4", poster: "assets/work/project-name/cover.webp", caption: { en: "", ar: "" } },
    ],
  },
   -------------------------------------------------------------------------
   ========================================================================= */
